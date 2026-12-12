import type { ShortStory } from "../../core/types";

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
      background: "#8bc8ed",
      fog: { color: "#8bc8ed", near: 18, far: 70 },
      camera: [
        { frame: 0, position: [8, 6, 12], lookAt: [0, 1, 0], fov: 42 },
        { frame: 150, position: [5, 4, 9], lookAt: [0, 1.2, 0], fov: 38 }
      ],
      entities: [
        { id: "ground", kind: "plane", color: "#6ca65a", position: [0, -0.08, 0], rotation: [-Math.PI / 2, 0, 0], dimensions: [30, 30, 1] },
        { id: "house", kind: "box", color: "#f0c58d", position: [0, 1.1, -2], dimensions: [3.2, 2.2, 2.4] },
        { id: "tree-trunk", kind: "cylinder", color: "#805334", position: [3.5, 0.9, -1], dimensions: [0.55, 1.8, 0.55] },
        { id: "tree-crown", kind: "sphere", color: "#347e4b", position: [3.5, 2.25, -1], dimensions: [2.2, 2.2, 2.2] },
        {
          id: "walker",
          kind: "character",
          color: "#e36f45",
          position: [-2.5, 0, 1],
          motion: [
            { frame: 0, position: [-2.5, 0, 1] },
            { frame: 150, position: [1.6, 0, 1] }
          ]
        }
      ]
    },
    {
      id: "closer-look",
      start: 150,
      end: 300,
      background: "#f3a66e",
      camera: [
        { frame: 0, position: [5, 3.8, 9], lookAt: [0.4, 1.1, 0], fov: 38 },
        { frame: 149, position: [3.8, 3.1, 7], lookAt: [0.7, 1.2, 0], fov: 34 }
      ],
      entities: [
        { id: "ground", kind: "plane", color: "#6ca65a", position: [0, -0.08, 0], rotation: [-Math.PI / 2, 0, 0], dimensions: [30, 30, 1] },
        { id: "house", kind: "box", color: "#f0c58d", position: [0, 1.1, -2], dimensions: [3.2, 2.2, 2.4] },
        { id: "walker", kind: "character", color: "#e36f45", position: [1.6, 0, 1] }
      ]
    }
  ]
};
