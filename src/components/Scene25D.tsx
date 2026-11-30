import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SceneConfig } from "../types/story";
import { Character2D } from "./Character2D";
import { CutawayDiagram } from "./CutawayDiagram";

interface Props {
  scene: SceneConfig;
  sceneFrame: number;
}

const SKY_GRADIENT: Record<SceneConfig["backdrop"], string> = {
  village_leaves: "linear-gradient(180deg, #5da4e0 0%, #b7dcf7 55%, #8f562b 55%, #693b1a 100%)",
  village_dry: "linear-gradient(180deg, #e0a765 0%, #f5d8a8 55%, #c7a069 55%, #9e7643 100%)",
  village_fence: "linear-gradient(180deg, #69aee6 0%, #c6e5fa 55%, #9d6d3b 55%, #734d27 100%)",
  village_well: "linear-gradient(180deg, #d69c5c 0%, #f2d5a7 55%, #ba9666 55%, #8f6b41 100%)",
  village_shed: "linear-gradient(180deg, #9a88b5 0%, #f0b98b 55%, #87603c 55%, #5c3e24 100%)",
  village_sunset: "linear-gradient(180deg, #6a568c 0%, #eb996c 55%, #8c4f24 55%, #572e14 100%)",
  cutaway: "#111111",
};

export const Scene25D: React.FC<Props> = ({ scene, sceneFrame }) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, sceneFrame / Math.max(1, scene.durationInFrames));

  if (scene.backdrop === "cutaway" && scene.cutaway) {
    return <CutawayDiagram config={scene.cutaway} sceneFrame={sceneFrame} />;
  }

  let scale = 1.04;
  let tx = 0;
  let ty = 0;
  let rotY = 0;

  switch (scene.camera) {
    case "zoom_in":
      scale = interpolate(progress, [0, 1], [1.0, 1.14]);
      break;
    case "zoom_out":
      scale = interpolate(progress, [0, 1], [1.15, 1.0]);
      break;
    case "pan_left":
      tx = interpolate(progress, [0, 1], [40, -40]);
      break;
    case "pan_right":
      tx = interpolate(progress, [0, 1], [-40, 40]);
      break;
    case "orbit_subtle":
      rotY = interpolate(progress, [0, 1], [-4, 4]);
      scale = 1.08;
      break;
    default:
      scale = 1.03;
  }

  const isDry = scene.backdrop === "village_dry" || scene.backdrop === "village_well";
  const hasLeavesGround =
    scene.backdrop === "village_leaves" ||
    scene.backdrop === "village_fence" ||
    scene.backdrop === "village_sunset";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        perspective: 1100,
        background: SKY_GRADIENT[scene.backdrop],
      }}
    >
      {/* 2.5D Camera Rig */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale}) rotateY(${rotY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Background Village Houses & Trees (Cel-shaded SVG) */}
        <svg
          width="1200"
          height="2040"
          viewBox="0 0 1200 2040"
          style={{ position: "absolute", inset: 0 }}
        >
          {/* Distant Hills */}
          <path d="M 0 1050 Q 320 900 620 1020 T 1200 1000 L 1200 1180 L 0 1180 Z" fill="#6f8769" opacity={0.45} />

          {/* Village House Left */}
          <g transform="translate(80, 770)">
            <polygon points="0,120 190,10 380,120" fill="#b8662c" stroke="#2c190d" strokeWidth="6" />
            <rect x="35" y="120" width="310" height="220" fill="#e6cfa8" stroke="#2c190d" strokeWidth="6" />
            <rect x="85" y="165" width="70" height="75" fill="#4f6d82" stroke="#2c190d" strokeWidth="5" />
            <rect x="215" y="185" width="75" height="155" fill="#7c522d" stroke="#2c190d" strokeWidth="5" />
          </g>

          {/* Village House / Shed Right */}
          <g transform="translate(760, 790)">
            <polygon points="0,110 180,20 360,110" fill="#a65726" stroke="#2c190d" strokeWidth="6" />
            <rect x="30" y="110" width="300" height="210" fill="#d9be93" stroke="#2c190d" strokeWidth="6" />
            <rect x="120" y="160" width="80" height="160" fill="#6e4826" stroke="#2c190d" strokeWidth="5" />
          </g>

          {/* Bamboo Fence */}
          <g transform="translate(0, 1020)">
            <rect x="0" y="34" width="1200" height="14" fill="#c7a974" stroke="#3b2814" strokeWidth="4" />
            <rect x="0" y="102" width="1200" height="14" fill="#c7a974" stroke="#3b2814" strokeWidth="4" />
            {Array.from({ length: 24 }).map((_, i) => (
              <rect
                key={i}
                x={i * 52 + 8}
                y={0}
                width="20"
                height="155"
                rx="4"
                fill="#d8ba84"
                stroke="#3b2814"
                strokeWidth="4"
              />
            ))}
          </g>

          {/* Stylized Village Tree */}
          <g transform="translate(920, 420)">
            <path d="M 80 680 Q 70 420 90 220 L 145 220 Q 130 420 155 680 Z" fill="#5e3e28" stroke="#24150c" strokeWidth="6" />
            <circle cx="110" cy="180" r="145" fill="#4f7c4a" stroke="#1e331c" strokeWidth="6" />
            <circle cx="20" cy="235" r="100" fill="#5e8f56" stroke="#1e331c" strokeWidth="6" />
            <circle cx="200" cy="240" r="95" fill="#446e3f" stroke="#1e331c" strokeWidth="6" />
          </g>

          {/* Brick Well Prop when backdrop is village_well */}
          {scene.backdrop === "village_well" && (
            <g transform="translate(150, 1220)">
              <rect x="20" y="-170" width="18" height="220" fill="#704724" stroke="#261509" strokeWidth="5" />
              <rect x="242" y="-170" width="18" height="220" fill="#704724" stroke="#261509" strokeWidth="5" />
              <rect x="0" y="-180" width="280" height="26" fill="#85562d" stroke="#261509" strokeWidth="5" />
              <circle cx="140" cy="-120" r="32" fill="#456580" stroke="#1e1e1e" strokeWidth="5" />
              <ellipse cx="140" cy="50" rx="135" ry="42" fill="#8f4627" stroke="#2e1409" strokeWidth="6" />
              <rect x="5" y="50" width="270" height="170" fill="#a85532" stroke="#2e1409" strokeWidth="6" />
              <ellipse cx="140" cy="50" rx="102" ry="26" fill="#2e241f" />
            </g>
          )}

          {/* Ground Cracks when dry */}
          {isDry && (
            <g stroke="#6b4a26" strokeWidth="5" fill="none" opacity={0.7}>
              <path d="M 120 1320 L 210 1400 L 180 1540 L 290 1640" />
              <path d="M 520 1280 L 470 1420 L 580 1560 L 540 1720" />
              <path d="M 880 1360 L 950 1480 L 840 1620 L 960 1760" />
            </g>
          )}

          {/* Ground Dry Leaves Layer */}
          {hasLeavesGround &&
            Array.from({ length: 34 }).map((_, i) => (
              <ellipse
                key={i}
                cx={(i * 97) % 1160 + 20}
                cy={1260 + ((i * 73) % 680)}
                rx="46"
                ry="18"
                transform={`rotate(${(i * 29) % 60 - 30} ${(i * 97) % 1160 + 20} ${1260 + ((i * 73) % 680)})`}
                fill={i % 3 === 0 ? "#c46d27" : i % 3 === 1 ? "#a3521b" : "#d98838"}
                stroke="#4a230b"
                strokeWidth="3"
              />
            ))}
        </svg>

        {/* Characters Layer */}
        {scene.characters.map((ch) => (
          <Character2D key={ch.id} character={ch} sceneFrame={sceneFrame} />
        ))}

        {/* Particle System */}
        {scene.particles === "falling_leaves" && (
          <svg
            width="1200"
            height="2040"
            viewBox="0 0 1200 2040"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {Array.from({ length: 14 }).map((_, i) => {
              const y = ((frame * (4 + (i % 3)) + i * 190) % 2100) - 60;
              const x = ((i * 173) % 1100) + Math.sin(frame * 0.06 + i) * 55;
              const rot = frame * (2 + (i % 3)) + i * 45;
              return (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx="24"
                  ry="12"
                  fill={i % 2 === 0 ? "#d97a2b" : "#b55618"}
                  stroke="#4a2109"
                  strokeWidth="3"
                  transform={`rotate(${rot} ${x} ${y})`}
                />
              );
            })}
          </svg>
        )}

        {scene.particles === "fire_smoke" && (
          <svg
            width="1200"
            height="2040"
            viewBox="0 0 1200 2040"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Glowing fire pile */}
            <ellipse cx="460" cy="1580" rx="110" ry="36" fill="#3a2318" />
            <path
              d={`M 390 1575 Q 430 ${1410 + Math.sin(frame * 0.5) * 25} 465 1510 Q 500 ${1390 + Math.cos(frame * 0.6) * 25} 530 1575 Z`}
              fill="#ff6a1a"
              opacity={0.92}
            />
            <path
              d={`M 420 1575 Q 460 ${1460 + Math.cos(frame * 0.7) * 18} 500 1575 Z`}
              fill="#ffd24d"
            />
            {/* Rising smoke puffs */}
            {Array.from({ length: 7 }).map((_, i) => {
              const p = ((frame * 3 + i * 65) % 450) / 450;
              return (
                <circle
                  key={i}
                  cx={460 + Math.sin(p * 6 + i) * 40}
                  cy={1460 - p * 540}
                  r={30 + p * 65}
                  fill="#d9d9d9"
                  opacity={(1 - p) * 0.45}
                />
              );
            })}
          </svg>
        )}
      </div>

      {/* Optional Phone Camera Viewfinder Overlay */}
      {scene.overlay === "camera_viewfinder" && (
        <div
          style={{
            position: "absolute",
            inset: 42,
            border: "6px solid rgba(255,255,255,0.75)",
            borderRadius: 42,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: 60,
              left: "50%",
              transform: "translateX(-50%)",
              width: 110,
              height: 110,
              borderRadius: "50%",
              border: "8px solid #ffffff",
              background: "rgba(255,255,255,0.25)",
            }}
          />
        </div>
      )}
    </div>
  );
};
