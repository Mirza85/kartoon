import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Scene25D } from "../components/Scene25D";
import { WordSubtitles } from "../components/WordSubtitles";
import { GeneratedTimeline } from "../types/story";

export const KoToonsStory: React.FC<GeneratedTimeline> = ({
  scenes,
  subtitles,
  hasBgm,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#141414" }}>
      <Audio src={staticFile("audio/narration.mp3")} volume={1.0} />
      {hasBgm ? <Audio src={staticFile("audio/bgm.mp3")} volume={0.14} loop /> : null}

      {scenes.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationInFrames}
        >
          <Scene25D scene={scene} sceneFrame={frame - scene.startFrame} />
        </Sequence>
      ))}

      <WordSubtitles subtitles={subtitles} />
    </AbsoluteFill>
  );
};
