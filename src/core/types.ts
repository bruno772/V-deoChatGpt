import type * as THREE from "three";

export type Vec3 = [number, number, number];

export type TransformKeyframe = {
  frame: number;
  position?: Vec3;
  rotation?: Vec3;
  scale?: Vec3;
};

export type CameraKeyframe = {
  frame: number;
  position: Vec3;
  lookAt: Vec3;
  fov?: number;
};

export type SurfaceStyle = "grass" | "cobble" | "stone" | "wood" | "brick" | "roof";

export type PrimitiveKind = "box" | "sphere" | "cylinder" | "plane" | "character";

export type SceneEntity = {
  id: string;
  kind: PrimitiveKind;
  color: string;
  surface?: SurfaceStyle;
  position: Vec3;
  rotation?: Vec3;
  scale?: Vec3;
  dimensions?: Vec3;
  roughness?: number;
  metalness?: number;
  motion?: TransformKeyframe[];
};

export type SceneDefinition = {
  id: string;
  start: number;
  end: number;
  background: string;
  fog?: { color: string; near: number; far: number };
  camera: CameraKeyframe[];
  entities: SceneEntity[];
};

export type ShortStory = {
  id: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  scenes: SceneDefinition[];
};

export type SceneRuntime = {
  scene: SceneDefinition;
  localFrame: number;
  sceneFrame: number;
};

export type CameraPose = {
  position: Vec3;
  lookAt: Vec3;
  fov: number;
};

export type EntityPose = {
  position: Vec3;
  rotation: Vec3;
  scale: Vec3;
};

export type ThreeObject = THREE.Object3D;
