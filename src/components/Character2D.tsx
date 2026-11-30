import React from "react";
import { useCurrentFrame } from "remotion";
import { CharacterConfig } from "../types/story";

interface Props {
  character: CharacterConfig;
  sceneFrame: number;
}

const POS_X: Record<CharacterConfig["position"], number> = {
  left: 290,
  center: 540,
  right: 790,
};

export const Character2D: React.FC<Props> = ({ character, sceneFrame }) => {
  const frame = useCurrentFrame();
  const bounceY = Math.sin(frame * 0.16) * 8;
  const tiltDeg = Math.sin(frame * 0.08 + (character.position === "left" ? 0 : 2)) * 2.4;
  const mouthOpen = character.speaking ? Math.abs(Math.sin(frame * 0.45)) : 0;
  const scale = character.scale ?? 1.0;

  const isElder = character.outfit === "sarung_peci";
  const isCity = character.outfit === "city_shirt";
  const isApron = character.outfit === "apron";

  const renderEyes = () => {
    switch (character.mood) {
      case "happy":
        return (
          <>
            <path d="M 78 96 Q 88 84 98 96" stroke="#1e1e1e" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M 122 96 Q 132 84 142 96" stroke="#1e1e1e" strokeWidth="5" fill="none" strokeLinecap="round" />
          </>
        );
      case "smug":
        return (
          <>
            <path d="M 76 92 L 100 94" stroke="#1e1e1e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="88" cy="99" r="4" fill="#1e1e1e" />
            <path d="M 120 94 L 144 92" stroke="#1e1e1e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="132" cy="99" r="4" fill="#1e1e1e" />
          </>
        );
      case "angry":
        return (
          <>
            <path d="M 76 86 L 100 95" stroke="#1e1e1e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="88" cy="100" r="4.5" fill="#1e1e1e" />
            <path d="M 144 86 L 120 95" stroke="#1e1e1e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="132" cy="100" r="4.5" fill="#1e1e1e" />
          </>
        );
      case "shocked":
        return (
          <>
            <circle cx="88" cy="96" r="11" fill="#ffffff" stroke="#1e1e1e" strokeWidth="4" />
            <circle cx="88" cy="96" r="4" fill="#1e1e1e" />
            <circle cx="132" cy="96" r="11" fill="#ffffff" stroke="#1e1e1e" strokeWidth="4" />
            <circle cx="132" cy="96" r="4" fill="#1e1e1e" />
          </>
        );
      case "sad":
      case "confused":
        return (
          <>
            <path d="M 76 90 Q 88 84 98 90" stroke="#1e1e1e" strokeWidth="4" fill="none" />
            <circle cx="88" cy="99" r="5" fill="#1e1e1e" />
            <path d="M 122 90 Q 132 84 144 90" stroke="#1e1e1e" strokeWidth="4" fill="none" />
            <circle cx="132" cy="99" r="5" fill="#1e1e1e" />
          </>
        );
      default:
        return (
          <>
            <circle cx="88" cy="96" r="5.5" fill="#1e1e1e" />
            <circle cx="132" cy="96" r="5.5" fill="#1e1e1e" />
          </>
        );
    }
  };

  const renderMouth = () => {
    if (mouthOpen > 0.35) {
      return (
        <ellipse
          cx="110"
          cy="122"
          rx="11"
          ry={5 + mouthOpen * 9}
          fill="#2d2d2d"
          stroke="#1e1e1e"
          strokeWidth="3"
        />
      );
    }
    if (character.mood === "happy" || character.mood === "smug") {
      return <path d="M 96 118 Q 110 132 124 118" stroke="#1e1e1e" strokeWidth="4.5" fill="none" strokeLinecap="round" />;
    }
    if (character.mood === "sad" || character.mood === "confused" || character.mood === "shocked") {
      return <path d="M 96 126 Q 110 114 124 126" stroke="#1e1e1e" strokeWidth="4.5" fill="none" strokeLinecap="round" />;
    }
    return <line x1="98" y1="122" x2="122" y2="122" stroke="#1e1e1e" strokeWidth="4.5" strokeLinecap="round" />;
  };

  const renderProp = () => {
    const swing = Math.sin(sceneFrame * 0.25) * 14;
    switch (character.prop) {
      case "broom":
        return (
          <g transform={`translate(178, 170) rotate(${swing})`}>
            <line x1="0" y1="-90" x2="0" y2="80" stroke="#7c502b" strokeWidth="8" strokeLinecap="round" />
            <polygon points="-24,80 24,80 34,135 -34,135" fill="#d9b26f" stroke="#5b3e1b" strokeWidth="4" />
          </g>
        );
      case "bucket":
        return (
          <g transform="translate(172, 232)">
            <path d="M -22 0 L 22 0 L 16 42 L -16 42 Z" fill="#6b9bc3" stroke="#1e1e1e" strokeWidth="4" />
            <path d="M -18 0 Q 0 -24 18 0" fill="none" stroke="#1e1e1e" strokeWidth="4" />
          </g>
        );
      case "leaf":
        return (
          <g transform={`translate(176, 155) rotate(${-15 + swing * 0.5})`}>
            <ellipse cx="0" cy="0" rx="22" ry="38" fill="#b7662a" stroke="#4e260c" strokeWidth="4" />
            <line x1="0" y1="-34" x2="0" y2="48" stroke="#4e260c" strokeWidth="3.5" />
          </g>
        );
      case "suitcase":
        return (
          <g transform="translate(166, 226)">
            <rect x="-26" y="0" width="52" height="62" rx="8" fill="#4f74a8" stroke="#1e1e1e" strokeWidth="4" />
            <path d="M -12 0 L -12 -14 L 12 -14 L 12 0" fill="none" stroke="#1e1e1e" strokeWidth="4" />
          </g>
        );
      case "phone":
        return (
          <g transform="translate(172, 168) rotate(-12)">
            <rect x="-12" y="-22" width="24" height="42" rx="4" fill="#2b2b2b" stroke="#1e1e1e" strokeWidth="3" />
            <rect x="-9" y="-16" width="18" height="30" fill="#7fd1ff" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        position: "absolute",
        left: POS_X[character.position],
        bottom: 330,
        transform: `translate(-50%, ${bounceY}px) rotate(${tiltDeg}deg) scale(${scale})`,
        filter: "drop-shadow(0px 18px 14px rgba(0,0,0,0.35))",
      }}
    >
      <svg width="240" height="340" viewBox="0 0 220 330">
        {/* Stick Legs */}
        <line x1="88" y1="252" x2="86" y2="316" stroke="#1e1e1e" strokeWidth="8" strokeLinecap="round" />
        <line x1="132" y1="252" x2="134" y2="316" stroke="#1e1e1e" strokeWidth="8" strokeLinecap="round" />

        {/* Stick Arms */}
        <path d="M 54 184 Q 24 202 36 226" stroke="#1e1e1e" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M 166 184 Q 194 196 178 216" stroke="#1e1e1e" strokeWidth="7" fill="none" strokeLinecap="round" />

        {/* Capsule Body */}
        <rect
          x="52"
          y="46"
          width="116"
          height="214"
          rx="58"
          fill="#fbfbf9"
          stroke="#1e1e1e"
          strokeWidth="6"
        />

        {/* Hair / Peci */}
        {isElder ? (
          <>
            <rect x="66" y="22" width="88" height="38" rx="6" fill="#232326" stroke="#111" strokeWidth="5" />
            <path d="M 52 104 Q 44 120 56 132" stroke="#9ea4ad" strokeWidth="10" fill="none" strokeLinecap="round" />
            <path d="M 168 104 Q 176 120 164 132" stroke="#9ea4ad" strokeWidth="10" fill="none" strokeLinecap="round" />
            {/* Stubble */}
            <circle cx="88" cy="140" r="2" fill="#666" />
            <circle cx="102" cy="144" r="2" fill="#666" />
            <circle cx="118" cy="144" r="2" fill="#666" />
            <circle cx="132" cy="140" r="2" fill="#666" />
          </>
        ) : (
          <path
            d="M 52 98 C 52 38, 168 38, 168 98 C 150 66, 108 66, 86 78 C 72 86, 60 88, 52 98 Z"
            fill="#242428"
            stroke="#1e1e1e"
            strokeWidth="4"
          />
        )}

        {/* Outfit */}
        {isElder && (
          <g>
            <rect x="55" y="196" width="110" height="62" rx="14" fill="#2f7d7a" stroke="#1e1e1e" strokeWidth="5" />
            <line x1="56" y1="216" x2="164" y2="216" stroke="#62b4b0" strokeWidth="4" />
            <line x1="56" y1="236" x2="164" y2="236" stroke="#62b4b0" strokeWidth="4" />
            <line x1="90" y1="196" x2="90" y2="256" stroke="#1e5754" strokeWidth="4" />
            <line x1="130" y1="196" x2="130" y2="256" stroke="#1e5754" strokeWidth="4" />
          </g>
        )}

        {isCity && (
          <g>
            <polygon points="110,174 86,162 86,186" fill="#e6e6e6" stroke="#1e1e1e" strokeWidth="3" />
            <polygon points="110,174 134,162 134,186" fill="#e6e6e6" stroke="#1e1e1e" strokeWidth="3" />
            <circle cx="110" cy="174" r="5" fill="#444" />
            <rect x="54" y="232" width="112" height="14" fill="#3a3a40" stroke="#1e1e1e" strokeWidth="3" />
            <rect x="100" y="230" width="20" height="18" fill="#d9c07c" stroke="#1e1e1e" strokeWidth="3" />
          </g>
        )}

        {isApron && (
          <rect x="56" y="176" width="108" height="80" rx="18" fill="#4b648a" stroke="#1e1e1e" strokeWidth="5" />
        )}

        {character.outfit === "villager" && (
          <rect x="56" y="180" width="108" height="76" rx="18" fill="#4a5f7a" stroke="#1e1e1e" strokeWidth="5" />
        )}

        {/* Face */}
        {renderEyes()}
        {renderMouth()}

        {/* Prop */}
        {renderProp()}
      </svg>
    </div>
  );
};
