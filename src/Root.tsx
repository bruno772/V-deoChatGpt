import React from "react";
import { Composition } from "remotion";
import { BridgeShort } from "../templates/bridge/Bridge";
import { SceneRenderer } from "./core/SceneRenderer";
import { demoStory } from "./videos/demo/story";

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="GenericSceneDemo"
        component={SceneRenderer}
        durationInFrames={demoStory.durationInFrames}
        fps={demoStory.fps}
        width={demoStory.width}
        height={demoStory.height}
        defaultProps={{ story: demoStory }}
      />
      <Composition
        id="BridgeReference"
        component={BridgeShort}
        durationInFrames={2025}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
