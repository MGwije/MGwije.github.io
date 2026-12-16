export type Mood =
  | 'panic'
  | 'hype'
  | 'smug'
  | 'tired'
  | 'confusion'
  | 'celebration'
  | 'chaos'
  | 'wholesome'
  | 'laser_focus';

export type MotionVibe =
  | 'dramatic_zoom'
  | 'pure_chaos'
  | 'vibing_bounce'
  | 'glitch_panic'
  | 'wholesome_sparkle'
  | 'laser_focus'
  | 'orbit_spin'
  | 'dvd_bounce'
  | 'jelly_wobble'
  | 'heartbeat_thump';

export type BackgroundTheme =
  | 'anime_speed'
  | 'comic_burst'
  | 'retro_grid'
  | 'glitch_void'
  | 'fire_inferno'
  | 'floating_emojis'
  | 'neon_stars'
  | 'hyperspace'
  | 'rainbow_pulse'
  | 'matrix_rain'
  | 'golden_radiance';

export interface MemeEffects {
  laserEyes: boolean;
  sweatDrop: boolean;
  sparkles: boolean;
  screenShake: boolean;
  soundWaves: boolean;
  vignette: boolean;
  colorGlitch: boolean;
  moneyRain: boolean;
  thugLifeGlasses: boolean;
  partyConfetti: boolean;
  heartEyes: boolean;
}

export type CharacterArchetype = 'skeleton' | 'man' | 'woman' | 'child' | 'dog' | 'cat';

export type SkeletonAction =
  | 'spooky_dance'
  | 'floss'
  | 'panic_run'
  | 'air_guitar'
  | 'rage_flail'
  | 'disco'
  | 'moonwalk'
  | 'kung_fu'
  | 'quadruped_run'
  | 'tail_wag'
  | 'begging'
  | 'pounce';

export type SkeletonStyle = 'bones' | 'stickman' | 'neon_glow' | 'cyber';
export type SkeletonHead = 'skull' | 'stick' | 'emoji' | 'photo' | 'character_face';

export type HairStyle = 'short' | 'long' | 'ponytail' | 'curly' | 'bald';
export type OutfitStyle = 'casual' | 'suit' | 'dress' | 'hoodie' | 'athletic';

export interface CharacterAppearance {
  skinTone: string;
  hairColor: string;
  hairStyle: HairStyle;
  shirtColor: string;
  pantsColor: string;
  shoeColor: string;
  outfit: OutfitStyle;
  furColor: string;
  secondaryFurColor: string;
  collarColor: string;
}

export interface SkeletonConfig {
  archetype?: CharacterArchetype;
  action: SkeletonAction;
  style: SkeletonStyle;
  boneColor: string;
  boneThickness: number;
  headType: SkeletonHead;
  headEmoji?: string;
  glowingEyes: boolean;
  eyeColor: string;
  appearance?: CharacterAppearance;
}

export type CharacterConfig = SkeletonConfig;

export interface MemeConfig {
  id: string;
  prompt: string;
  topCaption: string;
  middleCaption?: string;
  bottomCaption: string;
  subjectType: 'emoji' | 'image' | 'skeleton';
  emoji: string;
  customImageUrl?: string | null;
  imageCrop?: 'template' | 'contain' | 'circle';
  templateId?: string | null;
  templateName?: string | null;
  skeletonConfig?: SkeletonConfig;
  subjectScale: number; // 0.5 - 2.0
  subjectOffsetX: number; // -150 to 150
  subjectOffsetY: number; // -150 to 150
  subjectRotation: number; // -180 to 180 deg
  flipHorizontal: boolean;
  motionIntensity: number; // 0.5 - 2.0
  laserEyeColor?: string;

  mood: Mood;
  motionVibe: MotionVibe;
  backgroundTheme: BackgroundTheme;
  effects: MemeEffects;
  speed: number; // 0.75, 1, 1.25, 1.5, etc.

  palette: {
    primary: string;
    secondary: string;
    accent: string;
    bgDark: string;
  };

  // Typography customizations
  fontFamily: string;
  textColor: string;
  strokeColor: string;
  strokeWidth: number;
  fontSize: number; // scale factor
  topCaptionY?: number;
  bottomCaptionY?: number;
}

export interface ExportProgress {
  status: 'idle' | 'rendering' | 'encoding' | 'completed' | 'error';
  percent: number;
  stage: string;
  fileUrl?: string;
  fileBlob?: Blob;
  fileName?: string;
  fileSizeBytes?: number;
  format?: 'gif' | 'webm' | 'png';
  error?: string;
}

export interface PresetTemplate {
  id: string;
  name: string;
  description: string;
  samplePrompt: string;
  config: MemeConfig;
}

export type MemePostFormat =
  | 'social_tweet'
  | 'modern_banner'
  | 'classic_macro'
  | 'breaking_news'
  | 'two_panel';

export interface MemePostConfig {
  format: MemePostFormat;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  postText: string;
  breakingHeadline?: string;
  panel1Title?: string;
  panel1Emoji?: string;
  panel2Title?: string;
  panel2Emoji?: string;
  theme: 'dark' | 'light';
  badge: 'verified' | 'pro' | 'none';
  likesCount: string;
  repostsCount: string;
}
