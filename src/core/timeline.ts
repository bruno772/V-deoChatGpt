import type { CameraKeyframe, CameraPose, EntityPose, SceneDefinition, SceneEntity, Vec3 } from "./types";

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixVec = (a: Vec3, b: Vec3, t: number): Vec3 => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
  mix(a[2], b[2], t),
];

function findPair<T extends { frame: number }>(keys: T[], frame: number): [T, T, number] {
  if (keys.length === 0) throw new Error("A timeline track needs at least one keyframe.");
  const sorted = [...keys].sort((a, b) => a.frame - b.frame);
  if (frame <= sorted[0].frame) return [sorted[0], sorted[0], 0];
  const last = sorted[sorted.length - 1];
  if (frame >= last.frame) return [last, last, 0];

  for (let index = 1; index < sorted.length; index++) {
    const next = sorted[index];
    if (frame <= next.frame) {
      const previous = sorted[index - 1];
      const span = Math.max(1, next.frame - previous.frame);
      return [previous, next, smooth((frame - previous.frame) / span)];
    }
  }
  return [last, last, 0];
}

export function cameraAt(scene: SceneDefinition, frame: number): CameraPose {
  const [a, b, t] = findPair<CameraKeyframe>(scene.camera, frame);
  return {
    position: mixVec(a.position, b.position, t),
    lookAt: mixVec(a.lookAt, b.lookAt, t),
    fov: mix(a.fov ?? 40, b.fov ?? a.fov ?? 40, t),
  };
}

export function entityAt(entity: SceneEntity, frame: number): EntityPose {
  const base: EntityPose = {
    position: entity.position,
    rotation: entity.rotation ?? [0, 0, 0],
    scale: entity.scale ?? [1, 1, 1],
  };
  if (!entity.motion?.length) return base;

  const [a, b, t] = findPair(entity.motion, frame);
  return {
    position: mixVec(a.position ?? base.position, b.position ?? a.position ?? base.position, t),
    rotation: mixVec(a.rotation ?? base.rotation, b.rotation ?? a.rotation ?? base.rotation, t),
    scale: mixVec(a.scale ?? base.scale, b.scale ?? a.scale ?? base.scale, t),
  };
}

export function sceneAt(scenes: SceneDefinition[], frame: number): SceneDefinition {
  const scene = scenes.find((item) => frame >= item.start && frame < item.end);
  if (scene) return scene;
  if (!scenes.length) throw new Error("A story must contain at least one scene.");
  return frame < scenes[0].start ? scenes[0] : scenes[scenes.length - 1];
}

export function validateStoryTimeline(scenes: SceneDefinition[], durationInFrames: number): string[] {
  const errors: string[] = [];
  if (!scenes.length) return ["The story has no scenes."];
  const sorted = [...scenes].sort((a, b) => a.start - b.start);
  if (sorted[0].start !== 0) errors.push("The first scene must start at frame 0.");
  if (sorted[sorted.length - 1].end !== durationInFrames) errors.push("The final scene must end at durationInFrames.");
  for (let i = 0; i < sorted.length; i++) {
    const scene = sorted[i];
    if (scene.end <= scene.start) errors.push(`Scene "${scene.id}" has an invalid frame range.`);
    if (!scene.camera.length) errors.push(`Scene "${scene.id}" has no camera keyframes.`);
    if (i > 0 && sorted[i - 1].end !== scene.start) {
      errors.push(`Gap or overlap between scenes "${sorted[i - 1].id}" and "${scene.id}".`);
    }
  }
  return errors;
}


export type SceneLayer = { scene: SceneDefinition; localFrame: number; alpha: number };

/** Reproduces the source project's centered A/B crossfade: the outgoing shot holds its final pose
 * while the incoming shot begins at its first pose. Unconfigured cuts remain instantaneous. */
export function sceneLayersAt(scenes: SceneDefinition[], frame: number): SceneLayer[] {
  if (!scenes.length) throw new Error("A story must contain at least one scene.");
  const sorted = [...scenes].sort((a, b) => a.start - b.start);
  for (let index = 1; index < sorted.length; index++) {
    const incoming = sorted[index];
    const duration = incoming.transitionIn?.type === "crossfade"
      ? Math.max(1, Math.floor(incoming.transitionIn.duration))
      : 0;
    if (!duration) continue;
    const start = incoming.start - duration / 2;
    const end = incoming.start + duration / 2;
    if (frame >= start && frame < end) {
      const outgoing = sorted[index - 1];
      const progress = clamp01((frame - start + 1) / (duration + 1));
      return [
        { scene: outgoing, localFrame: Math.min(frame - outgoing.start, outgoing.end - outgoing.start - 1), alpha: 1 },
        { scene: incoming, localFrame: Math.max(0, frame - incoming.start), alpha: progress },
      ];
    }
  }
  const scene = sceneAt(sorted, frame);
  return [{ scene, localFrame: frame - scene.start, alpha: 1 }];
}
