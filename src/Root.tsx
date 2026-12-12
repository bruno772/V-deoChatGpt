import React from "react";
import { Composition } from "remotion";
import { BridgeShort } from "../templates/bridge/Bridge";

export const Root: React.FC = () => {
  return (
    <>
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
