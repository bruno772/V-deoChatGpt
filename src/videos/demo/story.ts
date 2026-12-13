import type { ShortStory } from "../../core/types";

const neighborhood = [
  { id: "lawn", kind: "plane" as const, color: "#72a95f", surface: "grass" as const, position: [0, -0.08, 0] as [number, number, number], rotation: [-Math.PI / 2, 0, 0] as [number, number, number], dimensions: [32, 32, 1] as [number, number, number] },
  { id: "garden-path", kind: "plane" as const, color: "#d8c29a", surface: "cobble" as const, position: [0, -0.035, 2.8] as [number, number, number], rotation: [-Math.PI / 2, 0, 0] as [number, number, number], dimensions: [2.1, 8, 1] as [number, number, number] },
  { id: "house-walls", kind: "box" as const, color: "#f0c58d", position: [0, 1.1, -2] as [number, number, number], dimensions: [3.4, 2.2, 2.5] as [number, number, number] },
  { id: "roof-left", kind: "box" as const, color: "#a94f43", surface: "roof" as const, position: [-0.82, 2.38, -2] as [number, number, number], rotation: [0, 0, -0.58] as [number, number, number], dimensions: [2.15, 0.24, 2.9] as [number, number, number] },
  { id: "roof-right", kind: "box" as const, color: "#a94f43", surface: "roof" as const, position: [0.82, 2.38, -2] as [number, number, number], rotation: [0, 0, 0.58] as [number, number, number], dimensions: [2.15, 0.24, 2.9] as [number, number, number] },
  { id: "front-door", kind: "box" as const, color: "#76513c", surface: "wood" as const, position: [0, 0.72, -0.72] as [number, number, number], dimensions: [0.72, 1.42, 0.12] as [number, number, number] },
  { id: "left-window", kind: "box" as const, color: "#8bc9d9", position: [-1.03, 1.48, -0.71] as [number, number, number], dimensions: [0.72, 0.72, 0.1] as [number, number, number] },
  { id: "right-window", kind: "box" as const, color: "#8bc9d9", position: [1.03, 1.48, -0.71] as [number, number, number], dimensions: [0.72, 0.72, 0.1] as [number, number, number] },
  { id: "porch", kind: "box" as const, color: "#c79a68", surface: "wood" as const, position: [0, 0.12, -0.35] as [number, number, number], dimensions: [1.55, 0.2, 0.85] as [number, number, number] },
  { id: "tree-trunk", kind: "cylinder" as const, color: "#805334", position: [3.45, 0.9, -1] as [number, number, number], dimensions: [0.55, 1.8, 0.55] as [number, number, number] },
  { id: "tree-crown-main", kind: "sphere" as const, color: "#347e4b", position: [3.45, 2.35, -1] as [number, number, number], dimensions: [2.05, 2.2, 1.9] as [number, number, number] },
  { id: "tree-crown-left", kind: "sphere" as const, color: "#438d51", position: [2.8, 2.05, -0.9] as [number, number, number], dimensions: [1.25, 1.45, 1.3] as [number, number, number] },
  { id: "tree-crown-right", kind: "sphere" as const, color: "#286c43", position: [4.05, 2.08, -1.1] as [number, number, number], dimensions: [1.35, 1.5, 1.35] as [number, number, number] },
  { id: "bush-left", kind: "sphere" as const, color: "#43834a", position: [-2.65, 0.48, -0.35] as [number, number, number], dimensions: [1.25, 0.9, 0.9] as [number, number, number] },
  { id: "bush-right", kind: "sphere" as const, color: "#528f4e", position: [2.1, 0.42, -0.15] as [number, number, number], dimensions: [1.15, 0.78, 0.82] as [number, number, number] },
];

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
      depthOfField: { focus: 14, cInf: 13 },
      fog: { color: "#91cfee", near: 20, far: 78 },
      camera: [
        { frame: 0, position: [7.4, 5.5, 12.8], lookAt: [0.3, 1.25, 0], fov: 43 },
        { frame: 149, position: [5.3, 4.3, 10.1], lookAt: [0.35, 1.3, 0], fov: 39 }
      ],
      entities: [
        ...neighborhood,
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
      depthOfField: { focus: 10, cInf: 16 },
      fog: { color: "#f3b17c", near: 22, far: 85 },
      camera: [
        { frame: 0, position: [4.8, 3.7, 9.4], lookAt: [0.65, 1.25, 0.1], fov: 38 },
        { frame: 149, position: [3.55, 3.0, 7.4], lookAt: [0.8, 1.25, 0.2], fov: 34 }
      ],
      entities: [
        ...neighborhood,
        { id: "walker", kind: "character", characterStyle: "townsfolk", characterVariant: 1, characterMode: "stand", expression: "neutral", color: "#e36f45", position: [1.55, 0, 1.35] }
      ]
    }
  ]
};
