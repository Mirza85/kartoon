import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { CutawayConfig } from "../types/story";

interface Props {
  config: CutawayConfig;
  sceneFrame: number;
}

export const CutawayDiagram: React.FC<Props> = ({ config, sceneFrame }) => {
  const frame = useCurrentFrame();
  const evapShift = (frame * 4) % 140;
  const reveal = interpolate(sceneFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(180deg, #74b8e8 0%, #c8e5f5 36%, #593b24 36%, #3f2818 100%)",
        opacity: reveal,
      }}
    >
      {/* Top surface sky & divider */}
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Left side (protected / shaded ground) */}
        <rect x="0" y="690" width="540" height="80" fill="#a85e2a" />
        {/* Dry leaves mulch layer on left */}
        {Array.from({ length: 18 }).map((_, i) => (
          <ellipse
            key={i}
            cx={25 + i * 29}
            cy={695 + (i % 3) * 14}
            rx="24"
            ry="10"
            fill={i % 2 === 0 ? "#c9742c" : "#8f491a"}
            stroke="#4a220a"
            strokeWidth="2"
          />
        ))}

        {/* Right side (bare / sun-exposed ground) */}
        <rect x="540" y="690" width="540" height="80" fill="#d6b485" />
        {/* Sun rays hitting right side */}
        {[620, 740, 860, 970].map((x, idx) => (
          <g key={idx} opacity={0.78}>
            <line
              x1={x + 60}
              y1={240}
              x2={x}
              y2={680}
              stroke="#fff4b8"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Rising evaporation wavy arrow */}
            <path
              d={`M ${x} ${670 - evapShift} Q ${x - 18} ${630 - evapShift} ${x} ${590 - evapShift}`}
              stroke="#ffffff"
              strokeWidth="7"
              fill="none"
              strokeLinecap="round"
              opacity={1 - evapShift / 140}
            />
          </g>
        ))}

        {/* Soil strata */}
        <rect x="0" y="770" width="540" height="520" fill="#5b3d24" />
        <rect x="540" y="770" width="540" height="520" fill="#9c7a52" />

        {/* Glowing cyan moisture droplets on left */}
        {Array.from({ length: 28 }).map((_, i) => {
          const cx = 50 + (i * 83) % 450;
          const cy = 810 + (i * 57) % 410;
          const pulse = 10 + Math.sin(frame * 0.15 + i) * 3;
          return <circle key={i} cx={cx} cy={cy} r={pulse} fill="#35e0d4" opacity={0.85} />;
        })}

        {/* Groundwater table */}
        <rect x="0" y="1240" width="540" height="230" fill="#23b3a8" opacity={0.9} />
        <rect x="540" y="1380" width="540" height="90" fill="#23b3a8" opacity={0.55} />

        {/* Left brick well (full) */}
        <rect x="70" y="700" width="90" height="720" fill="#a85532" stroke="#421c0c" strokeWidth="6" />
        <rect x="86" y="1240" width="58" height="170" fill="#46f0e4" />

        {/* Right brick well (dry) */}
        <rect x="920" y="700" width="90" height="720" fill="#a85532" stroke="#421c0c" strokeWidth="6" />
        <rect x="936" y="1380" width="58" height="30" fill="#5e4938" />

        {/* Center split line */}
        <line x1="540" y1="680" x2="540" y2="1480" stroke="#ffffff" strokeWidth="6" strokeDasharray="16 12" />
      </svg>

      {/* Clean Comparison Labels */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 48,
          right: 48,
          display: "flex",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        <div
          style={{
            flex: 1,
            background: "rgba(18, 68, 64, 0.88)",
            border: "4px solid #4bf0e3",
            borderRadius: 24,
            padding: "20px 24px",
            color: "#ffffff",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ fontSize: 36, fontWeight: 800 }}>{config.leftLabel}</div>
          <div style={{ fontSize: 28, color: "#9af7ef", marginTop: 8 }}>{config.leftStatus}</div>
        </div>
        <div
          style={{
            flex: 1,
            background: "rgba(92, 46, 18, 0.88)",
            border: "4px solid #ffbe6b",
            borderRadius: 24,
            padding: "20px 24px",
            color: "#ffffff",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ fontSize: 36, fontWeight: 800 }}>{config.rightLabel}</div>
          <div style={{ fontSize: 28, color: "#ffdca8", marginTop: 8 }}>{config.rightStatus}</div>
        </div>
      </div>

      {/* Bottom educational badge */}
      <div
        style={{
          position: "absolute",
          bottom: 390,
          left: 60,
          right: 60,
          textAlign: "center",
          background: "rgba(15, 23, 30, 0.82)",
          borderRadius: 20,
          padding: "16px 28px",
          color: "#fef9e7",
          fontSize: 32,
          fontWeight: 700,
          fontFamily: "sans-serif",
        }}
      >
        {config.caption}
      </div>
    </div>
  );
};
