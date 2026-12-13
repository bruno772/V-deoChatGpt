import type * as THREE from "three";
import type { Expr } from "../../templates/bridge/toon";

export type Vec3 = [number, number, number];
export type TransformKeyframe = { frame: number; position?: Vec3; rotation?: Vec3; scale?: Vec3 };
export type CameraKeyframe = { frame: number; position: Vec3; lookAt: Vec3; fov?: number };
export type SurfaceStyle = "grass" | "cobble" | "stone" | "wood" | "brick" | "roof";
export type CharacterStyle = "townsfolk" | "soldier" | "kid" | "officer";
export type CharacterMode = "march" | "stroll" | "stand" | "sit" | "fall";
export type PrimitiveKind = "box" | "sphere" | "cylinder" | "plane" | "character";
export type SceneEntity = {
  id: string;
  kind: PrimitiveKind;
  color: string;
  surface?: SurfaceStyle;
  characterStyle?: CharacterStyle;
  characterVariant?: number;
  characterMode?: CharacterMode;
  characterFacing?: -1 | 0 | 1;
  characterSeed?: number;
  characterWave?: number;
  characterTilt?: number;
  characterHeadTilt?: number;
  expression?: Expr;
  position: Vec3;
  rotation?: Vec3;
  scale?: Vec3;
  dimensions?: Vec3;
  roughness?: number;
  metalness?: number;
  motion?: TransformKeyframe[];
};
export type SceneDefinition = {
  id: string; start: number; end: number; background: string;
  fog?: { color: string; near: number; far: number };
  environment?: WorldDefinition;
  light?: "day" | "golden";
  depthOfField?: { focus?: number; cInf?: number };
  transitionIn?: { type: "crossfade"; duration: number };
  camera: CameraKeyframe[]; entities: SceneEntity[];
};
export type WorldGroundKind = "grass" | "cobble" | "stone" | "wood" | "brick";
export type WorldStructureKind = "stone-wall" | "wood-fence" | "wood-platform" | "stone-platform";
export type WorldDefinition = {
  ground?: { id: string; kind: WorldGroundKind; position: Vec3; size: [number, number] }[];
  houses?: { id: string; position: Vec3; size: [number, number, number]; rotationY?: number; style?: number }[];
  props?: { id: string; model: string; position: Vec3; height: number; rotationY?: number }[];
  structures?: { id: string; kind: WorldStructureKind; position: Vec3; size: Vec3; rotationY?: number }[];
};
export type ShortStory = {
  id: string; title: string; fps: number; width: number; height: number;
  durationInFrames: number; scenes: SceneDefinition[];
};
export type SceneRuntime = { scene: SceneDefinition; localFrame: number; sceneFrame: number };
export type CameraPose = { position: Vec3; lookAt: Vec3; fov: number };
export type EntityPose = { position: Vec3; rotation: Vec3; scale: Vec3 };
export type ThreeObject = THREE.Object3D;
