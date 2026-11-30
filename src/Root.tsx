import React from "react";
import { Composition } from "remotion";
import { KoToonsStory } from "./compositions/KoToonsStory";
import { GeneratedTimeline } from "./types/story";

const defaultProps: GeneratedTimeline = {
  title: "Demo KoToons 2.5D",
  fps: 30,
  durationInFrames: 1800,
  hasBgm: false,
  scenes: [],
  subtitles: [],
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KoToonsStory"
      component={KoToonsStory}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={1800}
      defaultProps={defaultProps}
      calculateMetadata={({ props }) => {
        return {
          durationInFrames: Math.max(90, props.durationInFrames || 1800),
          fps: props.fps || 30,
          width: 1080,
          height: 1920,
        };
      }}
    />
  );
};
