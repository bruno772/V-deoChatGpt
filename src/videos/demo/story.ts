import type { ShortStory } from "../../core/types";

const environment = {
  ground: [
    { id: "lawn", kind: "grass" as const, position: [0, -0.08, 0] as [number, number, number], size: [32, 32] as [number, number] },
    { id: "garden-path", kind: "cobble" as const, position: [0, -0.035, 2.8] as [number, number, number], size: [2.1, 8] as [number, number] }
  ],
  houses: [
    { id: "family-house", position: [0, 0, -2] as [number, number, number], size: [3.4, 2.5, 2.2] as [number, number, number], style: 0 }
  ],
  structures: [
    { id: "side-fence", kind: "wood-fence" as const, position: [-4.8, 0, 0.25] as [number, number, number], size: [3.4, 0.82, 0.12] as [number, number, number] }
  ],
  props: [
    { id: "oak-tree", model: "tree_oak", position: [3.45, 0, -1] as [number, number, number], height: 4.2 },
    { id: "left-bush", model: "plant_bushLarge", position: [-2.65, 0, -0.35] as [number, number, number], height: 1.25 },
    { id: "right-bush", model: "plant_bushLarge", position: [2.1, 0, -0.15] as [number, number, number], height: 1.1 }
  ]
};

export const demoStory: ShortStory = {
  id: "generic-scene-demo",
  title: "Demonstração do motor genérico",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 300,
  scenes: [
    {
      id: "establishing",
      start: 0,
      end: 150,
      background: "#91cfee",
      light: "day",
      environment,
      depthOfField: { focus: 14, cInf: 13 },
      fog: { color: "#91cfee", near: 20, far: 78 },
      camera: [
        { frame: 0, position: [7.4, 5.5, 12.8], lookAt: [0.3, 1.25, 0], fov: 43 },
        { frame: 149, position: [5.3, 4.3, 10.1], lookAt: [0.35, 1.3, 0], fov: 39 }
      ],
      entities: [
        {
          id: "walker",
          kind: "character",
          characterStyle: "townsfolk",
          characterVariant: 3,
          characterMode: "stroll",
          expression: "smile",
          characterSeed: 5,
          color: "#e36f45",
          position: [-2.7, 0, 1.35],
          motion: [
            { frame: 0, position: [-2.7, 0, 1.35] },
            { frame: 149, position: [1.55, 0, 1.35] }
          ]
        }
      ]
    },
    {
      id: "closer-look",
      start: 150,
      end: 300,
      background: "#f3b17c",
      light: "golden",
      environment,
      depthOfField: { focus: 10, cInf: 16 },
      fog: { color: "#f3b17c", near: 22, far: 85 },
      camera: [
        { frame: 0, position: [4.8, 3.7, 9.4], lookAt: [0.65, 1.25, 0.1], fov: 38 },
        { frame: 149, position: [3.55, 3.0, 7.4], lookAt: [0.8, 1.25, 0.2], fov: 34 }
      ],
      entities: [
        { id: "walker", kind: "character", characterStyle: "townsfolk", characterVariant: 1, characterMode: "stand", expression: "neutral", color: "#e36f45", position: [1.55, 0, 1.35] }
      ]
    }
  ]
};
