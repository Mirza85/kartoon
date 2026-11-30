import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SubtitleChunk } from "../types/story";

interface Props {
  subtitles: SubtitleChunk[];
}

export const WordSubtitles: React.FC<Props> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = subtitles.find(
    (s) => frame >= s.startFrame && frame <= s.endFrame
  );
  if (!active) return null;

  const pop = spring({
    frame: frame - active.startFrame,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.5 },
  });

  return (
    <div
      style={{
        position: "absolute",
        bottom: 245,
        left: 64,
        right: 64,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
          fontSize: 64,
          fontWeight: 900,
          color: "#ffffff",
          textAlign: "center",
          lineHeight: 1.15,
          letterSpacing: "-0.01em",
          transform: `scale(${0.86 + pop * 0.14})`,
          textShadow:
            "-4px -4px 0 #141414, 4px -4px 0 #141414, -4px 4px 0 #141414, 4px 4px 0 #141414, 0 8px 20px rgba(0,0,0,0.75)",
        }}
      >
        {active.text}
      </div>
    </div>
  );
};
