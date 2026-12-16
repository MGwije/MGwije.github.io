import {
  SkeletonConfig,
  SkeletonAction,
  SkeletonStyle,
  CharacterArchetype,
  CharacterAppearance,
} from '../types/meme';
import { getLoadedImage } from './canvasRenderer';

export const DEFAULT_APPEARANCE: CharacterAppearance = {
  skinTone: '#fcd34d',
  hairColor: '#1e293b',
  hairStyle: 'short',
  shirtColor: '#3b82f6',
  pantsColor: '#1e293b',
  shoeColor: '#0f172a',
  outfit: 'casual',
  furColor: '#d97706',
  secondaryFurColor: '#fef3c7',
  collarColor: '#ef4444',
};

export const DEFAULT_SKELETON_CONFIG: SkeletonConfig = {
  archetype: 'skeleton',
  action: 'spooky_dance',
  style: 'bones',
  boneColor: '#ffffff',
  boneThickness: 6,
  headType: 'skull',
  glowingEyes: true,
  eyeColor: '#ef4444',
  appearance: DEFAULT_APPEARANCE,
};

export const DEFAULT_CHARACTER_CONFIG = DEFAULT_SKELETON_CONFIG;

export interface Joint2D {
  x: number;
  y: number;
}

/**
 * Forward kinematics joint position calculator
 */
export function getEndJoint(origin: Joint2D, angleRad: number, length: number): Joint2D {
  return {
    x: origin.x + Math.cos(angleRad) * length,
    y: origin.y + Math.sin(angleRad) * length,
  };
}

/**
 * Draw a clean bone segment with rounded cartilage knobs or slick stick
 */
export function drawBoneSegment(
  ctx: CanvasRenderingContext2D,
  p1: Joint2D,
  p2: Joint2D,
  thickness: number,
  style: SkeletonStyle,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = thickness;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (style === 'neon_glow' || style === 'cyber') {
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
  }

  // Draw core bone line
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();

  // For bone style: draw rounded joint knobs
  if (style === 'bones') {
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, thickness * 0.75, 0, Math.PI * 2);
    ctx.arc(p2.x, p2.y, thickness * 0.75, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

/**
 * Draw Skeleton Skull Head
 */
export function drawSkullHead(
  ctx: CanvasRenderingContext2D,
  center: Joint2D,
  headAngle: number,
  size: number,
  color: string,
  glowingEyes: boolean,
  eyeColor: string,
  t: number
) {
  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.rotate(headAngle);

  // Skull cranium
  ctx.fillStyle = color;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.arc(0, -size * 0.1, size * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Jaw / Teeth area
  const jawW = size * 0.55;
  const jawH = size * 0.35;
  ctx.beginPath();
  ctx.roundRect(-jawW / 2, size * 0.15, jawW, jawH, 4);
  ctx.fill();
  ctx.stroke();

  // Teeth vertical lines
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  const numTeeth = 4;
  const tStep = jawW / (numTeeth + 1);
  for (let i = 1; i <= numTeeth; i++) {
    const tx = -jawW / 2 + i * tStep;
    ctx.beginPath();
    ctx.moveTo(tx, size * 0.15);
    ctx.lineTo(tx, size * 0.15 + jawH);
    ctx.stroke();
  }

  // Eye Sockets
  const eyeRadius = size * 0.13;
  const eyeDistX = size * 0.22;
  const eyeY = -size * 0.05;

  ctx.fillStyle = '#0f172a';
  [-eyeDistX, eyeDistX].forEach((ex) => {
    ctx.beginPath();
    ctx.arc(ex, eyeY, eyeRadius, 0, Math.PI * 2);
    ctx.fill();
  });

  // Glowing Eye Pupils
  if (glowingEyes) {
    const pulse = 1.0 + Math.sin(t * Math.PI * 8) * 0.25;
    [-eyeDistX, eyeDistX].forEach((ex) => {
      const grad = ctx.createRadialGradient(ex, eyeY, 1, ex, eyeY, eyeRadius * 1.8 * pulse);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.3, eyeColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ex, eyeY, eyeRadius * 1.8 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Sharp white pupil core
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex, eyeY, eyeRadius * 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Triangular nasal cavity
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.moveTo(0, size * 0.05);
  ctx.lineTo(-size * 0.08, size * 0.18);
  ctx.lineTo(size * 0.08, size * 0.18);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

/**
 * Draw Stickman Cartoon Head
 */
export function drawStickmanHead(
  ctx: CanvasRenderingContext2D,
  center: Joint2D,
  headAngle: number,
  size: number,
  color: string,
  style: SkeletonStyle,
  t: number
) {
  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.rotate(headAngle);

  ctx.strokeStyle = color;
  ctx.fillStyle = '#0f172a';
  ctx.lineWidth = Math.max(3, size * 0.08);

  if (style === 'neon_glow' || style === 'cyber') {
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
  }

  // Head circle
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.45, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Smiley mouth
  ctx.beginPath();
  const mouthPulse = Math.sin(t * Math.PI * 4);
  if (mouthPulse > 0.4) {
    ctx.arc(0, size * 0.08, size * 0.2, 0, Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  } else {
    ctx.arc(0, size * 0.05, size * 0.22, 0.2, Math.PI - 0.2);
    ctx.stroke();
  }

  // Dot eyes
  ctx.fillStyle = color;
  const eyeX = size * 0.16;
  const eyeY = -size * 0.1;
  [-eyeX, eyeX].forEach((ex) => {
    ctx.beginPath();
    ctx.arc(ex, eyeY, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

/**
 * Draw Ribcage on the Spine
 */
function drawRibcage(
  ctx: CanvasRenderingContext2D,
  pPelvis: Joint2D,
  pChest: Joint2D,
  color: string,
  thickness: number
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, thickness * 0.6);
  ctx.lineCap = 'round';

  const numRibs = 3;
  for (let i = 1; i <= numRibs; i++) {
    const factor = i / (numRibs + 1);
    const rx = pPelvis.x + (pChest.x - pPelvis.x) * factor;
    const ry = pPelvis.y + (pChest.y - pPelvis.y) * factor;
    const ribWidth = 18 + i * 4;

    // Left rib
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.quadraticCurveTo(rx - ribWidth, ry - 3, rx - ribWidth * 0.85, ry + 8);
    ctx.stroke();

    // Right rib
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.quadraticCurveTo(rx + ribWidth, ry - 3, rx + ribWidth * 0.85, ry + 8);
    ctx.stroke();
  }
  ctx.restore();
}

export interface KinematicAngles {
  hipBobY: number;
  hipSwayX: number;
  spineTilt: number;
  headTilt: number;
  armL_upper: number;
  armL_fore: number;
  armR_upper: number;
  armR_fore: number;
  legL_thigh: number;
  legL_shin: number;
  legR_thigh: number;
  legR_shin: number;
}

/**
 * Calculate Joint Angles for each procedural choreography (biped & dance)
 */
export function getChoreographyAngles(action: SkeletonAction, t: number): KinematicAngles {
  const tau = Math.PI * 2;

  switch (action) {
    case 'spooky_dance':
    case 'tail_wag': {
      const hipBobY = Math.abs(Math.sin(t * tau * 2)) * 14;
      const hipSwayX = Math.sin(t * tau) * 22;
      const spineTilt = Math.sin(t * tau) * 0.24;
      const headTilt = -spineTilt * 1.3 + Math.sin(t * tau * 2) * 0.15;
      const armL_upper = Math.PI * 0.6 + Math.sin(t * tau) * 0.7;
      const armL_fore = armL_upper - Math.PI * 0.6 + Math.sin(t * tau * 2) * 0.4;
      const armR_upper = Math.PI * 0.4 - Math.sin(t * tau) * 0.7;
      const armR_fore = armR_upper + Math.PI * 0.6 - Math.sin(t * tau * 2) * 0.4;
      const legL_thigh = Math.PI * 0.5 + Math.sin(t * tau) * 0.35;
      const legL_shin = legL_thigh - 0.2 + Math.max(0, -Math.sin(t * tau) * 0.5);
      const legR_thigh = Math.PI * 0.5 - Math.sin(t * tau) * 0.35;
      const legR_shin = legR_thigh - 0.2 + Math.max(0, Math.sin(t * tau) * 0.5);

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    case 'floss':
    case 'begging': {
      const hipBobY = Math.abs(Math.sin(t * tau * 2)) * 8;
      const hipSwayX = Math.sin(t * tau * 2) * 28;
      const spineTilt = -Math.sin(t * tau * 2) * 0.15;
      const headTilt = Math.sin(t * tau * 2) * 0.2;
      const flossPhase = Math.sin(t * tau * 2);
      const armL_upper = Math.PI * 0.5 + flossPhase * 1.1;
      const armL_fore = armL_upper + 0.3;
      const armR_upper = Math.PI * 0.5 + flossPhase * 1.1;
      const armR_fore = armR_upper - 0.3;
      const legL_thigh = Math.PI * 0.5 + Math.sin(t * tau * 2) * 0.2;
      const legL_shin = legL_thigh - 0.1;
      const legR_thigh = Math.PI * 0.5 - Math.sin(t * tau * 2) * 0.2;
      const legR_shin = legR_thigh - 0.1;

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    case 'panic_run':
    case 'quadruped_run': {
      const runCycle = (t * 2) % 1.0;
      const runPhi = runCycle * tau;
      const hipBobY = Math.abs(Math.sin(runPhi)) * 20;
      const hipSwayX = 0;
      const spineTilt = 0.35;
      const headTilt = -0.25 + Math.sin(runPhi * 2) * 0.1;
      const armL_upper = Math.PI * 0.5 + Math.sin(runPhi) * 1.3;
      const armL_fore = armL_upper + 1.2;
      const armR_upper = Math.PI * 0.5 - Math.sin(runPhi) * 1.3;
      const armR_fore = armR_upper + 1.2;
      const legL_thigh = Math.PI * 0.5 - Math.sin(runPhi) * 1.2;
      const legL_shin = legL_thigh + (Math.sin(runPhi) > 0 ? 1.5 : 0.3);
      const legR_thigh = Math.PI * 0.5 + Math.sin(runPhi) * 1.2;
      const legR_shin = legR_thigh + (Math.sin(runPhi) < 0 ? 1.5 : 0.3);

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    case 'air_guitar': {
      const headbang = Math.sin(t * tau * 4) * 0.45;
      const hipBobY = Math.abs(Math.sin(t * tau * 2)) * 10;
      const hipSwayX = Math.sin(t * tau) * 10;
      const spineTilt = 0.2 + headbang * 0.6;
      const headTilt = headbang * 0.9;
      const armL_upper = -Math.PI * 0.2 + Math.sin(t * tau * 8) * 0.6;
      const armL_fore = armL_upper + 1.8;
      const armR_upper = Math.PI * 0.25;
      const armR_fore = armR_upper + 1.3;
      const legL_thigh = Math.PI * 0.6;
      const legL_shin = legL_thigh - 0.5;
      const legR_thigh = Math.PI * 0.4 + Math.sin(t * tau * 2) * 0.2;
      const legR_shin = legR_thigh + 0.3;

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    case 'rage_flail': {
      const wild = Math.sin(t * tau * 4);
      const wild2 = Math.cos(t * tau * 4);
      const hipBobY = Math.abs(wild) * 18;
      const hipSwayX = wild2 * 14;
      const spineTilt = wild * 0.3;
      const headTilt = -wild * 0.5;
      const armL_upper = -Math.PI * 0.5 + wild * 1.4;
      const armL_fore = armL_upper + wild2 * 1.5;
      const armR_upper = -Math.PI * 0.5 - wild * 1.4;
      const armR_fore = armR_upper - wild2 * 1.5;
      const legL_thigh = Math.PI * 0.5 + wild * 0.6;
      const legL_shin = legL_thigh + Math.abs(wild2) * 0.9;
      const legR_thigh = Math.PI * 0.5 - wild * 0.6;
      const legR_shin = legR_thigh + Math.abs(wild) * 0.9;

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    case 'disco': {
      const discoCycle = Math.sin(t * tau * 2);
      const hipBobY = Math.abs(discoCycle) * 10;
      const hipSwayX = discoCycle * 20;
      const spineTilt = -discoCycle * 0.2;
      const headTilt = discoCycle * 0.3;
      const armR_upper = discoCycle > 0 ? -Math.PI * 0.75 : Math.PI * 0.5;
      const armR_fore = armR_upper + 0.1;
      const armL_upper = discoCycle > 0 ? Math.PI * 0.5 : -Math.PI * 0.75;
      const armL_fore = armL_upper - 0.1;
      const legL_thigh = Math.PI * 0.5 + discoCycle * 0.25;
      const legL_shin = legL_thigh - 0.1;
      const legR_thigh = Math.PI * 0.5 - discoCycle * 0.25;
      const legR_shin = legR_thigh - 0.1;

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    case 'moonwalk': {
      const hipBobY = Math.sin(t * tau * 2) * 6;
      const hipSwayX = 0;
      const spineTilt = -0.15;
      const headTilt = 0.2;
      const armL_upper = Math.PI * 0.5 - Math.sin(t * tau) * 0.4;
      const armL_fore = armL_upper + 0.8;
      const armR_upper = Math.PI * 0.5 + Math.sin(t * tau) * 0.4;
      const armR_fore = armR_upper + 0.8;
      const slidePhase = (t * 2) % 1.0;
      const legL_thigh = Math.PI * 0.5 + Math.sin(slidePhase * tau) * 0.3;
      const legL_shin = legL_thigh + (slidePhase < 0.5 ? 0.7 : 0.0);
      const legR_thigh = Math.PI * 0.5 - Math.sin(slidePhase * tau) * 0.3;
      const legR_shin = legR_thigh + (slidePhase >= 0.5 ? 0.7 : 0.0);

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    case 'kung_fu':
    case 'pounce': {
      const kickCycle = Math.sin(t * tau);
      const hipBobY = Math.abs(kickCycle) * 16;
      const hipSwayX = -kickCycle * 15;
      const spineTilt = -kickCycle * 0.35;
      const headTilt = kickCycle * 0.25;
      const legR_thigh = kickCycle > 0 ? -0.2 : Math.PI * 0.55;
      const legR_shin = legR_thigh + (kickCycle > 0 ? 0.1 : 0.4);
      const legL_thigh = Math.PI * 0.5 + 0.2;
      const legL_shin = legL_thigh - 0.4;
      const armL_upper = Math.PI * 0.3;
      const armL_fore = armL_upper + 1.4;
      const armR_upper = -Math.PI * 0.3;
      const armR_fore = armR_upper + 1.2;

      return {
        hipBobY,
        hipSwayX,
        spineTilt,
        headTilt,
        armL_upper,
        armL_fore,
        armR_upper,
        armR_fore,
        legL_thigh,
        legL_shin,
        legR_thigh,
        legR_shin,
      };
    }

    default:
      return getChoreographyAngles('spooky_dance', t);
  }
}

/**
 * Draw Solid Character Limb Segment (Arms, Sleeves, Pants, Legs)
 */
function drawLimb(
  ctx: CanvasRenderingContext2D,
  p1: Joint2D,
  p2: Joint2D,
  width: number,
  color: string,
  strokeColor = '#0f172a'
) {
  ctx.save();
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Outline
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = width + 3;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();

  // Fill
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw Expressive Human Character Face & Hair (Man, Woman, Child)
 */
function drawHumanFace(
  ctx: CanvasRenderingContext2D,
  center: Joint2D,
  headAngle: number,
  size: number,
  archetype: CharacterArchetype,
  app: CharacterAppearance,
  t: number
) {
  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.rotate(headAngle);

  const { skinTone, hairColor, hairStyle, outfit } = app;
  const isChild = archetype === 'child';
  const isWoman = archetype === 'woman';
  const isMan = archetype === 'man';

  // 1. Back Hair (for long or ponytail)
  if (isWoman && (hairStyle === 'long' || hairStyle === 'ponytail')) {
    ctx.fillStyle = hairColor;
    if (hairStyle === 'ponytail') {
      const sway = Math.sin(t * Math.PI * 4) * 0.25;
      ctx.save();
      ctx.translate(-size * 0.2, -size * 0.15);
      ctx.rotate(sway - 0.3);
      ctx.beginPath();
      ctx.ellipse(-size * 0.3, size * 0.25, size * 0.25, size * 0.45, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.58, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 2. Head Shape / Skin
  ctx.fillStyle = skinTone;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  const radiusY = isChild ? size * 0.48 : size * 0.52;
  const radiusX = isChild ? size * 0.48 : size * 0.45;
  ctx.ellipse(0, 0, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Blush on cheeks for cute child or woman
  if (isChild || isWoman) {
    ctx.fillStyle = 'rgba(244, 63, 94, 0.35)';
    [-size * 0.26, size * 0.26].forEach((bx) => {
      ctx.beginPath();
      ctx.arc(bx, size * 0.1, size * 0.1, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // 3. Eyes
  const eyeX = size * 0.18;
  const eyeY = isChild ? -size * 0.02 : -size * 0.08;
  const eyeR = isChild ? size * 0.11 : size * 0.085;

  [-eyeX, eyeX].forEach((ex) => {
    // White eye base
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, eyeR * 1.1, eyeR, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Pupil
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(ex + Math.sin(t * Math.PI * 2) * 1.5, eyeY, eyeR * 0.65, 0, Math.PI * 2);
    ctx.fill();

    // Catchlight twinkle
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - eyeR * 0.2, eyeY - eyeR * 0.2, eyeR * 0.28, 0, Math.PI * 2);
    ctx.fill();

    // Eyelashes for woman
    if (isWoman) {
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ex - eyeR, eyeY - eyeR * 0.6);
      ctx.lineTo(ex - eyeR * 1.4, eyeY - eyeR * 1.2);
      ctx.moveTo(ex + eyeR, eyeY - eyeR * 0.6);
      ctx.lineTo(ex + eyeR * 1.4, eyeY - eyeR * 1.2);
      ctx.stroke();
    }
  });

  // Eyebrows
  ctx.strokeStyle = hairColor;
  ctx.lineWidth = isMan ? 3 : 2;
  ctx.lineCap = 'round';
  [-eyeX, eyeX].forEach((ex, i) => {
    const browTilt = (i === 0 ? -1 : 1) * 0.08;
    ctx.beginPath();
    ctx.moveTo(ex - size * 0.1, eyeY - eyeR * 1.4 + browTilt * 4);
    ctx.lineTo(ex + size * 0.1, eyeY - eyeR * 1.4 - browTilt * 4);
    ctx.stroke();
  });

  // Nose
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, eyeY + size * 0.05);
  ctx.lineTo(size * 0.04, eyeY + size * 0.16);
  ctx.lineTo(-size * 0.02, eyeY + size * 0.18);
  ctx.stroke();

  // Mouth (Expressive smiling or laughing)
  ctx.fillStyle = isWoman ? '#e11d48' : '#b91c1c';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  const mouthY = eyeY + size * 0.28;
  const smileOpen = 1.0 + Math.sin(t * Math.PI * 4) * 0.3;

  ctx.beginPath();
  ctx.arc(0, mouthY, size * 0.16, 0.1, Math.PI - 0.1);
  ctx.quadraticCurveTo(0, mouthY + size * 0.12 * smileOpen, -size * 0.16, mouthY);
  ctx.fill();
  ctx.stroke();

  // Man Beard / Stubble (if man and suit/casual)
  if (isMan && outfit !== 'athletic') {
    ctx.strokeStyle = `${hairColor}55`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, size * 0.22, size * 0.3, 0.3, Math.PI - 0.3);
    ctx.stroke();
  }

  // 4. Hair Front
  if (hairStyle !== 'bald') {
    ctx.fillStyle = hairColor;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;

    if (isMan) {
      // Modern side part / quiff
      ctx.beginPath();
      ctx.moveTo(-radiusX, -size * 0.1);
      ctx.quadraticCurveTo(-radiusX * 0.8, -size * 0.65, 0, -size * 0.62);
      ctx.quadraticCurveTo(radiusX * 0.9, -size * 0.65, radiusX, -size * 0.1);
      ctx.quadraticCurveTo(radiusX * 0.6, -size * 0.45, 0, -size * 0.4);
      ctx.quadraticCurveTo(-radiusX * 0.5, -size * 0.45, -radiusX, -size * 0.1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (isWoman) {
      // Stylish fringe / bangs & side framing
      ctx.beginPath();
      ctx.moveTo(-radiusX * 1.05, -size * 0.05);
      ctx.quadraticCurveTo(-radiusX, -size * 0.65, 0, -size * 0.62);
      ctx.quadraticCurveTo(radiusX, -size * 0.65, radiusX * 1.05, -size * 0.05);
      ctx.quadraticCurveTo(radiusX * 0.7, -size * 0.38, 0, -size * 0.42);
      ctx.quadraticCurveTo(-radiusX * 0.7, -size * 0.38, -radiusX * 1.05, -size * 0.05);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Child messy cute tufts
      ctx.beginPath();
      ctx.arc(0, -size * 0.25, size * 0.45, Math.PI, Math.PI * 2);
      ctx.lineTo(size * 0.3, -size * 0.15);
      ctx.lineTo(size * 0.1, -size * 0.3);
      ctx.lineTo(-size * 0.1, -size * 0.15);
      ctx.lineTo(-size * 0.3, -size * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  }

  ctx.restore();
}

/**
 * Render Human Biped Rig (Man, Woman, Child)
 */
export function renderHumanRig(
  ctx: CanvasRenderingContext2D,
  config: SkeletonConfig,
  t: number,
  centerX: number,
  centerY: number,
  scale = 1.0,
  customHeadImageUrl?: string | null
) {
  const { action, headType, headEmoji } = config;
  const archetype = config.archetype || 'man';
  const app = config.appearance || DEFAULT_APPEARANCE;

  const isChild = archetype === 'child';
  const isWoman = archetype === 'woman';

  // Body scale adjustments
  const baseScale = isChild ? scale * 0.8 : scale;
  const spineLen = (isChild ? 42 : isWoman ? 58 : 64) * baseScale;
  const upperArmLen = (isChild ? 26 : 38) * baseScale;
  const forearmLen = (isChild ? 24 : 34) * baseScale;
  const thighLen = (isChild ? 32 : isWoman ? 46 : 50) * baseScale;
  const shinLen = (isChild ? 30 : isWoman ? 42 : 46) * baseScale;
  const shoulderWidth = (isChild ? 18 : isWoman ? 22 : 28) * baseScale;
  const hipWidth = (isChild ? 16 : isWoman ? 22 : 20) * baseScale;
  const headSize = (isChild ? 56 : isWoman ? 48 : 50) * baseScale;

  const limbWidth = (isChild ? 9 : 12) * baseScale;

  const angles = getChoreographyAngles(action, t);

  // 1. Pelvis Root
  const pelvis: Joint2D = {
    x: centerX + angles.hipSwayX * baseScale,
    y: centerY + (isChild ? 35 : 25) * baseScale + angles.hipBobY * baseScale,
  };

  // 2. Spine & Chest
  const spineAngle = -Math.PI * 0.5 + angles.spineTilt;
  const chest = getEndJoint(pelvis, spineAngle, spineLen);
  const neck = getEndJoint(chest, spineAngle, 12 * baseScale);
  const headCenter = getEndJoint(neck, spineAngle + angles.headTilt, headSize * 0.5);

  // Shoulders & Hips
  const perpSpine = spineAngle + Math.PI * 0.5;
  const shoulderL: Joint2D = {
    x: chest.x - Math.cos(perpSpine) * shoulderWidth,
    y: chest.y - Math.sin(perpSpine) * shoulderWidth,
  };
  const shoulderR: Joint2D = {
    x: chest.x + Math.cos(perpSpine) * shoulderWidth,
    y: chest.y + Math.sin(perpSpine) * shoulderWidth,
  };

  const hipL: Joint2D = {
    x: pelvis.x - Math.cos(perpSpine) * hipWidth,
    y: pelvis.y - Math.sin(perpSpine) * hipWidth,
  };
  const hipR: Joint2D = {
    x: pelvis.x + Math.cos(perpSpine) * hipWidth,
    y: pelvis.y + Math.sin(perpSpine) * hipWidth,
  };

  // 3. Limbs Kinematics
  const elbowL = getEndJoint(shoulderL, angles.armL_upper, upperArmLen);
  const handL = getEndJoint(elbowL, angles.armL_fore, forearmLen);
  const elbowR = getEndJoint(shoulderR, angles.armR_upper, upperArmLen);
  const handR = getEndJoint(elbowR, angles.armR_fore, forearmLen);

  const kneeL = getEndJoint(hipL, angles.legL_thigh, thighLen);
  const footL = getEndJoint(kneeL, angles.legL_shin, shinLen);
  const kneeR = getEndJoint(hipR, angles.legR_thigh, thighLen);
  const footR = getEndJoint(kneeR, angles.legR_shin, shinLen);

  // 4. DRAW BODY LAYERS
  // Pants / Legs
  drawLimb(ctx, hipL, kneeL, limbWidth * 1.1, app.pantsColor);
  drawLimb(ctx, kneeL, footL, limbWidth * 0.95, app.pantsColor);
  drawLimb(ctx, hipR, kneeR, limbWidth * 1.1, app.pantsColor);
  drawLimb(ctx, kneeR, footR, limbWidth * 0.95, app.pantsColor);

  // Shoes
  const shoeLen = 16 * baseScale;
  drawLimb(ctx, footL, { x: footL.x + shoeLen, y: footL.y + 2 }, limbWidth, app.shoeColor);
  drawLimb(ctx, footR, { x: footR.x + shoeLen, y: footR.y + 2 }, limbWidth, app.shoeColor);

  // Torso / Shirt / Suit / Dress
  ctx.save();
  ctx.fillStyle = app.shirtColor;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;

  ctx.beginPath();
  ctx.moveTo(shoulderL.x, shoulderL.y);
  ctx.lineTo(shoulderR.x, shoulderR.y);

  if (isWoman && app.outfit === 'dress') {
    // Flared dress skirt down to thighs
    const flare = 18 * baseScale;
    ctx.lineTo(hipR.x + flare, hipR.y + 15 * baseScale);
    ctx.lineTo(hipL.x - flare, hipL.y + 15 * baseScale);
  } else {
    ctx.lineTo(hipR.x + 3, hipR.y);
    ctx.lineTo(hipL.x - 3, hipL.y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // If Suit: draw white shirt V-neck & tie
  if (app.outfit === 'suit') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(chest.x - 8 * baseScale, chest.y - 4 * baseScale);
    ctx.lineTo(chest.x + 8 * baseScale, chest.y - 4 * baseScale);
    ctx.lineTo(chest.x, chest.y + 16 * baseScale);
    ctx.closePath();
    ctx.fill();

    // Red necktie
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(chest.x - 3 * baseScale, chest.y - 2 * baseScale);
    ctx.lineTo(chest.x + 3 * baseScale, chest.y - 2 * baseScale);
    ctx.lineTo(chest.x + 5 * baseScale, chest.y + 26 * baseScale);
    ctx.lineTo(chest.x, chest.y + 30 * baseScale);
    ctx.lineTo(chest.x - 5 * baseScale, chest.y + 26 * baseScale);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Arms (Upper sleeves with shirtColor, Forearms with skinTone)
  drawLimb(ctx, shoulderL, elbowL, limbWidth, app.shirtColor);
  drawLimb(ctx, elbowL, handL, limbWidth * 0.85, app.skinTone);
  // Hands
  ctx.beginPath();
  ctx.arc(handL.x, handL.y, limbWidth * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = app.skinTone;
  ctx.fill();

  drawLimb(ctx, shoulderR, elbowR, limbWidth, app.shirtColor);
  drawLimb(ctx, elbowR, handR, limbWidth * 0.85, app.skinTone);
  ctx.beginPath();
  ctx.arc(handR.x, handR.y, limbWidth * 0.55, 0, Math.PI * 2);
  ctx.fillStyle = app.skinTone;
  ctx.fill();

  // 5. DRAW HEAD
  const totalHeadAngle = spineAngle + angles.headTilt + Math.PI * 0.5;

  if (headType === 'emoji') {
    const displayEmoji = headEmoji || (isWoman ? '👩' : isChild ? '🧒' : '👨');
    ctx.save();
    ctx.translate(headCenter.x, headCenter.y);
    ctx.rotate(totalHeadAngle);
    ctx.font = `${Math.round(headSize * 1.2)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayEmoji, 0, 0);
    ctx.restore();
  } else if (headType === 'photo' && customHeadImageUrl) {
    const img = getLoadedImage(customHeadImageUrl);
    ctx.save();
    ctx.translate(headCenter.x, headCenter.y);
    ctx.rotate(totalHeadAngle);
    if (img) {
      ctx.beginPath();
      ctx.arc(0, 0, headSize * 0.5, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, -headSize * 0.5, -headSize * 0.5, headSize, headSize);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, headSize * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = app.skinTone;
      ctx.fill();
    }
    ctx.restore();
  } else {
    // Man, Woman, Child ALWAYS have their expressive, realistic human face!
    drawHumanFace(ctx, headCenter, totalHeadAngle, headSize, archetype, app, t);
  }
}

/**
 * Render Quadruped Rig (Dog & Cat)
 */
export function renderQuadrupedRig(
  ctx: CanvasRenderingContext2D,
  config: SkeletonConfig,
  t: number,
  centerX: number,
  centerY: number,
  scale = 1.0,
  customHeadImageUrl?: string | null
) {
  const { action, headType, headEmoji } = config;
  const archetype = config.archetype || 'dog';
  const app = config.appearance || DEFAULT_APPEARANCE;
  const isCat = archetype === 'cat';

  const furColor = app.furColor;
  const secFurColor = app.secondaryFurColor;
  const collarColor = app.collarColor;

  const tau = Math.PI * 2;
  const isRunning = action === 'panic_run' || action === 'quadruped_run';
  const isDancing = action === 'disco' || action === 'air_guitar' || action === 'moonwalk';

  ctx.save();

  // If dancing on two legs (funny viral pet dance!):
  if (isDancing) {
    // Render using two-legged biped kinematics with animal skin & head!
    const baseScale = scale * 0.85;
    const angles = getChoreographyAngles(action, t);
    const pelvis: Joint2D = {
      x: centerX + angles.hipSwayX * baseScale,
      y: centerY + 30 * baseScale + angles.hipBobY * baseScale,
    };
    const spineAngle = -Math.PI * 0.5 + angles.spineTilt;
    const chest = getEndJoint(pelvis, spineAngle, 55 * baseScale);
    const neck = getEndJoint(chest, spineAngle, 15 * baseScale);
    const headCenter = getEndJoint(neck, spineAngle + angles.headTilt, 45 * baseScale);

    // Legs
    const hipL = { x: pelvis.x - 14 * baseScale, y: pelvis.y };
    const hipR = { x: pelvis.x + 14 * baseScale, y: pelvis.y };
    const kneeL = getEndJoint(hipL, angles.legL_thigh, 36 * baseScale);
    const footL = getEndJoint(kneeL, angles.legL_shin, 34 * baseScale);
    const kneeR = getEndJoint(hipR, angles.legR_thigh, 36 * baseScale);
    const footR = getEndJoint(kneeR, angles.legR_shin, 34 * baseScale);

    drawLimb(ctx, hipL, kneeL, 14 * baseScale, furColor);
    drawLimb(ctx, kneeL, footL, 12 * baseScale, furColor);
    drawLimb(ctx, hipR, kneeR, 14 * baseScale, furColor);
    drawLimb(ctx, kneeR, footR, 12 * baseScale, furColor);

    // Tail waving wildly
    const tailAngle = Math.PI * 0.8 + Math.sin(t * tau * 4) * 0.6;
    const tailMid = getEndJoint(pelvis, tailAngle, 30 * baseScale);
    const tailTip = getEndJoint(tailMid, tailAngle + 0.4, 25 * baseScale);
    ctx.strokeStyle = furColor;
    ctx.lineWidth = isCat ? 7 * baseScale : 11 * baseScale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pelvis.x, pelvis.y);
    ctx.quadraticCurveTo(tailMid.x, tailMid.y, tailTip.x, tailTip.y);
    ctx.stroke();

    // Fluffy Belly Torso
    ctx.fillStyle = furColor;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(
      (pelvis.x + chest.x) / 2,
      (pelvis.y + chest.y) / 2,
      24 * baseScale,
      32 * baseScale,
      angles.spineTilt,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.stroke();

    // White chest patch
    ctx.fillStyle = secFurColor;
    ctx.beginPath();
    ctx.ellipse(
      (pelvis.x + chest.x) / 2,
      (pelvis.y + chest.y) / 2 - 4 * baseScale,
      14 * baseScale,
      20 * baseScale,
      angles.spineTilt,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Front Paws waving like arms
    const shoulderL = { x: chest.x - 16 * baseScale, y: chest.y };
    const shoulderR = { x: chest.x + 16 * baseScale, y: chest.y };
    const elbowL = getEndJoint(shoulderL, angles.armL_upper, 28 * baseScale);
    const pawL = getEndJoint(elbowL, angles.armL_fore, 24 * baseScale);
    const elbowR = getEndJoint(shoulderR, angles.armR_upper, 28 * baseScale);
    const pawR = getEndJoint(elbowR, angles.armR_fore, 24 * baseScale);

    drawLimb(ctx, shoulderL, elbowL, 11 * baseScale, furColor);
    drawLimb(ctx, elbowL, pawL, 10 * baseScale, secFurColor);
    drawLimb(ctx, shoulderR, elbowR, 11 * baseScale, furColor);
    drawLimb(ctx, elbowR, pawR, 10 * baseScale, secFurColor);

    // Head
    drawAnimalHead(ctx, headCenter, spineAngle + angles.headTilt + Math.PI * 0.5, 50 * baseScale, isCat, furColor, secFurColor, collarColor, t);
    ctx.restore();
    return;
  }

  // STANDARD 4-LEGGED QUADRUPED KINEMATICS
  // Cycle timing
  const runFreq = isRunning ? 2.5 : 1.5;
  const phi = (t * tau * runFreq) % tau;

  const bodyBobY = Math.abs(Math.sin(phi)) * (isRunning ? 16 : 8);
  const bodyBobX = isRunning ? Math.cos(phi) * 8 : 0;
  const spineArch = isRunning ? Math.sin(phi) * 0.25 : 0;

  const rearHip: Joint2D = {
    x: centerX - 45 * scale + bodyBobX,
    y: centerY + 10 * scale + bodyBobY,
  };
  const frontShoulder: Joint2D = {
    x: centerX + 35 * scale + bodyBobX,
    y: centerY + 6 * scale + bodyBobY - spineArch * 15,
  };

  // 1. Back Legs (Left & Right with phase offset)
  const legLenUpper = 36 * scale;
  const legLenLower = 32 * scale;
  const legWidth = (isCat ? 9 : 12) * scale;

  // Rear Right (Far)
  const rAngle1 = Math.sin(phi + Math.PI) * (isRunning ? 0.9 : 0.4) + Math.PI * 0.5;
  const rKnee1 = getEndJoint(rearHip, rAngle1, legLenUpper);
  const rPaw1 = getEndJoint(rKnee1, rAngle1 + (isRunning ? 0.6 : 0.2), legLenLower);
  drawLimb(ctx, rearHip, rKnee1, legWidth, furColor, '#1e1b4b');
  drawLimb(ctx, rKnee1, rPaw1, legWidth * 0.85, secFurColor, '#1e1b4b');

  // Front Right (Far)
  const fAngle1 = -Math.sin(phi + Math.PI) * (isRunning ? 0.85 : 0.35) + Math.PI * 0.5;
  const fElbow1 = getEndJoint(frontShoulder, fAngle1, legLenUpper * 0.9);
  const fPaw1 = getEndJoint(fElbow1, fAngle1 + (isRunning ? 0.5 : 0.1), legLenLower * 0.9);
  drawLimb(ctx, frontShoulder, fElbow1, legWidth, furColor, '#1e1b4b');
  drawLimb(ctx, fElbow1, fPaw1, legWidth * 0.85, secFurColor, '#1e1b4b');

  // 2. Tail (Attached to rear hip)
  const tailBase: Joint2D = { x: rearHip.x - 8 * scale, y: rearHip.y - 12 * scale };
  const tailWagFreq = isCat ? 2 : 4;
  const tailWag = Math.sin(t * tau * tailWagFreq) * (isCat ? 0.4 : 0.8);
  const tailAngle = isCat ? -Math.PI * 0.6 + tailWag : -Math.PI * 0.35 + tailWag;
  const tailMid = getEndJoint(tailBase, tailAngle, 26 * scale);
  const tailTip = getEndJoint(tailMid, tailAngle + tailWag * 0.5, 24 * scale);

  ctx.strokeStyle = furColor;
  ctx.lineWidth = isCat ? 8 * scale : 12 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(tailBase.x, tailBase.y);
  ctx.quadraticCurveTo(tailMid.x, tailMid.y, tailTip.x, tailTip.y);
  ctx.stroke();

  // 3. Torso / Belly
  ctx.save();
  ctx.fillStyle = furColor;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;

  const bodyCenterX = (rearHip.x + frontShoulder.x) / 2;
  const bodyCenterY = (rearHip.y + frontShoulder.y) / 2;
  ctx.beginPath();
  ctx.ellipse(bodyCenterX, bodyCenterY, 52 * scale, (isCat ? 22 : 26) * scale, spineArch * 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // White belly fur patch
  ctx.fillStyle = secFurColor;
  ctx.beginPath();
  ctx.ellipse(bodyCenterX + 4 * scale, bodyCenterY + 4 * scale, 34 * scale, (isCat ? 12 : 15) * scale, spineArch * 0.5, 0, Math.PI);
  ctx.fill();
  ctx.restore();

  // 4. Front Legs (Near - Left)
  // Rear Left (Near)
  const rAngle0 = Math.sin(phi) * (isRunning ? 0.9 : 0.4) + Math.PI * 0.5;
  const rKnee0 = getEndJoint(rearHip, rAngle0, legLenUpper);
  const rPaw0 = getEndJoint(rKnee0, rAngle0 + (isRunning ? 0.6 : 0.2), legLenLower);
  drawLimb(ctx, rearHip, rKnee0, legWidth, furColor);
  drawLimb(ctx, rKnee0, rPaw0, legWidth * 0.85, secFurColor);

  // Front Left (Near)
  const fAngle0 = -Math.sin(phi) * (isRunning ? 0.85 : 0.35) + Math.PI * 0.5;
  const fElbow0 = getEndJoint(frontShoulder, fAngle0, legLenUpper * 0.9);
  const fPaw0 = getEndJoint(fElbow0, fAngle0 + (isRunning ? 0.5 : 0.1), legLenLower * 0.9);
  drawLimb(ctx, frontShoulder, fElbow0, legWidth, furColor);
  drawLimb(ctx, fElbow0, fPaw0, legWidth * 0.85, secFurColor);

  // 5. Neck & Head
  const neckAngle = -Math.PI * 0.3 + (isRunning ? 0.25 : Math.sin(phi) * 0.1);
  const neckEnd = getEndJoint(frontShoulder, neckAngle, 28 * scale);
  const headSize = (isCat ? 46 : 50) * scale;
  const headCenter = getEndJoint(neckEnd, neckAngle, headSize * 0.35);

  // Check if custom head or emoji head
  if (headType === 'emoji') {
    const displayEmoji = headEmoji || (isCat ? '🐱' : '🐶');
    ctx.save();
    ctx.translate(headCenter.x, headCenter.y);
    ctx.font = `${Math.round(headSize * 1.2)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayEmoji, 0, 0);
    ctx.restore();
  } else if (headType === 'photo' && customHeadImageUrl) {
    const img = getLoadedImage(customHeadImageUrl);
    ctx.save();
    ctx.translate(headCenter.x, headCenter.y);
    if (img) {
      ctx.beginPath();
      ctx.arc(0, 0, headSize * 0.5, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, -headSize * 0.5, -headSize * 0.5, headSize, headSize);
    }
    ctx.restore();
  } else {
    drawAnimalHead(ctx, headCenter, neckAngle + Math.PI * 0.3, headSize, isCat, furColor, secFurColor, collarColor, t);
  }

  ctx.restore();
}

/**
 * Draw Animal Head with Snout, Ears, Whiskers & Collar
 */
function drawAnimalHead(
  ctx: CanvasRenderingContext2D,
  center: Joint2D,
  headAngle: number,
  size: number,
  isCat: boolean,
  furColor: string,
  secFurColor: string,
  collarColor: string,
  t: number
) {
  ctx.save();
  ctx.translate(center.x, center.y);
  ctx.rotate(headAngle);

  // 1. Ears
  const earSize = size * 0.42;
  const earBounce = Math.sin(t * Math.PI * 4) * 0.15;

  if (isCat) {
    // Sharp triangular cat ears with pink interior
    [-size * 0.28, size * 0.28].forEach((ex, i) => {
      ctx.fillStyle = furColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ex - earSize * 0.5, -size * 0.2);
      ctx.lineTo(ex + (i === 0 ? -earSize * 0.2 : earSize * 0.2), -size * 0.75 + earBounce * 5);
      ctx.lineTo(ex + earSize * 0.5, -size * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner pink ear
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.moveTo(ex - earSize * 0.3, -size * 0.2);
      ctx.lineTo(ex + (i === 0 ? -earSize * 0.15 : earSize * 0.15), -size * 0.62 + earBounce * 5);
      ctx.lineTo(ex + earSize * 0.3, -size * 0.2);
      ctx.closePath();
      ctx.fill();
    });
  } else {
    // Floppy or perked dog ears
    [-size * 0.32, size * 0.32].forEach((ex, i) => {
      ctx.fillStyle = furColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.save();
      ctx.translate(ex, -size * 0.2);
      ctx.rotate((i === 0 ? -0.4 : 0.4) + earBounce);
      ctx.beginPath();
      ctx.ellipse(0, earSize * 0.7, earSize * 0.45, earSize * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
  }

  // 2. Cranium
  ctx.fillStyle = furColor;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.48, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 3. Muzzle / Snout
  ctx.fillStyle = secFurColor;
  ctx.beginPath();
  const snoutW = isCat ? size * 0.32 : size * 0.4;
  const snoutH = isCat ? size * 0.22 : size * 0.3;
  ctx.ellipse(0, size * 0.15, snoutW, snoutH, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Black Nose
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  if (isCat) {
    ctx.moveTo(0, size * 0.12);
    ctx.lineTo(-size * 0.08, size * 0.04);
    ctx.lineTo(size * 0.08, size * 0.04);
    ctx.closePath();
  } else {
    ctx.ellipse(0, size * 0.08, size * 0.11, size * 0.08, 0, 0, Math.PI * 2);
  }
  ctx.fill();

  // Mouth & Tongue
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.12);
  ctx.lineTo(0, size * 0.22);
  ctx.arc(-size * 0.08, size * 0.22, size * 0.08, 0, Math.PI);
  ctx.moveTo(0, size * 0.22);
  ctx.arc(size * 0.08, size * 0.22, size * 0.08, 0, Math.PI);
  ctx.stroke();

  // Dog Panting Pink Tongue
  if (!isCat) {
    const tongueProg = Math.sin(t * Math.PI * 4) * 0.2 + 0.8;
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.ellipse(size * 0.06, size * 0.3 + tongueProg * 3, size * 0.08, size * 0.13 * tongueProg, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 4. Cat Whiskers
  if (isCat) {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.5;
    // Left whiskers
    [-size * 0.06, 0, size * 0.06].forEach((wy, i) => {
      ctx.beginPath();
      ctx.moveTo(-size * 0.15, size * 0.14 + wy);
      ctx.lineTo(-size * 0.65, size * 0.12 + (i - 1) * 6);
      ctx.stroke();
    });
    // Right whiskers
    [-size * 0.06, 0, size * 0.06].forEach((wy, i) => {
      ctx.beginPath();
      ctx.moveTo(size * 0.15, size * 0.14 + wy);
      ctx.lineTo(size * 0.65, size * 0.12 + (i - 1) * 6);
      ctx.stroke();
    });
  }

  // 5. Eyes
  const eyeDist = size * 0.22;
  const eyeY = -size * 0.06;
  const eyeR = isCat ? size * 0.12 : size * 0.1;

  [-eyeDist, eyeDist].forEach((ex) => {
    // Base
    ctx.fillStyle = isCat ? '#34d399' : '#451a03';
    ctx.beginPath();
    ctx.arc(ex, eyeY, eyeR, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    if (isCat) {
      ctx.ellipse(ex, eyeY, eyeR * 0.35, eyeR * 0.85, 0, 0, Math.PI * 2);
    } else {
      ctx.arc(ex, eyeY, eyeR * 0.6, 0, Math.PI * 2);
    }
    ctx.fill();

    // Catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - eyeR * 0.3, eyeY - eyeR * 0.3, eyeR * 0.32, 0, Math.PI * 2);
    ctx.fill();
  });

  // 6. Collar & Bell / Tag
  ctx.strokeStyle = collarColor;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, size * 0.42, size * 0.35, 0.4, Math.PI - 0.4);
  ctx.stroke();

  // Golden medallion / tag
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(0, size * 0.52, size * 0.09, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.restore();
}

/**
 * Procedural Skeleton Rig Renderer (Classic Bones / Stickman / Neon / Cyber)
 */
export function renderSkeletonRig(
  ctx: CanvasRenderingContext2D,
  config: SkeletonConfig,
  t: number,
  centerX: number,
  centerY: number,
  scale = 1.0,
  customHeadImageUrl?: string | null
) {
  const { action, style, boneColor, boneThickness, headType, headEmoji, glowingEyes, eyeColor } = config;

  const angles = getChoreographyAngles(action, t);

  // Bone lengths
  const spineLen = 65 * scale;
  const upperArmLen = 38 * scale;
  const forearmLen = 34 * scale;
  const thighLen = 48 * scale;
  const shinLen = 44 * scale;
  const shoulderWidth = 26 * scale;
  const hipWidth = 22 * scale;
  const headSize = 55 * scale;

  // 1. Root Pelvis Joint
  const pelvis: Joint2D = {
    x: centerX + angles.hipSwayX * scale,
    y: centerY + 25 * scale + angles.hipBobY * scale,
  };

  // 2. Spine & Chest Joints
  const spineAngle = -Math.PI * 0.5 + angles.spineTilt;
  const chest = getEndJoint(pelvis, spineAngle, spineLen);
  const neck = getEndJoint(chest, spineAngle, 14 * scale);
  const headCenter = getEndJoint(neck, spineAngle + angles.headTilt, headSize * 0.5);

  // Shoulders & Hips
  const perpSpine = spineAngle + Math.PI * 0.5;
  const shoulderL: Joint2D = {
    x: chest.x - Math.cos(perpSpine) * shoulderWidth,
    y: chest.y - Math.sin(perpSpine) * shoulderWidth,
  };
  const shoulderR: Joint2D = {
    x: chest.x + Math.cos(perpSpine) * shoulderWidth,
    y: chest.y + Math.sin(perpSpine) * shoulderWidth,
  };

  const hipL: Joint2D = {
    x: pelvis.x - Math.cos(perpSpine) * hipWidth,
    y: pelvis.y - Math.sin(perpSpine) * hipWidth,
  };
  const hipR: Joint2D = {
    x: pelvis.x + Math.cos(perpSpine) * hipWidth,
    y: pelvis.y + Math.sin(perpSpine) * hipWidth,
  };

  // 3. Limbs Kinematics
  const elbowL = getEndJoint(shoulderL, angles.armL_upper, upperArmLen);
  const handL = getEndJoint(elbowL, angles.armL_fore, forearmLen);
  const elbowR = getEndJoint(shoulderR, angles.armR_upper, upperArmLen);
  const handR = getEndJoint(elbowR, angles.armR_fore, forearmLen);

  const kneeL = getEndJoint(hipL, angles.legL_thigh, thighLen);
  const footL = getEndJoint(kneeL, angles.legL_shin, shinLen);
  const kneeR = getEndJoint(hipR, angles.legR_thigh, thighLen);
  const footR = getEndJoint(kneeR, angles.legR_shin, shinLen);

  // 4. DRAW SKELETON BONES
  const effThickness = Math.max(2, boneThickness * scale);

  // Spine
  drawBoneSegment(ctx, pelvis, chest, effThickness * 1.2, style, boneColor);
  drawBoneSegment(ctx, chest, neck, effThickness, style, boneColor);

  // Clavicle & Pelvis bars
  drawBoneSegment(ctx, shoulderL, shoulderR, effThickness, style, boneColor);
  drawBoneSegment(ctx, hipL, hipR, effThickness, style, boneColor);

  // Ribcage (if bone style)
  if (style === 'bones') {
    drawRibcage(ctx, pelvis, chest, boneColor, effThickness);
  }

  // Left Arm
  drawBoneSegment(ctx, shoulderL, elbowL, effThickness, style, boneColor);
  drawBoneSegment(ctx, elbowL, handL, effThickness * 0.85, style, boneColor);

  // Right Arm
  drawBoneSegment(ctx, shoulderR, elbowR, effThickness, style, boneColor);
  drawBoneSegment(ctx, elbowR, handR, effThickness * 0.85, style, boneColor);

  // Left Leg
  drawBoneSegment(ctx, hipL, kneeL, effThickness * 1.1, style, boneColor);
  drawBoneSegment(ctx, kneeL, footL, effThickness * 0.9, style, boneColor);

  // Right Leg
  drawBoneSegment(ctx, hipR, kneeR, effThickness * 1.1, style, boneColor);
  drawBoneSegment(ctx, kneeR, footR, effThickness * 0.9, style, boneColor);

  // Feet
  const footWidth = 14 * scale;
  drawBoneSegment(ctx, footL, { x: footL.x + footWidth, y: footL.y }, effThickness * 0.8, style, boneColor);
  drawBoneSegment(ctx, footR, { x: footR.x + footWidth, y: footR.y }, effThickness * 0.8, style, boneColor);

  // 5. DRAW HEAD
  const totalHeadAngle = spineAngle + angles.headTilt + Math.PI * 0.5;

  if (headType === 'emoji') {
    const displayEmoji = headEmoji || '💀';
    ctx.save();
    ctx.translate(headCenter.x, headCenter.y);
    ctx.rotate(totalHeadAngle);
    ctx.font = `${Math.round(headSize * 1.2)}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayEmoji, 0, 0);
    ctx.restore();
  } else if (headType === 'photo' && customHeadImageUrl) {
    const img = getLoadedImage(customHeadImageUrl);
    ctx.save();
    ctx.translate(headCenter.x, headCenter.y);
    ctx.rotate(totalHeadAngle);
    if (img) {
      ctx.beginPath();
      ctx.arc(0, 0, headSize * 0.5, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, -headSize * 0.5, -headSize * 0.5, headSize, headSize);
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, headSize * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = boneColor;
      ctx.fill();
    }
    ctx.restore();
  } else if (headType === 'stick' || style === 'stickman') {
    drawStickmanHead(ctx, headCenter, totalHeadAngle, headSize, boneColor, style, t);
  } else {
    // Default Skull
    drawSkullHead(ctx, headCenter, totalHeadAngle, headSize, boneColor, glowingEyes, eyeColor, t);
  }
}

/**
 * Universal Procedural Character Dispatcher
 * Dispatches to Skeleton, Man, Woman, Child, Dog, or Cat
 */
export function renderProceduralCharacter(
  ctx: CanvasRenderingContext2D,
  config: SkeletonConfig,
  t: number,
  centerX: number,
  centerY: number,
  scale = 1.0,
  customHeadImageUrl?: string | null
) {
  const archetype = config.archetype || 'skeleton';

  switch (archetype) {
    case 'man':
    case 'woman':
    case 'child':
      renderHumanRig(ctx, config, t, centerX, centerY, scale, customHeadImageUrl);
      break;

    case 'dog':
    case 'cat':
      renderQuadrupedRig(ctx, config, t, centerX, centerY, scale, customHeadImageUrl);
      break;

    case 'skeleton':
    default:
      renderSkeletonRig(ctx, config, t, centerX, centerY, scale, customHeadImageUrl);
      break;
  }
}
