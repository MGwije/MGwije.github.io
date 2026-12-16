import {
  MemeConfig,
  Mood,
  MotionVibe,
  BackgroundTheme,
  MemeEffects,
  SkeletonConfig,
  SkeletonAction,
  SkeletonStyle,
  SkeletonHead,
  CharacterArchetype,
} from '../types/meme';
import { DEFAULT_PRESETS } from './memePresets';
import { DEFAULT_SKELETON_CONFIG, DEFAULT_APPEARANCE } from './characterRenderer';

interface MoodAnalysisRule {
  mood: Mood;
  keywords: string[];
  emojiCandidates: string[];
  motionVibe: MotionVibe;
  backgroundTheme: BackgroundTheme;
  effects: Partial<MemeEffects>;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    bgDark: string;
  };
}

const MOOD_RULES: MoodAnalysisRule[] = [
  {
    mood: 'panic',
    keywords: [
      'panic', 'monday', 'alarm', 'deadline', 'late', 'scared', 'scream', 'fear',
      'error', 'fail', 'died', 'cat realizing', 'oh no', 'worry', 'worries', 'reply all',
      'break', 'broken', 'emergency', 'run'
    ],
    emojiCandidates: ['🙀', '😱', '🏃💨', '😰', '🫣', '😬'],
    motionVibe: 'dramatic_zoom',
    backgroundTheme: 'anime_speed',
    effects: { sweatDrop: true, screenShake: true, vignette: true },
    palette: { primary: '#38bdf8', secondary: '#0284c7', accent: '#f43f5e', bgDark: '#0b132b' },
  },
  {
    mood: 'hype',
    keywords: [
      'compile', 'first try', 'success', 'win', 'winning', 'god', 'hype', 'victory',
      'legend', 'let’s go', 'lets go', 'perfect', 'solved', 'king', 'based', 'epic',
      'works', 'speed', 'clutch'
    ],
    emojiCandidates: ['🕶️', '🚀', '😎', '⚡', '🏆', '🔥'],
    motionVibe: 'vibing_bounce',
    backgroundTheme: 'retro_grid',
    effects: { laserEyes: true, sparkles: true },
    palette: { primary: '#ec4899', secondary: '#8b5cf6', accent: '#06b6d4', bgDark: '#0f172a' },
  },
  {
    mood: 'confusion',
    keywords: [
      'meeting', 'pretend', 'understand', 'math', 'what', 'huh', 'why', 'where',
      'syntax', 'question', 'complex', 'explain', 'client', 'terms and conditions',
      'vim', 'exit vim', 'lost', 'how'
    ],
    emojiCandidates: ['🫠', '🧐', '🤨', '😵‍💫', '🤔', '🤡'],
    motionVibe: 'glitch_panic',
    backgroundTheme: 'glitch_void',
    effects: { sweatDrop: true, screenShake: true, colorGlitch: true },
    palette: { primary: '#a855f7', secondary: '#6366f1', accent: '#eab308', bgDark: '#0a0a14' },
  },
  {
    mood: 'chaos',
    keywords: [
      'fire', 'burn', 'fine', 'this is fine', 'chaos', 'servers', 'prod', 'production',
      'crash', 'explosion', 'explode', 'destroy', 'melt', 'untested', 'force push',
      'wild', 'scream'
    ],
    emojiCandidates: ['🔥', '🐶', '💀', '💥', '💣', '🤯'],
    motionVibe: 'pure_chaos',
    backgroundTheme: 'fire_inferno',
    effects: { screenShake: true, vignette: true, soundWaves: true },
    palette: { primary: '#f97316', secondary: '#ef4444', accent: '#fbbf24', bgDark: '#1c0b05' },
  },
  {
    mood: 'laser_focus',
    keywords: [
      'hotfix', 'live', 'main branch', 'pushing', 'direct', 'speedrun', 'competitive',
      'focus', 'locked in', 'clutch', 'senior', 'ninja', 'hacker', '3 am', '3am',
      'coffee'
    ],
    emojiCandidates: ['💀', '⚡', '☕', '🎯', '🧙‍♂️', '🤖'],
    motionVibe: 'laser_focus',
    backgroundTheme: 'hyperspace',
    effects: { laserEyes: true, screenShake: true, vignette: true },
    palette: { primary: '#ef4444', secondary: '#dc2626', accent: '#38bdf8', bgDark: '#05070f' },
  },
  {
    mood: 'smug',
    keywords: [
      'delete', 'deleting', '500 lines', 'refactor', 'smart', 'iq', 'brain', 'galaxy brain',
      'told you', 'clean', 'senior engineer', 'expert', 'smooth', 'easy', 'pro'
    ],
    emojiCandidates: ['😏', '🧠', '💅', '🥂', '👑', '🤌'],
    motionVibe: 'dramatic_zoom',
    backgroundTheme: 'comic_burst',
    effects: { sparkles: true, vignette: false },
    palette: { primary: '#eab308', secondary: '#f59e0b', accent: '#10b981', bgDark: '#17120e' },
  },
  {
    mood: 'celebration',
    keywords: [
      'friday', '4:59', '5pm', 'weekend', 'party', 'clocking out', 'payday', 'money',
      'rich', 'peace out', 'holiday', 'beer', 'pizza', 'tabs', 'finished', 'done'
    ],
    emojiCandidates: ['🕺', '🍕', '💸', '🎉', '💃', '🍻'],
    motionVibe: 'vibing_bounce',
    backgroundTheme: 'rainbow_pulse',
    effects: { sparkles: true, soundWaves: true },
    palette: { primary: '#10b981', secondary: '#06b6d4', accent: '#f43f5e', bgDark: '#04211a' },
  },
  {
    mood: 'tired',
    keywords: [
      'tired', 'sleep', 'sleepy', 'exhausted', 'brain cell', 'brain cells', 'battery',
      '1%', 'zombie', 'crying', 'drowning', 'alarm rings', 'wake up', 'dying',
      'busy', 'no worries'
    ],
    emojiCandidates: ['🥱', '🧠', '🫠', '🛌', '🪫', '🦥'],
    motionVibe: 'orbit_spin',
    backgroundTheme: 'floating_emojis',
    effects: { sweatDrop: true, vignette: true },
    palette: { primary: '#f472b6', secondary: '#c084fc', accent: '#38bdf8', bgDark: '#1a0e24' },
  },
  {
    mood: 'wholesome',
    keywords: [
      'puppy', 'kitten', 'cute', 'dog', 'cat', 'love', 'wholesome', 'friend', 'warm',
      'happy', 'blessed', 'hug', 'smile', 'delivered'
    ],
    emojiCandidates: ['🐶', '🐱', '✨', '💖', '🥰', '🌸'],
    motionVibe: 'wholesome_sparkle',
    backgroundTheme: 'neon_stars',
    effects: { sparkles: true },
    palette: { primary: '#f472b6', secondary: '#fb7185', accent: '#fde047', bgDark: '#1e0b24' },
  },
];

// Helper to split a user prompt into classic Top & Bottom meme text
export function splitPromptToCaptions(prompt: string): { topCaption: string; bottomCaption: string } {
  const clean = prompt.trim().replace(/^["']|["']$/g, '');
  if (!clean) {
    return { topCaption: 'WHEN YOU DO SOMETHING', bottomCaption: 'AND IT ACTUALLY WORKS' };
  }

  // Check specific meme structures
  const lower = clean.toLowerCase();

  // Pattern: "me [action] [context]"
  if (lower.startsWith('me ')) {
    const afterMe = clean.slice(3).trim();
    if (lower.includes(' in the ') || lower.includes(' at ') || lower.includes(' when ')) {
      const match = afterMe.match(/^(.*?)\s+(in the|at|when)\s+(.*)$/i);
      if (match) {
        return {
          topCaption: `ME ${match[2].toUpperCase()} ${match[3].toUpperCase()}`,
          bottomCaption: match[1].toUpperCase(),
        };
      }
    }
    const words = afterMe.split(' ');
    if (words.length <= 4) {
      return { topCaption: 'ME RIGHT NOW', bottomCaption: afterMe.toUpperCase() };
    }
    const mid = Math.ceil(words.length / 2);
    return {
      topCaption: `ME ${words.slice(0, mid).join(' ').toUpperCase()}`,
      bottomCaption: words.slice(mid).join(' ').toUpperCase(),
    };
  }

  // Pattern: "when [subject] [action]"
  if (lower.startsWith('when ')) {
    const afterWhen = clean.slice(5).trim();
    const words = afterWhen.split(' ');
    if (words.length <= 3) {
      return { topCaption: 'WHEN', bottomCaption: afterWhen.toUpperCase() };
    }
    const mid = Math.ceil(words.length / 2);
    return {
      topCaption: `WHEN ${words.slice(0, mid).join(' ').toUpperCase()}`,
      bottomCaption: words.slice(mid).join(' ').toUpperCase(),
    };
  }

  // Pattern: "[subject] realizing [situation]"
  if (lower.includes(' realizing ')) {
    const parts = clean.split(/realizing/i);
    return {
      topCaption: `${parts[0].trim().toUpperCase()} REALIZING`,
      bottomCaption: parts[1].trim().toUpperCase(),
    };
  }

  // Pattern: "[action] but [twist]"
  if (lower.includes(' but ')) {
    const parts = clean.split(/\s+but\s+/i);
    return {
      topCaption: parts[0].trim().toUpperCase(),
      bottomCaption: `BUT ${parts[1].trim().toUpperCase()}`,
    };
  }

  // Pattern: "[condition] after [trigger]"
  if (lower.includes(' after ')) {
    const parts = clean.split(/\s+after\s+/i);
    return {
      topCaption: parts[0].trim().toUpperCase(),
      bottomCaption: `AFTER ${parts[1].trim().toUpperCase()}`,
    };
  }

  // General word split
  const words = clean.split(/\s+/);
  if (words.length <= 3) {
    return { topCaption: words.join(' ').toUpperCase(), bottomCaption: '' };
  }
  const mid = Math.ceil(words.length / 2);
  return {
    topCaption: words.slice(0, mid).join(' ').toUpperCase(),
    bottomCaption: words.slice(mid).join(' ').toUpperCase(),
  };
}

// Subject-to-Emoji specific override mapper
function detectSpecificSubjectEmoji(prompt: string): string | null {
  const lower = prompt.toLowerCase();
  if (lower.includes('cat') || lower.includes('kitten')) return '🙀';
  if (lower.includes('dog') || lower.includes('puppy')) return '🐶';
  if (lower.includes('coffee') || lower.includes('espresso')) return '☕';
  if (lower.includes('pizza')) return '🍕';
  if (lower.includes('code') || lower.includes('compile') || lower.includes('syntax')) return '💻';
  if (lower.includes('money') || lower.includes('bank') || lower.includes('budget') || lower.includes('rich')) return '💸';
  if (lower.includes('meeting') || lower.includes('zoom')) return '🫠';
  if (lower.includes('boss') || lower.includes('manager')) return '👔';
  if (lower.includes('vim')) return '⌨️';
  if (lower.includes('fire') || lower.includes('burn')) return '🔥';
  if (lower.includes('brain')) return '🧠';
  if (lower.includes('beer') || lower.includes('drink')) return '🍻';
  if (lower.includes('alarm') || lower.includes('clock')) return '⏰';
  if (lower.includes('tabs') || lower.includes('chrome')) return '📑';
  if (lower.includes('robot') || lower.includes('ai')) return '🤖';
  if (lower.includes('skull') || lower.includes('dead') || lower.includes('died')) return '💀';
  return null;
}

/**
 * Text-to-Meme Interpreter
 * Analyzes the user prompt and synthesizes a complete animated meme configuration.
 * Modular design: Can easily be swapped or augmented with an AI API (e.g. OpenAI/Gemini/Claude).
 */
export class MemeGeneratorService {
  /**
   * Generates a complete MemeConfig from a text prompt.
   */
  public static generateFromPrompt(prompt: string): MemeConfig {
    const trimmed = prompt.trim();

    // Check if the prompt matches any predefined preset closely
    const matchedPreset = DEFAULT_PRESETS.find(
      (p) =>
        p.samplePrompt.toLowerCase() === trimmed.toLowerCase() ||
        p.name.toLowerCase() === trimmed.toLowerCase()
    );

    if (matchedPreset) {
      return {
        ...matchedPreset.config,
        id: `meme-${Date.now()}`,
        prompt: trimmed,
      };
    }

    const lower = trimmed.toLowerCase();

    // Score rules based on keywords
    let bestRule = MOOD_RULES[0];
    let highestScore = -1;

    for (const rule of MOOD_RULES) {
      let score = 0;
      for (const kw of rule.keywords) {
        if (lower.includes(kw)) {
          // Weight longer keyword matches higher
          score += kw.split(' ').length * 2;
        }
      }
      if (score > highestScore) {
        highestScore = score;
        bestRule = rule;
      }
    }

    // If no keywords matched, pick based on sentiment or default to 'panic'/'hype'
    if (highestScore <= 0) {
      if (lower.includes('?') || lower.includes('how') || lower.includes('why')) {
        bestRule = MOOD_RULES.find((r) => r.mood === 'confusion')!;
      } else if (lower.includes('!') || lower.includes('yes') || lower.includes('finally')) {
        bestRule = MOOD_RULES.find((r) => r.mood === 'hype')!;
      } else {
        bestRule = MOOD_RULES.find((r) => r.mood === 'panic')!;
      }
    }

    const { topCaption, bottomCaption } = splitPromptToCaptions(trimmed);
    const subjectEmoji = detectSpecificSubjectEmoji(trimmed);
    const chosenEmoji =
      subjectEmoji ||
      bestRule.emojiCandidates[Math.floor(Math.random() * bestRule.emojiCandidates.length)];

    const isDog =
      lower.includes('dog') ||
      lower.includes('puppy') ||
      lower.includes('doggo') ||
      lower.includes('shiba') ||
      lower.includes('husky') ||
      lower.includes('bark') ||
      lower.includes('zoomies');

    const isCat =
      lower.includes('cat') ||
      lower.includes('kitten') ||
      lower.includes('kitty') ||
      lower.includes('meow') ||
      lower.includes('purr') ||
      lower.includes('feline');

    const isChild =
      lower.includes('child') ||
      lower.includes('kid') ||
      lower.includes('baby') ||
      lower.includes('toddler') ||
      lower.includes('daughter') ||
      lower.includes('son') ||
      lower.includes('children');

    const isWoman =
      lower.includes('woman') ||
      lower.includes('girl') ||
      lower.includes('lady') ||
      lower.includes('mom') ||
      lower.includes('mother') ||
      lower.includes('sister') ||
      lower.includes('wife');

    const isMan =
      lower.includes('man') ||
      lower.includes('guy') ||
      lower.includes('dude') ||
      lower.includes('bro') ||
      lower.includes('boss') ||
      lower.includes('husband') ||
      lower.includes('father') ||
      lower.includes('worker');

    const isSkeleton =
      lower.includes('skeleton') ||
      lower.includes('bones') ||
      lower.includes('spooky') ||
      lower.includes('stickman') ||
      lower.includes('stick figure');

    const isCharacterPrompt =
      isDog ||
      isCat ||
      isChild ||
      isWoman ||
      isMan ||
      isSkeleton ||
      lower.includes('floss') ||
      lower.includes('air guitar') ||
      lower.includes('panic run') ||
      lower.includes('moonwalk') ||
      lower.includes('kung fu');

    let skeletonConfig: SkeletonConfig | undefined = undefined;
    let subjectType: 'emoji' | 'image' | 'skeleton' = 'emoji';

    if (isCharacterPrompt) {
      subjectType = 'skeleton';
      let archetype: CharacterArchetype = 'skeleton';
      if (isDog) archetype = 'dog';
      else if (isCat) archetype = 'cat';
      else if (isChild) archetype = 'child';
      else if (isWoman) archetype = 'woman';
      else if (isMan) archetype = 'man';
      else if (isSkeleton) archetype = 'skeleton';
      else archetype = 'man';

      let action: SkeletonAction = 'spooky_dance';

      if (archetype === 'dog' || archetype === 'cat') {
        if (lower.includes('run') || lower.includes('zoomies') || lower.includes('panic')) action = 'quadruped_run';
        else if (lower.includes('pounce')) action = 'pounce';
        else if (lower.includes('beg') || lower.includes('treat')) action = 'begging';
        else if (lower.includes('disco') || lower.includes('dance')) action = 'disco';
        else action = 'tail_wag';
      } else {
        if (lower.includes('floss')) action = 'floss';
        else if (lower.includes('panic') || lower.includes('run')) action = 'panic_run';
        else if (lower.includes('guitar') || lower.includes('rock')) action = 'air_guitar';
        else if (lower.includes('rage') || lower.includes('tantrum')) action = 'rage_flail';
        else if (lower.includes('disco')) action = 'disco';
        else if (lower.includes('moonwalk')) action = 'moonwalk';
        else if (lower.includes('kung fu') || lower.includes('karate') || lower.includes('martial')) action = 'kung_fu';
        else action = 'spooky_dance';
      }

      const isStick = lower.includes('stick');
      const isNeon = lower.includes('neon') || lower.includes('glow');
      const isCyber = lower.includes('cyber') || lower.includes('robot');

      const style: SkeletonStyle = isCyber ? 'cyber' : isNeon ? 'neon_glow' : isStick ? 'stickman' : 'bones';
      const headType: SkeletonHead =
        archetype === 'skeleton'
          ? isStick
            ? 'stick'
            : 'skull'
          : 'character_face';

      const app = { ...DEFAULT_APPEARANCE };
      if (archetype === 'man') {
        if (lower.includes('suit') || lower.includes('boss') || lower.includes('office')) {
          app.outfit = 'suit';
          app.shirtColor = '#1e293b';
        }
      } else if (archetype === 'woman') {
        app.shirtColor = '#ec4899';
        app.hairStyle = 'ponytail';
        if (lower.includes('dress')) app.outfit = 'dress';
      } else if (archetype === 'child') {
        app.shirtColor = '#eab308';
        app.pantsColor = '#3b82f6';
      } else if (archetype === 'dog') {
        app.furColor = lower.includes('husky') ? '#64748b' : lower.includes('shiba') ? '#ea580c' : '#d97706';
      } else if (archetype === 'cat') {
        app.furColor = lower.includes('black') ? '#0f172a' : '#ea580c';
      }

      skeletonConfig = {
        ...DEFAULT_SKELETON_CONFIG,
        archetype,
        action,
        style,
        headType,
        appearance: app,
        boneColor: isNeon ? '#00ffff' : isCyber ? '#10b981' : '#ffffff',
        glowingEyes: archetype === 'skeleton' && !isStick,
        eyeColor: isNeon ? '#f43f5e' : '#ef4444',
      };
    }

    return {
      id: `meme-${Date.now()}`,
      prompt: trimmed,
      topCaption,
      bottomCaption,
      subjectType,
      emoji: chosenEmoji,
      skeletonConfig,
      customImageUrl: null,
      imageCrop: 'contain',
      subjectScale: 1.0,
      subjectOffsetX: 0,
      subjectOffsetY: 0,
      subjectRotation: 0,
      flipHorizontal: false,
      motionIntensity: 1.0,
      laserEyeColor: '#ef4444',
      mood: bestRule.mood,
      motionVibe: bestRule.motionVibe,
      backgroundTheme: bestRule.backgroundTheme,
      effects: {
        laserEyes: bestRule.effects.laserEyes ?? false,
        sweatDrop: bestRule.effects.sweatDrop ?? false,
        sparkles: bestRule.effects.sparkles ?? false,
        screenShake: bestRule.effects.screenShake ?? false,
        soundWaves: bestRule.effects.soundWaves ?? false,
        vignette: bestRule.effects.vignette ?? false,
        colorGlitch: bestRule.effects.colorGlitch ?? false,
        moneyRain: bestRule.mood === 'celebration',
        thugLifeGlasses: bestRule.mood === 'hype' || bestRule.mood === 'smug',
        partyConfetti: bestRule.mood === 'celebration',
        heartEyes: bestRule.mood === 'wholesome',
      },
      speed: 1,
      palette: bestRule.palette,
      fontFamily: 'Anton, Impact, sans-serif',
      textColor: '#FFFFFF',
      strokeColor: '#000000',
      strokeWidth: 8,
      fontSize: 1.0,
    };
  }

  /**
   * Generates creative prompt variations & punchline suggestions
   * to help users refine the exact prompt on their mind.
   */
  public static getPromptVariations(prompt: string): string[] {
    const trimmed = prompt.trim();
    if (!trimmed) return [];

    const lower = trimmed.toLowerCase();
    const suggestions: string[] = [];

    // Variation 1: Classic "When..." formulation
    if (!lower.startsWith('when ')) {
      suggestions.push(`When ${trimmed.replace(/^(me|my)\s+/i, '')}`);
    } else {
      suggestions.push(`Me ${trimmed.replace(/^when\s+/i, '')}`);
    }

    // Variation 2: Expectation vs Reality / Dramatic twist
    if (lower.includes('trying') || lower.includes('attempting')) {
      suggestions.push(`${trimmed} but everything goes wrong`);
    } else {
      suggestions.push(`${trimmed} at 3:00 AM on a Sunday`);
    }

    // Variation 3: Extreme scenario
    suggestions.push(`${trimmed} with 0 hours of sleep`);

    return suggestions.slice(0, 3);
  }

  /**
   * Optional placeholder for future AI API integration (e.g., Google Gemini / OpenAI).
   * Maintains the same contract so the UI never breaks.
   */
  public static async generateWithAI(
    prompt: string,
    apiKey?: string
  ): Promise<MemeConfig> {
    // If no key or offline, fallback to local semantic generator
    if (!apiKey) {
      return this.generateFromPrompt(prompt);
    }
    // Future expansion point for LLM structured output
    return this.generateFromPrompt(prompt);
  }
}
