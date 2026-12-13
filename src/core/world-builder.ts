import * as THREE from "three";
import { Batch, V, boxGeo, house, lam, prop, withBuildSightLines, type Kit } from "../../templates/bridge/build";
import { grassHD, cobbleHD, stoneHD, planksHD, brick } from "../../templates/bridge/paint";
import type { Vec3, WorldGroundKind, WorldStructureKind } from "./types";

/** Data-driven placements built with the original short's Batch, house and prop pipeline. */
export type WorldHouse = {
  id: string; position: Vec3; size: [number, number, number]; rotationY?: number; style?: number;
};
export type WorldProp = {
  id: string; model: string; position: Vec3; height: number; rotationY?: number;
};
export type WorldGround = {
  id: string; kind: WorldGroundKind; position: Vec3; size: [number, number];
};
export type WorldStructure = {
  id: string; kind: WorldStructureKind; position: Vec3; size: Vec3; rotationY?: number;
};
export type WorldDefinition = {
  ground?: WorldGround[];
  houses?: WorldHouse[];
  props?: WorldProp[];
  structures?: WorldStructure[];
};

const groundTexture = (kind: WorldGroundKind) => {
  switch (kind) {
    case "grass": return grassHD();
    case "cobble": return cobbleHD();
    case "stone": return stoneHD("generic-world-stone");
    case "wood": return planksHD();
    case "brick": return brick();
  }
};
const groundMaterial = (kind: WorldGroundKind) =>
  lam("generic-world-" + kind, () => ({ map: groundTexture(kind) }));

const structureMaterial = (kind: WorldStructureKind) => {
  const wood = kind === "wood-fence" || kind === "wood-platform";
  return lam("generic-structure-" + (wood ? "wood" : "stone"), () => ({
    map: wood ? planksHD() : stoneHD("generic-structure-stone")
  }));
};

const addBox = (batch: Batch, material: THREE.Material, center: Vec3, size: Vec3, yaw: number) => {
  const geometry = boxGeo(
    V(-size[0] / 2, -size[1] / 2, -size[2] / 2),
    V(size[0] / 2, size[1] / 2, size[2] / 2), 2
  );
  const matrix = new THREE.Matrix4().compose(
    V(...center), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), yaw), V(1, 1, 1)
  );
  batch.add(geometry, material, matrix);
};

const buildStructure = (batch: Batch, structure: WorldStructure) => {
  const [width, height, depth] = structure.size;
  const [x, y, z] = structure.position;
  const yaw = structure.rotationY ?? 0;
  const mat = structureMaterial(structure.kind);
  if (structure.kind === "wood-fence") {
    const postCount = Math.max(2, Math.ceil(width / 1.8) + 1);
    for (let i = 0; i < postCount; i++) {
      const px = -width / 2 + (width * i) / (postCount - 1);
      addBox(batch, mat, [x + px * Math.cos(yaw), y + height / 2, z - px * Math.sin(yaw)],
        [0.14, height, depth], yaw);
    }
    for (const level of [0.32, 0.72]) {
      addBox(batch, mat, [x, y + height * level, z], [width, 0.13, depth * 0.72], yaw);
    }
    return;
  }
  addBox(batch, mat, [x, y + height / 2, z], [width, height, depth], yaw);
};

/**
 * Build a reusable storybook environment without importing the bridge's story layout.
 * Coordinates are in metres; house position is its footprint centre and its y is floor level.
 */
export function buildWorld(definition: WorldDefinition, kit: Kit = {}): THREE.Group {
  const root = new THREE.Group();
  root.name = "OriginalStyleWorld";
  const batch = new Batch();

  for (const tile of definition.ground ?? []) {
    const geometry = new THREE.PlaneGeometry(tile.size[0], tile.size[1]);
    geometry.rotateX(-Math.PI / 2);
    batch.add(geometry, groundMaterial(tile.kind),
      new THREE.Matrix4().makeTranslation(...tile.position));
  }

  withBuildSightLines([], () => {
    for (const building of definition.houses ?? []) {
      house(
        batch,
        building.position[0], building.position[2], building.rotationY ?? 0,
        building.size[0], building.size[1], building.size[2],
        building.style ?? 0, building.position[1],
      );
    }
  
    for (const structure of definition.structures ?? []) buildStructure(batch, structure);
  
    for (const item of definition.props ?? []) {
      prop(batch, kit, item.model, item.position[0], item.position[1], item.position[2],
        item.height, item.rotationY ?? 0);
    }
  
  });

  batch.build(root);
  root.updateMatrixWorld(true);
  return root;
}
