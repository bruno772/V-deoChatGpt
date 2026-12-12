import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import type { SceneDefinition, SceneEntity, ShortStory } from "./types";
import { cameraAt, entityAt, sceneAt } from "./timeline";

function makeCharacterTexture(color: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create the character drawing canvas.");

  const ink = "#25232b";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 12;
  ctx.strokeStyle = ink;
  ctx.fillStyle = color;

  // Legs
  ctx.beginPath();
  ctx.moveTo(104, 274); ctx.lineTo(92, 356);
  ctx.moveTo(152, 274); ctx.lineTo(164, 356);
  ctx.stroke();
  // Arms and torso
  ctx.beginPath();
  ctx.moveTo(91, 166); ctx.lineTo(54, 252);
  ctx.moveTo(165, 166); ctx.lineTo(202, 252);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(72, 145, 112, 150, 34);
  ctx.fill(); ctx.stroke();
  // Head
  ctx.fillStyle = "#f2bd91";
  ctx.beginPath(); ctx.ellipse(128, 91, 58, 66, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Hair
  ctx.fillStyle = ink;
  ctx.beginPath(); ctx.arc(128, 72, 58, Math.PI, Math.PI * 2); ctx.fill();
  // Eyes and smile
  ctx.fillStyle = ink;
  ctx.beginPath(); ctx.arc(108, 94, 6, 0, Math.PI * 2); ctx.arc(148, 94, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.lineWidth = 7; ctx.arc(128, 108, 22, 0.15, Math.PI - 0.15); ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const Primitive: React.FC<{ entity: SceneEntity; frame: number }> = ({ entity, frame }) => {
  const pose = entityAt(entity, frame);
  const geometry = useMemo(() => {
    switch (entity.kind) {
      case "sphere": return new THREE.SphereGeometry(0.5, 32, 24);
      case "cylinder": return new THREE.CylinderGeometry(0.5, 0.5, 1, 24);
      case "plane": return new THREE.PlaneGeometry(1, 1);
      default: return new THREE.BoxGeometry(1, 1, 1);
    }
  }, [entity.kind]);
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: entity.color,
    roughness: entity.roughness ?? 0.78,
    metalness: entity.metalness ?? 0,
    side: entity.kind === "plane" ? THREE.DoubleSide : THREE.FrontSide,
  }), [entity.color, entity.roughness, entity.metalness, entity.kind]);
  const characterTexture = useMemo(
    () => entity.kind === "character" ? makeCharacterTexture(entity.color) : null,
    [entity.kind, entity.color]
  );

  React.useEffect(() => () => { geometry.dispose(); material.dispose(); characterTexture?.dispose(); }, [geometry, material, characterTexture]);

  if (entity.kind === "character") {
    return (
      <sprite position={[pose.position[0], pose.position[1] + 1, pose.position[2]]} scale={[1.25 * pose.scale[0], 2.0 * pose.scale[1], pose.scale[2]]}>
        <spriteMaterial map={characterTexture!} transparent alphaTest={0.08} depthWrite={false} />
      </sprite>
    );
  }

  const base = entity.dimensions ?? [1, 1, 1];
  const scale: [number, number, number] = [
    base[0] * pose.scale[0],
    base[1] * pose.scale[1],
    base[2] * pose.scale[2],
  ];
  return (
    <mesh geometry={geometry} material={material} position={pose.position} rotation={pose.rotation} scale={scale} castShadow receiveShadow />
  );
};

const SceneContent: React.FC<{ scene: SceneDefinition; frame: number }> = ({ scene, frame }) => {
  const { camera, scene: threeScene } = useThree();
  const pose = cameraAt(scene, frame);
  const background = useMemo(() => new THREE.Color(scene.background), [scene.background]);
  const fog = useMemo(() => scene.fog ? new THREE.Fog(scene.fog.color, scene.fog.near, scene.fog.far) : null, [scene.fog?.color, scene.fog?.near, scene.fog?.far]);
  camera.position.set(...pose.position);
  camera.lookAt(...pose.lookAt);
  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = pose.fov;
    camera.updateProjectionMatrix();
  }
  threeScene.background = background;
  threeScene.fog = fog;

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[8, 12, 7]} intensity={2.1} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
      <directionalLight position={[-6, 5, -4]} intensity={0.45} color="#b8d2ff" />
      {scene.entities.map((entity) => <Primitive key={entity.id} entity={entity} frame={frame} />)}
    </>
  );
};

export const SceneRenderer: React.FC<{ story: ShortStory }> = ({ story }) => {
  const frame = useCurrentFrame();
  const scene = sceneAt(story.scenes, frame);
  const localFrame = frame - scene.start;
  return (
    <AbsoluteFill style={{ backgroundColor: scene.background }}>
      <ThreeCanvas width={story.width} height={story.height} shadows gl={{ antialias: true, powerPreference: "high-performance" }} camera={{ position: [0, 4, 10], fov: 40, near: 0.1, far: 500 }}>
        <SceneContent scene={scene} frame={localFrame} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
