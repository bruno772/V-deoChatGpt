import * as THREE from "three";
import { Batch, house, lam, prop, setBuildSightLines, type Kit } from "../../templates/bridge/build";
import { grassHD, cobbleHD } from "../../templates/bridge/paint";
import type { Vec3 } from "./types";

/** Data-driven placements built with the original short's Batch, house and prop pipeline. */
export type WorldHouse = {
  id: string; position: Vec3; size: [number, number, number]; rotationY?: number; style?: number;
};
export type WorldProp = {
  id: string; model: string; position: Vec3; height: number; rotationY?: number;
};
export type WorldGround = {
  id: string; kind: "grass" | "cobble"; position: Vec3; size: [number, number];
};
export type WorldDefinition = {
  ground?: WorldGround[];
  houses?: WorldHouse[];
  props?: WorldProp[];
};

const groundMaterial = (kind: WorldGround["kind"]) =>
  lam("generic-world-" + kind, () => ({ map: kind === "grass" ? grassHD() : cobbleHD() }));

/**
 * Build a reusable storybook environment without importing the bridge's story layout.
 * Coordinates are in metres; house position is its footprint centre and its y is floor level.
 */
export function buildWorld(definition: WorldDefinition, kit: Kit = {}): THREE.Group {
  const root = new THREE.Group();
  root.name = "OriginalStyleWorld";
  const batch = new Batch();
  setBuildSightLines([]);

  for (const tile of definition.ground ?? []) {
    const geometry = new THREE.PlaneGeometry(tile.size[0], tile.size[1]);
    geometry.rotateX(-Math.PI / 2);
    batch.add(geometry, groundMaterial(tile.kind),
      new THREE.Matrix4().makeTranslation(...tile.position));
  }

  for (const building of definition.houses ?? []) {
    house(
      batch,
      building.position[0], building.position[2], building.rotationY ?? 0,
      building.size[0], building.size[1], building.size[2],
      building.style ?? 0, building.position[1],
    );
  }

  for (const item of definition.props ?? []) {
    prop(batch, kit, item.model, item.position[0], item.position[1], item.position[2],
      item.height, item.rotationY ?? 0);
  }

  batch.build(root);
  root.updateMatrixWorld(true);
  return root;
}
