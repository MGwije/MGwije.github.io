import React, { useState, useRef, useMemo } from 'react';
import {
  Type,
  Activity,
  Smile,
  Palette,
  Zap,
  Gauge,
  SlidersHorizontal,
  Upload,
  RotateCw,
  Move,
  FlipHorizontal,
  Maximize2,
  DollarSign,
  Glasses,
  PartyPopper,
  Heart,
  Eye,
  Search,
} from 'lucide-react';
import {
  MemeConfig,
  MotionVibe,
  BackgroundTheme,
  SkeletonConfig,
  SkeletonAction,
  SkeletonStyle,
  SkeletonHead,
  CharacterArchetype,
  CharacterAppearance,
  HairStyle,
  OutfitStyle,
} from '../types/meme';
import { DEFAULT_SKELETON_CONFIG, DEFAULT_APPEARANCE } from '../services/characterRenderer';
import { searchEmojis, EMOJI_CATEGORIES } from '../services/emojiLibrary';

interface ControlPanelProps {
  config: MemeConfig;
  onChange: (updated: MemeConfig) => void;
  onOpenEmojiPicker?: () => void;
}

const MOTION_VIBES: { id: MotionVibe; label: string; icon: string; desc: string }[] = [
  { id: 'dramatic_zoom', label: 'Dramatic Zoom', icon: '🔍', desc: 'Heartbeat suspense zoom & pulse' },
  { id: 'pure_chaos', label: 'Pure Chaos', icon: '🌀', desc: 'Frantic screen shake & vibration' },
  { id: 'vibing_bounce', label: 'Vibing Bounce', icon: '🕺', desc: 'Rhythmic squash & stretch bobbing' },
  { id: 'glitch_panic', label: 'Glitch Panic', icon: '⚡', desc: 'Twitchy horizontal slices & eye sweat' },
  { id: 'wholesome_sparkle', label: 'Wholesome Sparkle', icon: '✨', desc: 'Gentle floating hover & star twinkles' },
  { id: 'laser_focus', label: 'Laser Focus', icon: '👁️', desc: 'Locked-in glow & laser eye beams' },
  { id: 'dvd_bounce', label: 'DVD Corner Bounce', icon: '📀', desc: 'Classic DVD screensaver corner ricochet' },
  { id: 'jelly_wobble', label: 'Jelly Wobble', icon: '🍮', desc: 'Squishy organic harmonic wobble' },
  { id: 'heartbeat_thump', label: 'Heartbeat Thump', icon: '💓', desc: 'Double pulse adrenaline pump' },
  { id: 'orbit_spin', label: 'Orbit Spin', icon: '💫', desc: 'Circular planetary wobble & roll' },
];

const BACKGROUND_THEMES: {
  id: BackgroundTheme;
  label: string;
  colors: string[];
}[] = [
  { id: 'anime_speed', label: 'Anime Speed', colors: ['#38bdf8', '#0f172a'] },
  { id: 'comic_burst', label: 'Comic Burst', colors: ['#f59e0b', '#dc2626'] },
  { id: 'retro_grid', label: 'Retro Synthwave', colors: ['#ec4899', '#8b5cf6'] },
  { id: 'glitch_void', label: 'Glitch CRT', colors: ['#a855f7', '#090d16'] },
  { id: 'fire_inferno', label: 'Fire Inferno', colors: ['#f97316', '#7f1d1d'] },
  { id: 'floating_emojis', label: 'Emoji Matrix', colors: ['#f472b6', '#1f1325'] },
  { id: 'neon_stars', label: 'Neon Stars', colors: ['#c084fc', '#2e1065'] },
  { id: 'hyperspace', label: 'Hyperspace', colors: ['#38bdf8', '#030712'] },
  { id: 'rainbow_pulse', label: 'Rainbow Pulse', colors: ['#10b981', '#f43f5e'] },
  { id: 'matrix_rain', label: 'Matrix Code', colors: ['#22c55e', '#022c22'] },
  { id: 'golden_radiance', label: 'Golden Radiance', colors: ['#facc15', '#451a03'] },
];


const SKELETON_ACTIONS: { id: SkeletonAction; label: string; icon: string; desc: string }[] = [
  { id: 'spooky_dance', label: 'Spooky Dance', icon: '🕺', desc: 'Classic spooky hip shake & waving ribs' },
  { id: 'floss', label: 'The Floss', icon: '🤸', desc: 'Fast hip-swaying arm floss dance' },
  { id: 'panic_run', label: 'Panic Run', icon: '🏃', desc: 'Frantic high-knee running for your life' },
  { id: 'air_guitar', label: 'Air Guitar', icon: '🎸', desc: 'Headbanging heavy metal guitar shred' },
  { id: 'rage_flail', label: 'Rage Tantrum', icon: '🤾', desc: 'Wild flailing and jumping tantrum' },
  { id: 'disco', label: 'Disco Fever', icon: '🪩', desc: 'Saturday Night Fever finger-pointing pose' },
  { id: 'moonwalk', label: 'Moonwalk Glide', icon: '👟', desc: 'Smooth Michael Jackson backward slide' },
  { id: 'kung_fu', label: 'Kung Fu Kick', icon: '🥋', desc: 'Flying roundhouse ninja martial arts' },
];

const ANIMAL_ACTIONS: { id: SkeletonAction; label: string; icon: string; desc: string }[] = [
  { id: 'quadruped_run', label: 'Zoomies Run', icon: '🏃‍♂️', desc: 'Full-speed 4-legged gallop' },
  { id: 'tail_wag', label: 'Happy Tail Wag', icon: '🐕', desc: 'Joyful body bounce & fast wagging tail' },
  { id: 'begging', label: 'Beg / Stand Up', icon: '🐾', desc: 'Sitting on hind legs waving front paws' },
  { id: 'pounce', label: 'Flying Pounce', icon: '😼', desc: 'Sneaky crouch & flying leap' },
  { id: 'disco', label: '2-Leg Dance', icon: '🕺', desc: 'Hilarious viral pet standing dance' },
  { id: 'air_guitar', label: 'Air Guitar Shred', icon: '🎸', desc: 'Heavy metal animal rocker' },
];

const CHARACTER_ARCHETYPES: { id: CharacterArchetype; label: string; icon: string; desc: string }[] = [
  { id: 'man', label: 'Man', icon: '👨', desc: 'Adult human male with suits/outfits' },
  { id: 'woman', label: 'Woman', icon: '👩', desc: 'Adult human female with dress/hair' },
  { id: 'child', label: 'Child', icon: '🧒', desc: 'Chibi bouncy kid/toddler' },
  { id: 'dog', label: 'Dog', icon: '🐶', desc: 'Galloping doggo with wagging tail' },
  { id: 'cat', label: 'Cat', icon: '🐱', desc: 'Pouncing kitty with twitching tail' },
  { id: 'skeleton', label: 'Skeleton', icon: '💀', desc: 'Spooky bone ragdoll & stickman' },
];

const OUTFIT_STYLES: { id: OutfitStyle; label: string; icon: string }[] = [
  { id: 'casual', label: 'Casual', icon: '👕' },
  { id: 'suit', label: 'Suit & Tie', icon: '👔' },
  { id: 'dress', label: 'Dress', icon: '👗' },
  { id: 'hoodie', label: 'Hoodie', icon: '🧥' },
  { id: 'athletic', label: 'Athletic', icon: '🎽' },
];

const HAIR_STYLES: { id: HairStyle; label: string }[] = [
  { id: 'short', label: 'Short' },
  { id: 'long', label: 'Long Wavy' },
  { id: 'ponytail', label: 'Ponytail' },
  { id: 'curly', label: 'Curly' },
  { id: 'bald', label: 'Bald' },
];

const SKIN_TONES = [
  { color: '#fde68a', label: 'Fair' },
  { color: '#fcd34d', label: 'Peach' },
  { color: '#f59e0b', label: 'Tan' },
  { color: '#d97706', label: 'Bronze' },
  { color: '#78350f', label: 'Dark' },
];

const HAIR_COLORS = [
  { color: '#1e293b', label: 'Black' },
  { color: '#78350f', label: 'Brown' },
  { color: '#f59e0b', label: 'Blonde' },
  { color: '#dc2626', label: 'Red' },
  { color: '#94a3b8', label: 'Silver' },
];

const FUR_COLORS = [
  { color: '#d97706', label: 'Golden' },
  { color: '#ea580c', label: 'Orange' },
  { color: '#1e293b', label: 'Black' },
  { color: '#64748b', label: 'Grey' },
  { color: '#f8fafc', label: 'White' },
];

const SKELETON_STYLES: { id: SkeletonStyle; label: string; icon: string }[] = [
  { id: 'bones', label: 'Spooky Bones', icon: '💀' },
  { id: 'stickman', label: 'Classic Stick', icon: '🚶' },
  { id: 'neon_glow', label: 'Neon Glow', icon: '⚡' },
  { id: 'cyber', label: 'Cyber Android', icon: '🤖' },
];

const FONT_OPTIONS = [
  { id: "'Anton', 'Impact', sans-serif", label: 'Impact / Anton' },
  { id: "'Bungee', sans-serif", label: 'Bungee (Comic Block)' },
  { id: "'Rubik Mono One', monospace", label: 'Rubik Mono (Retro)' },
  { id: "'Inter', sans-serif", label: 'Inter (Modern Bold)' },
];

const SPEED_OPTIONS = [0.75, 1.0, 1.25, 1.5];

export const ControlPanel: React.FC<ControlPanelProps> = ({
  config,
  onChange,
  onOpenEmojiPicker,
}) => {
  const [activeTab, setActiveTab] = useState<'captions' | 'subject' | 'motion' | 'style' | 'fx'>('captions');
  const [customEmojiInput, setCustomEmojiInput] = useState('');
  const [inlineEmojiSearch, setInlineEmojiSearch] = useState('');
  const [inlineEmojiCategory, setInlineEmojiCategory] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const inlineEmojis = useMemo(() => {
    return searchEmojis(inlineEmojiSearch, inlineEmojiCategory).slice(0, 80);
  }, [inlineEmojiSearch, inlineEmojiCategory]);

  const updateField = <K extends keyof MemeConfig>(key: K, value: MemeConfig[K]) => {
    onChange({
      ...config,
      [key]: value,
    });
  };

  const updateEffect = (effectKey: keyof MemeConfig['effects']) => {
    onChange({
      ...config,
      effects: {
        ...config.effects,
        [effectKey]: !config.effects[effectKey],
      },
    });
  };

  const updatePalette = (colorKey: keyof MemeConfig['palette'], colorVal: string) => {
    onChange({
      ...config,
      palette: {
        ...config.palette,
        [colorKey]: colorVal,
      },
    });
  };

  const skelConfig = config.skeletonConfig || DEFAULT_SKELETON_CONFIG;
  const appConfig = skelConfig.appearance || DEFAULT_APPEARANCE;

  const updateSkeletonConfig = <K extends keyof SkeletonConfig>(key: K, value: SkeletonConfig[K]) => {
    onChange({
      ...config,
      skeletonConfig: {
        ...skelConfig,
        [key]: value,
      },
    });
  };

  const updateAppearance = <K extends keyof CharacterAppearance>(
    key: K,
    value: CharacterAppearance[K]
  ) => {
    onChange({
      ...config,
      skeletonConfig: {
        ...skelConfig,
        appearance: {
          ...appConfig,
          [key]: value,
        },
      },
    });
  };

  const handleCustomEmojiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customEmojiInput.trim()) {
      onChange({
        ...config,
        subjectType: 'emoji',
        emoji: customEmojiInput.trim(),
      });
      setCustomEmojiInput('');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        const dataUrl = loadEvt.target?.result as string;
        onChange({
          ...config,
          subjectType: 'image',
          customImageUrl: dataUrl,
          templateId: null,
          templateName: null,
          imageCrop: config.imageCrop || 'contain',
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full flex flex-col gap-4 p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 backdrop-blur-md shadow-xl">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-purple-400" />
          <h3 className="font-bold text-slate-100 text-sm tracking-wide">
            Fine-Tune Your Meme
          </h3>
        </div>
        <span className="text-[11px] font-semibold text-purple-300 bg-purple-950/60 border border-purple-500/30 px-2 py-0.5 rounded-full">
          Instant Live Preview
        </span>
      </div>

      {/* Control Tabs */}
      <div className="flex border-b border-slate-700/60 pb-1 gap-1 overflow-x-auto scrollbar-none">
        {[
          { id: 'captions', label: 'Captions', icon: Type },
          { id: 'subject', label: '🎭 Character Rig', icon: Smile, highlight: true },
          { id: 'motion', label: 'Motion', icon: Activity },
          { id: 'style', label: 'Colors & Theme', icon: Palette },
          { id: 'fx', label: 'Stickers & FX', icon: Zap },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-purple-600 text-white shadow-md'
                  : tab.highlight
                  ? 'text-purple-300 bg-purple-950/40 border border-purple-500/40 hover:bg-purple-900/50 hover:text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.highlight && (
                <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse ml-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: CAPTIONS & TYPOGRAPHY */}
      {activeTab === 'captions' && (
        <div className="flex flex-col gap-4">
          {/* Captions Inputs */}
          <div className="flex flex-col gap-2.5">
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-[10px] font-extrabold uppercase text-slate-500">
                TOP
              </span>
              <input
                type="text"
                value={config.topCaption}
                onChange={(e) => updateField('topCaption', e.target.value.toUpperCase())}
                placeholder="TOP CAPTION..."
                className="w-full pl-14 pr-3 py-2 text-sm font-black bg-slate-900/90 text-white rounded-xl border border-slate-700 focus:border-purple-500 outline-none uppercase font-sans tracking-wide"
              />
            </div>

            <div className="relative">
              <span className="absolute left-3 top-2.5 text-[10px] font-extrabold uppercase text-slate-500">
                MIDDLE
              </span>
              <input
                type="text"
                value={config.middleCaption || ''}
                onChange={(e) => updateField('middleCaption', e.target.value.toUpperCase())}
                placeholder="(Optional 3rd Subtitle / Punchline)..."
                className="w-full pl-16 pr-3 py-2 text-xs font-bold bg-slate-900/70 text-purple-200 rounded-xl border border-slate-700/70 focus:border-purple-500 outline-none uppercase"
              />
            </div>

            <div className="relative">
              <span className="absolute left-3 top-2.5 text-[10px] font-extrabold uppercase text-slate-500">
                BOTTOM
              </span>
              <input
                type="text"
                value={config.bottomCaption}
                onChange={(e) => updateField('bottomCaption', e.target.value.toUpperCase())}
                placeholder="BOTTOM CAPTION..."
                className="w-full pl-16 pr-3 py-2 text-sm font-black bg-slate-900/90 text-white rounded-xl border border-slate-700 focus:border-purple-500 outline-none uppercase font-sans tracking-wide"
              />
            </div>
          </div>

          {/* Typography Settings */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-700/60">
            {/* Font Family */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-400">Font Family</label>
              <select
                value={config.fontFamily || "'Anton', 'Impact', sans-serif"}
                onChange={(e) => updateField('fontFamily', e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-slate-900 text-white rounded-lg border border-slate-700 outline-none"
              >
                {FONT_OPTIONS.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Font Size Scaling */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[11px] font-bold uppercase text-slate-400">
                <span>Text Size</span>
                <span>{config.fontSize || 1}x</span>
              </div>
              <input
                type="range"
                min={0.7}
                max={1.4}
                step={0.05}
                value={config.fontSize || 1}
                onChange={(e) => updateField('fontSize', Number(e.target.value))}
                className="h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-500 mt-2"
              />
            </div>

            {/* Text Color */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-400">Text Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.textColor || '#FFFFFF'}
                  onChange={(e) => updateField('textColor', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300">{config.textColor || '#FFFFFF'}</span>
              </div>
            </div>

            {/* Stroke Outline Color */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase text-slate-400">Stroke Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.strokeColor || '#000000'}
                  onChange={(e) => updateField('strokeColor', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300">{config.strokeColor || '#000000'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SUBJECT & CHARACTER (EMOJI OR USER PHOTO) */}
      {activeTab === 'subject' && (
        <div className="flex flex-col gap-4">
          {/* Subject Mode Switch (3-way) */}
          <div className="grid grid-cols-3 gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-700">
            <button
              type="button"
              onClick={() => updateField('subjectType', 'emoji')}
              className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                config.subjectType === 'emoji' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              🐱 Emoji
            </button>
            <button
              type="button"
              onClick={() => updateField('subjectType', 'image')}
              className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                config.subjectType === 'image' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              🖼️ Photo
            </button>
            <button
              type="button"
              onClick={() => {
                updateField('subjectType', 'skeleton');
                if (!config.skeletonConfig) {
                  updateField('skeletonConfig', DEFAULT_SKELETON_CONFIG);
                }
              }}
              className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                config.subjectType === 'skeleton'
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🏃 Characters
            </button>
          </div>

          {/* Mode 1: Moving Kinematic Character Rig */}
          {config.subjectType === 'skeleton' ? (
            <div className="flex flex-col gap-3.5 p-3 rounded-xl bg-slate-900/90 border border-purple-500/30 shadow-inner">
              {/* 1. Character Archetype Switcher (Man, Woman, Child, Dog, Cat, Skeleton) */}
              <div className="flex flex-col gap-1.5 border-b border-slate-800 pb-2.5">
                <label className="text-[11px] font-bold uppercase text-slate-400 flex items-center justify-between">
                  <span>Character Type</span>
                  <span className="text-purple-400 capitalize font-mono text-[10px]">
                    {skelConfig.archetype || 'skeleton'}
                  </span>
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {CHARACTER_ARCHETYPES.map((arch) => {
                    const isSelected = (skelConfig.archetype || 'skeleton') === arch.id;
                    return (
                      <button
                        key={arch.id}
                        type="button"
                        onClick={() => {
                          const currentApp = skelConfig.appearance || DEFAULT_APPEARANCE;
                          const isAnimal = arch.id === 'dog' || arch.id === 'cat';
                          let nextAction = skelConfig.action;
                          if (isAnimal && skelConfig.action === 'spooky_dance') {
                            nextAction = 'tail_wag';
                          } else if (
                            !isAnimal &&
                            (skelConfig.action === 'quadruped_run' ||
                              skelConfig.action === 'tail_wag' ||
                              skelConfig.action === 'begging' ||
                              skelConfig.action === 'pounce')
                          ) {
                            nextAction = 'floss';
                          }
                          onChange({
                            ...config,
                            subjectType: 'skeleton',
                            skeletonConfig: {
                              ...skelConfig,
                              archetype: arch.id,
                              action: nextAction,
                              headType: arch.id === 'skeleton' ? 'skull' : 'character_face',
                              appearance: {
                                ...currentApp,
                                ...(arch.id === 'man' ? { outfit: 'suit', shirtColor: '#0f172a' } : {}),
                                ...(arch.id === 'woman' ? { outfit: 'dress', shirtColor: '#ec4899', hairStyle: 'ponytail' } : {}),
                                ...(arch.id === 'child' ? { outfit: 'casual', shirtColor: '#eab308', pantsColor: '#2563eb' } : {}),
                                ...(arch.id === 'dog' ? { furColor: '#d97706' } : {}),
                                ...(arch.id === 'cat' ? { furColor: '#ea580c' } : {}),
                              },
                            },
                          });
                        }}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-gradient-to-b from-purple-600 to-pink-600 text-white font-bold shadow-md shadow-purple-900/50 scale-105 border border-purple-400'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700/50'
                        }`}
                      >
                        <span className="text-xl mb-0.5">{arch.icon}</span>
                        <span className="text-[11px] font-bold leading-tight">{arch.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Dance & Action Choreography Chips */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase text-slate-400 flex items-center justify-between">
                  <span>
                    {(skelConfig.archetype === 'dog' || skelConfig.archetype === 'cat')
                      ? '🐾 Animal Action & Gait'
                      : '🕺 Dance & Action Choreography'}
                  </span>
                  <span className="text-purple-400 lowercase font-mono text-[10px]">{skelConfig.action}</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {(skelConfig.archetype === 'dog' || skelConfig.archetype === 'cat'
                    ? ANIMAL_ACTIONS
                    : SKELETON_ACTIONS
                  ).map((act) => (
                    <button
                      key={act.id}
                      type="button"
                      onClick={() => updateSkeletonConfig('action', act.id)}
                      className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-left transition-all cursor-pointer ${
                        skelConfig.action === act.id
                          ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-900/40 border border-purple-400'
                          : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-slate-700/60'
                      }`}
                    >
                      <span className="text-sm shrink-0">{act.icon}</span>
                      <div className="truncate">
                        <div className="text-[11px] leading-tight truncate">{act.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. ARCHETYPE SPECIFIC CUSTOMIZATION */}
              {/* SUBSECTION A: HUMAN CHARACTERS (Man, Woman, Child) */}
              {(skelConfig.archetype === 'man' ||
                skelConfig.archetype === 'woman' ||
                skelConfig.archetype === 'child') && (
                <div className="flex flex-col gap-3 pt-1 border-t border-slate-800">
                  {/* Outfit Style & Hair Style */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {/* Outfit Style */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Outfit</label>
                      <div className="flex flex-wrap gap-1">
                        {OUTFIT_STYLES.map((out) => (
                          <button
                            key={out.id}
                            type="button"
                            onClick={() => updateAppearance('outfit', out.id)}
                            className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                              appConfig.outfit === out.id
                                ? 'bg-purple-600 text-white shadow'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white'
                            }`}
                          >
                            <span>{out.icon} {out.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Hair Style */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Hair Style</label>
                      <div className="flex flex-wrap gap-1">
                        {HAIR_STYLES.map((hs) => (
                          <button
                            key={hs.id}
                            type="button"
                            onClick={() => updateAppearance('hairStyle', hs.id)}
                            className={`px-2 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                              appConfig.hairStyle === hs.id
                                ? 'bg-purple-600 text-white shadow'
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white'
                            }`}
                          >
                            {hs.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Skin Tone & Hair Color */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {/* Skin Tone Swatches */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Skin Tone</label>
                      <div className="flex items-center gap-1.5">
                        {SKIN_TONES.map((st) => (
                          <button
                            key={st.color}
                            type="button"
                            onClick={() => updateAppearance('skinTone', st.color)}
                            className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
                              appConfig.skinTone === st.color
                                ? 'border-purple-400 scale-110 shadow'
                                : 'border-slate-700 hover:scale-105'
                            }`}
                            style={{ backgroundColor: st.color }}
                            title={st.label}
                          />
                        ))}
                        <input
                          type="color"
                          value={appConfig.skinTone}
                          onChange={(e) => updateAppearance('skinTone', e.target.value)}
                          className="w-6 h-6 rounded border border-slate-700 bg-transparent cursor-pointer ml-1"
                        />
                      </div>
                    </div>

                    {/* Hair Color Swatches */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Hair Color</label>
                      <div className="flex items-center gap-1.5">
                        {HAIR_COLORS.map((hc) => (
                          <button
                            key={hc.color}
                            type="button"
                            onClick={() => updateAppearance('hairColor', hc.color)}
                            className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
                              appConfig.hairColor === hc.color
                                ? 'border-purple-400 scale-110 shadow'
                                : 'border-slate-700 hover:scale-105'
                            }`}
                            style={{ backgroundColor: hc.color }}
                            title={hc.label}
                          />
                        ))}
                        <input
                          type="color"
                          value={appConfig.hairColor}
                          onChange={(e) => updateAppearance('hairColor', e.target.value)}
                          className="w-6 h-6 rounded border border-slate-700 bg-transparent cursor-pointer ml-1"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Clothing Colors (Top & Pants) */}
                  <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-800">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">
                        {appConfig.outfit === 'dress' ? 'Dress Color' : 'Top / Shirt'}
                      </label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={appConfig.shirtColor}
                          onChange={(e) => updateAppearance('shirtColor', e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-slate-300">{appConfig.shirtColor}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Pants / Skirt</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={appConfig.pantsColor}
                          onChange={(e) => updateAppearance('pantsColor', e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-slate-300">{appConfig.pantsColor}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Shoes</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={appConfig.shoeColor}
                          onChange={(e) => updateAppearance('shoeColor', e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-slate-300">{appConfig.shoeColor}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBSECTION B: ANIMAL CHARACTERS (Dog, Cat) */}
              {(skelConfig.archetype === 'dog' || skelConfig.archetype === 'cat') && (
                <div className="flex flex-col gap-3 pt-1 border-t border-slate-800">
                  {/* Fur Coat Preset Chips */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold uppercase text-slate-400">Fur Pattern Preset</label>
                    <div className="flex items-center gap-1.5">
                      {FUR_COLORS.map((fc) => (
                        <button
                          key={fc.color}
                          type="button"
                          onClick={() => updateAppearance('furColor', fc.color)}
                          className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
                            appConfig.furColor === fc.color
                              ? 'border-purple-400 scale-110 shadow'
                              : 'border-slate-700 hover:scale-105'
                          }`}
                          style={{ backgroundColor: fc.color }}
                          title={fc.label}
                        />
                      ))}
                      <input
                        type="color"
                        value={appConfig.furColor}
                        onChange={(e) => updateAppearance('furColor', e.target.value)}
                        className="w-6 h-6 rounded border border-slate-700 bg-transparent cursor-pointer ml-1"
                      />
                    </div>
                  </div>

                  {/* Fur Details (Main, Belly, Collar) */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Main Fur</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={appConfig.furColor}
                          onChange={(e) => updateAppearance('furColor', e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-slate-300">{appConfig.furColor}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Belly & Paws</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={appConfig.secondaryFurColor}
                          onChange={(e) => updateAppearance('secondaryFurColor', e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-slate-300">{appConfig.secondaryFurColor}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Collar</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={appConfig.collarColor}
                          onChange={(e) => updateAppearance('collarColor', e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="text-[10px] font-mono text-slate-300">{appConfig.collarColor}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBSECTION C: SKELETON SPECIFIC */}
              {(!skelConfig.archetype || skelConfig.archetype === 'skeleton') && (
                <div className="flex flex-col gap-3 pt-1 border-t border-slate-800">
                  {/* Rig Style */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-bold uppercase text-slate-400">Skeleton Style</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                      {SKELETON_STYLES.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => updateSkeletonConfig('style', st.id)}
                          className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            skelConfig.style === st.id
                              ? 'bg-purple-600 text-white shadow'
                              : 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span>{st.icon}</span>
                          <span className="truncate">{st.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bone Color, Thickness & Glowing Eyes */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1 border-t border-slate-800">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Bone Color</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={skelConfig.boneColor}
                          onChange={(e) => updateSkeletonConfig('boneColor', e.target.value)}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer"
                        />
                        <span className="text-[11px] font-mono text-slate-300">{skelConfig.boneColor}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[10px] font-bold uppercase text-slate-400">
                        <span>Thickness</span>
                        <span>{skelConfig.boneThickness}px</span>
                      </div>
                      <input
                        type="range"
                        min={3}
                        max={12}
                        step={1}
                        value={skelConfig.boneThickness}
                        onChange={(e) => updateSkeletonConfig('boneThickness', Number(e.target.value))}
                        className="h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-500 mt-1"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Laser Eye Sockets</label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateSkeletonConfig('glowingEyes', !skelConfig.glowingEyes)}
                          className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer transition-all ${
                            skelConfig.glowingEyes ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {skelConfig.glowingEyes ? '🔥 ON' : 'OFF'}
                        </button>
                        {skelConfig.glowingEyes && (
                          <input
                            type="color"
                            value={skelConfig.eyeColor}
                            onChange={(e) => updateSkeletonConfig('eyeColor', e.target.value)}
                            className="w-6 h-6 rounded border border-slate-700 bg-transparent cursor-pointer"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 4. HEAD TYPE SELECTOR (Shared across all characters) */}
              <div className="flex flex-col gap-1.5 pt-1 border-t border-slate-800">
                <label className="text-[11px] font-bold uppercase text-slate-400">Head Attachment</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                  {[
                    { id: 'character_face', label: 'Face', icon: '👤' },
                    { id: 'skull', label: 'Skull', icon: '💀' },
                    { id: 'emoji', label: 'Emoji Head', icon: '🐱' },
                    { id: 'photo', label: 'Photo Head', icon: '🖼️' },
                  ].map((hd) => (
                    <button
                      key={hd.id}
                      type="button"
                      onClick={() => updateSkeletonConfig('headType', hd.id as SkeletonHead)}
                      className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        (skelConfig.headType || (skelConfig.archetype === 'skeleton' ? 'skull' : 'character_face')) === hd.id
                          ? 'bg-purple-600 text-white shadow'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span>{hd.icon}</span>
                      <span className="truncate">{hd.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* If Head Type is Emoji: allow custom head emoji */}
              {skelConfig.headType === 'emoji' && (
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-800/80 border border-slate-700">
                  <span className="text-xs text-slate-300 font-semibold">Head Emoji:</span>
                  <button
                    type="button"
                    onClick={onOpenEmojiPicker}
                    className="text-xl px-2 py-0.5 rounded bg-slate-700 hover:bg-slate-600 cursor-pointer"
                  >
                    {skelConfig.headEmoji || config.emoji || '💀'}
                  </button>
                  <input
                    type="text"
                    value={skelConfig.headEmoji || config.emoji || ''}
                    onChange={(e) => updateSkeletonConfig('headEmoji', e.target.value)}
                    placeholder="Type emoji or pick from keyboard"
                    className="w-24 px-2 py-1 text-xs bg-slate-900 text-white rounded border border-slate-700 outline-none text-center"
                  />
                  <button
                    type="button"
                    onClick={onOpenEmojiPicker}
                    className="text-[11px] text-purple-400 hover:text-purple-300 font-semibold cursor-pointer underline ml-auto"
                  >
                    Pick from 1,350+ Emojis
                  </button>
                </div>
              )}
            </div>
          ) : config.subjectType === 'emoji' ? (
            <div className="flex flex-col gap-2.5">
              {/* Full Emoji Keyboard Modal Trigger */}
              <button
                type="button"
                onClick={onOpenEmojiPicker}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 text-white text-xs font-bold shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <span>🌟 Full Screen Emoji Keyboard (1,350+ Emojis)</span>
              </button>

              {/* Inline Search Bar */}
              <div className="relative flex items-center">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                <input
                  type="text"
                  value={inlineEmojiSearch}
                  onChange={(e) => setInlineEmojiSearch(e.target.value)}
                  placeholder="Filter 1,350+ emojis (e.g. 'cat', 'crying', 'fire', 'moai')..."
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-slate-900 text-white rounded-lg border border-slate-700 focus:border-purple-500 outline-none placeholder-slate-500"
                />
                {inlineEmojiSearch && (
                  <button
                    type="button"
                    onClick={() => setInlineEmojiSearch('')}
                    className="absolute right-2 text-[10px] text-slate-400 hover:text-white"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Inline Category Pills */}
              <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]">
                {EMOJI_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setInlineEmojiCategory(cat.id)}
                    className={`px-2 py-0.5 rounded-md font-semibold shrink-0 transition-colors ${
                      inlineEmojiCategory === cat.id
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat.icon} {cat.label.split(' ')[0]}
                  </button>
                ))}
              </div>

              {/* Grid of Emojis */}
              <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-slate-900/70 border border-slate-700/60 max-h-40 overflow-y-auto">
                {inlineEmojis.map((item, idx) => (
                  <button
                    key={`${item.emoji}-${idx}`}
                    type="button"
                    onClick={() => updateField('emoji', item.emoji)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                      item.category === 'kaomoji' ? 'text-xs font-mono w-auto px-2' : 'text-lg'
                    } ${
                      config.emoji === item.emoji
                        ? 'bg-amber-500/30 border-2 border-amber-400 scale-110 shadow-sm'
                        : 'hover:bg-slate-700/60 hover:scale-105'
                    }`}
                    title={item.name}
                  >
                    {item.emoji}
                  </button>
                ))}
              </div>

              {/* Custom Emoji Input */}
              <form onSubmit={handleCustomEmojiSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={customEmojiInput}
                  onChange={(e) => setCustomEmojiInput(e.target.value)}
                  placeholder="Paste or type any emoji / symbol..."
                  className="flex-1 px-3 py-1.5 text-xs bg-slate-900/80 text-white rounded-lg border border-slate-700 outline-none"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 cursor-pointer"
                >
                  Apply
                </button>
              </form>
            </div>
          ) : (
            /* Mode 2: Custom Image Upload */
            <div className="flex flex-col gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-slate-700">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Choose Image File</span>
                </button>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400 font-semibold">Crop:</span>
                  <button
                    type="button"
                    onClick={() => updateField('imageCrop', 'contain')}
                    className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                      config.imageCrop !== 'circle' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Natural
                  </button>
                  <button
                    type="button"
                    onClick={() => updateField('imageCrop', 'circle')}
                    className={`px-2 py-1 rounded text-[11px] font-bold cursor-pointer ${
                      config.imageCrop === 'circle' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Circular Avatar
                  </button>
                </div>
              </div>

              {config.customImageUrl && (
                <div className="flex items-center gap-3 text-xs text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Custom image active on canvas</span>
                </div>
              )}
            </div>
          )}

          {/* Subject Transformations (Scale, Offset X/Y, Rotation, Flip) */}
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-700/60">
            {/* Scale Slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[11px] font-bold uppercase text-slate-400">
                <span className="flex items-center gap-1">
                  <Maximize2 className="w-3 h-3 text-purple-400" /> Scale
                </span>
                <span>{(config.subjectScale || 1.0).toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.0}
                step={0.05}
                value={config.subjectScale || 1.0}
                onChange={(e) => updateField('subjectScale', Number(e.target.value))}
                className="h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Flip Horizontal */}
            <div className="flex flex-col justify-end">
              <button
                type="button"
                onClick={() => updateField('flipHorizontal', !config.flipHorizontal)}
                className={`flex items-center justify-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                  config.flipHorizontal
                    ? 'bg-purple-600/30 border-purple-400 text-purple-200'
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                <FlipHorizontal className="w-3.5 h-3.5" />
                <span>Flip Horizontal</span>
              </button>
            </div>

            {/* Position Offset X */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[11px] font-bold uppercase text-slate-400">
                <span className="flex items-center gap-1">
                  <Move className="w-3 h-3 text-cyan-400" /> Offset X
                </span>
                <span>{config.subjectOffsetX || 0}px</span>
              </div>
              <input
                type="range"
                min={-120}
                max={120}
                step={5}
                value={config.subjectOffsetX || 0}
                onChange={(e) => updateField('subjectOffsetX', Number(e.target.value))}
                className="h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Position Offset Y */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-[11px] font-bold uppercase text-slate-400">
                <span className="flex items-center gap-1">
                  <Move className="w-3 h-3 text-cyan-400" /> Offset Y
                </span>
                <span>{config.subjectOffsetY || 0}px</span>
              </div>
              <input
                type="range"
                min={-120}
                max={120}
                step={5}
                value={config.subjectOffsetY || 0}
                onChange={(e) => updateField('subjectOffsetY', Number(e.target.value))}
                className="h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>

            {/* Rotation Slider */}
            <div className="col-span-2 flex flex-col gap-1">
              <div className="flex justify-between text-[11px] font-bold uppercase text-slate-400">
                <span className="flex items-center gap-1">
                  <RotateCw className="w-3 h-3 text-amber-400" /> Rotation Angle
                </span>
                <span>{config.subjectRotation || 0}°</span>
              </div>
              <input
                type="range"
                min={-180}
                max={180}
                step={5}
                value={config.subjectRotation || 0}
                onChange={(e) => updateField('subjectRotation', Number(e.target.value))}
                className="h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MOTION VIBES & DYNAMICS */}
      {activeTab === 'motion' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1">
            {MOTION_VIBES.map((vibe) => {
              const isSelected = config.motionVibe === vibe.id;
              return (
                <button
                  key={vibe.id}
                  type="button"
                  onClick={() => updateField('motionVibe', vibe.id)}
                  className={`flex items-center gap-2 p-2 rounded-xl text-left border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-purple-600/30 border-purple-500 text-white shadow-md'
                      : 'bg-slate-900/60 border-slate-700/60 text-slate-300 hover:bg-slate-700/50'
                  }`}
                  title={vibe.desc}
                >
                  <span className="text-base shrink-0">{vibe.icon}</span>
                  <div className="flex flex-col overflow-hidden">
                    <span className="text-xs font-bold leading-tight truncate">
                      {vibe.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Motion Intensity Slider */}
          <div className="flex flex-col gap-1.5 pt-2 border-t border-slate-700/60">
            <div className="flex justify-between text-xs font-bold uppercase text-slate-300">
              <span>Motion Intensity</span>
              <span className="text-purple-400">{(config.motionIntensity || 1.0).toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min={0.4}
              max={2.0}
              step={0.1}
              value={config.motionIntensity || 1.0}
              onChange={(e) => updateField('motionIntensity', Number(e.target.value))}
              className="h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          {/* Speed Toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-700/60">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-emerald-400" />
              <span>Speed Factor</span>
            </label>

            <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-lg border border-slate-700/70">
              {SPEED_OPTIONS.map((speed) => {
                const isSelected = config.speed === speed;
                return (
                  <button
                    key={speed}
                    type="button"
                    onClick={() => updateField('speed', speed)}
                    className={`px-2.5 py-0.5 rounded-md text-xs font-bold font-mono transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {speed}x
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: THEMES & COLOR PALETTE */}
      {activeTab === 'style' && (
        <div className="flex flex-col gap-4">
          {/* Themes Grid */}
          <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto p-1">
            {BACKGROUND_THEMES.map((theme) => {
              const isSelected = config.backgroundTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => updateField('backgroundTheme', theme.id)}
                  className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border text-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-950/40 border-cyan-400 text-cyan-200 shadow-md ring-1 ring-cyan-400/50'
                      : 'bg-slate-900/60 border-slate-700/60 text-slate-400 hover:text-white'
                  }`}
                >
                  <div
                    className="w-full h-3 rounded-full overflow-hidden flex"
                    style={{
                      background: `linear-gradient(to right, ${theme.colors[0]}, ${theme.colors[1]})`,
                    }}
                  />
                  <span className="text-[11px] font-bold truncate w-full">
                    {theme.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Custom Color Pickers */}
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-700/60">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-400">Primary Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.palette.primary}
                  onChange={(e) => updatePalette('primary', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300">{config.palette.primary}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-400">Secondary Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.palette.secondary}
                  onChange={(e) => updatePalette('secondary', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300">{config.palette.secondary}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-400">Accent Color</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.palette.accent}
                  onChange={(e) => updatePalette('accent', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300">{config.palette.accent}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-400">Background Dark</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={config.palette.bgDark}
                  onChange={(e) => updatePalette('bgDark', e.target.value)}
                  className="w-8 h-8 rounded border border-slate-700 bg-transparent cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300">{config.palette.bgDark}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: MEME STICKERS & PROCEDURAL FX */}
      {activeTab === 'fx' && (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2">
            {[
              { key: 'laserEyes' as const, label: 'Laser Eyes', icon: Eye, color: 'text-red-400' },
              { key: 'thugLifeGlasses' as const, label: 'Thug Life Glasses', icon: Glasses, color: 'text-white' },
              { key: 'moneyRain' as const, label: 'Money Rain ($$$)', icon: DollarSign, color: 'text-emerald-400' },
              { key: 'partyConfetti' as const, label: 'Party Confetti', icon: PartyPopper, color: 'text-pink-400' },
              { key: 'heartEyes' as const, label: 'Heart Eyes', icon: Heart, color: 'text-pink-400' },
              { key: 'sweatDrop' as const, label: 'Sweat Drop', icon: Zap, color: 'text-cyan-400' },
              { key: 'sparkles' as const, label: 'Sparkles', icon: Zap, color: 'text-yellow-400' },
              { key: 'screenShake' as const, label: 'Camera Shake', icon: Activity, color: 'text-amber-400' },
              { key: 'soundWaves' as const, label: 'Sound Waves', icon: Activity, color: 'text-cyan-400' },
              { key: 'vignette' as const, label: 'Vignette Border', icon: Activity, color: 'text-slate-400' },
            ].map(({ key, label, icon: Icon, color }) => {
              const active = config.effects[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => updateEffect(key)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-purple-600/30 border-purple-400 text-white shadow-sm'
                      : 'bg-slate-900/60 border-slate-700/70 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${color}`} />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Laser Eye Beam Color */}
          {config.effects.laserEyes && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-700 text-xs">
              <span className="font-bold text-slate-300">Laser Eye Beam Color:</span>
              <div className="flex items-center gap-1.5">
                {['#ef4444', '#06b6d4', '#22c55e', '#eab308', '#a855f7'].map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => updateField('laserEyeColor', col)}
                    className={`w-6 h-6 rounded-full border-2 transition-transform ${
                      (config.laserEyeColor || '#ef4444') === col ? 'scale-125 border-white' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: col }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
