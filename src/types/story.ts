export type BackdropType =
  | "village_leaves"
  | "village_dry"
  | "village_fence"
  | "village_well"
  | "village_shed"
  | "village_sunset"
  | "cutaway";

export type CameraMove =
  | "zoom_in"
  | "zoom_out"
  | "pan_left"
  | "pan_right"
  | "orbit_subtle"
  | "static";

export type ParticleType =
  | "none"
  | "falling_leaves"
  | "fire_smoke"
  | "heat_shimmer"
  | "dust";

export type OverlayType = "none" | "camera_viewfinder";

export type OutfitType = "sarung_peci" | "city_shirt" | "villager" | "apron";

export type MoodType =
  | "happy"
  | "smug"
  | "angry"
  | "confused"
  | "sad"
  | "wise"
  | "shocked";

export type PropType = "none" | "broom" | "bucket" | "leaf" | "suitcase" | "phone";

export interface CharacterConfig {
  id: string;
  outfit: OutfitType;
  mood: MoodType;
  prop?: PropType;
  position: "left" | "center" | "right";
  speaking?: boolean;
  scale?: number;
}

export interface CutawayConfig {
  leftLabel: string;
  rightLabel: string;
  leftStatus: string;
  rightStatus: string;
  caption: string;
}

export interface SceneConfig {
  id: string;
  narration: string;
  backdrop: BackdropType;
  camera: CameraMove;
  particles?: ParticleType;
  overlay?: OverlayType;
  characters: CharacterConfig[];
  cutaway?: CutawayConfig;
  startFrame: number;
  durationInFrames: number;
}

export interface SubtitleChunk {
  text: string;
  startFrame: number;
  endFrame: number;
}

export interface GeneratedTimeline {
  title: string;
  fps: number;
  durationInFrames: number;
  hasBgm?: boolean;
  scenes: SceneConfig[];
  subtitles: SubtitleChunk[];
}
