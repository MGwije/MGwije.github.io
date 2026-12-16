import { MemeConfig } from '../types/meme';
import { renderProceduralCharacter, DEFAULT_SKELETON_CONFIG } from './characterRenderer';

export const CANVAS_SIZE = 480;
export const DEFAULT_FPS = 30;
export const DEFAULT_DURATION_SECONDS = 2.5;
export const TOTAL_LOOP_FRAMES = Math.round(DEFAULT_FPS * DEFAULT_DURATION_SECONDS); // 75 frames

// In-memory cache for user-uploaded custom meme images & local SVG templates
const imageCache = new Map<string, HTMLImageElement>();
const imageLoadPromises = new Map<string, Promise<HTMLImageElement | null>>();

export function getLoadedImage(url: string): HTMLImageElement | null {
  if (!url) return null;
  if (imageCache.has(url)) {
    const img = imageCache.get(url)!;
    return img.complete && img.naturalWidth > 0 ? img : null;
  }
  preloadImage(url);
  return null;
}

export function preloadImage(url: string): Promise<HTMLImageElement | null> {
  if (!url) return Promise.resolve(null);
  if (imageCache.has(url)) {
    const existing = imageCache.get(url)!;
    if (existing.complete && existing.naturalWidth > 0) {
      return Promise.resolve(existing);
    }
    if (imageLoadPromises.has(url)) {
      return imageLoadPromises.get(url)!;
    }
  }

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      imageCache.delete(url);
      imageLoadPromises.delete(url);
      resolve(null);
    };
    img.src = url;
    imageCache.set(url, img);
  });

  imageLoadPromises.set(url, promise);
  return promise;
}

/**
 * Text Wrapping utility for Canvas Meme Typography
 */
function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length === 0 || text.trim() === '') return [];

  const lines: string[] = [];
  let currentLine = words[0];

  for (let i = 1; i < words.length; i++) {
    const word = words[i];
    const testLine = `${currentLine} ${word}`;
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  lines.push(currentLine);
  return lines;
}

/**
 * Draw meme text with customizable colors, font, outline, and drop shadow
 */
function drawMemeCaption(
  ctx: CanvasRenderingContext2D,
  text: string,
  y: number,
  position: 'top' | 'bottom' | 'center',
  scale = 1,
  fontFamily = 'Anton, Impact, sans-serif',
  textColor = '#FFFFFF',
  strokeColor = '#000000',
  strokeWidth = 8,
  fontSizeMultiplier = 1
) {
  if (!text || !text.trim()) return;

  const maxWidth = CANVAS_SIZE - 40;
  let baseFontSize = Math.round(42 * (fontSizeMultiplier || 1));

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = position === 'top' ? 'top' : position === 'bottom' ? 'bottom' : 'middle';

  // Apply custom font family
  ctx.font = `900 ${baseFontSize}px ${fontFamily}`;
  let lines = wrapText(ctx, text, maxWidth);

  // If text is long, scale down font gracefully
  if (lines.length > 2) {
    baseFontSize = Math.round(32 * (fontSizeMultiplier || 1));
    ctx.font = `900 ${baseFontSize}px ${fontFamily}`;
    lines = wrapText(ctx, text, maxWidth);
  }
  if (lines.length > 3) {
    baseFontSize = Math.round(26 * (fontSizeMultiplier || 1));
    ctx.font = `900 ${baseFontSize}px ${fontFamily}`;
    lines = wrapText(ctx, text, maxWidth);
  }

  const lineHeight = baseFontSize * 1.15;
  const totalBlockHeight = lines.length * lineHeight;

  let startY = y;
  if (position === 'bottom') {
    startY = y - totalBlockHeight + lineHeight;
  } else if (position === 'center') {
    startY = y - totalBlockHeight / 2 + lineHeight / 2;
  }

  ctx.translate(CANVAS_SIZE / 2, startY);
  ctx.scale(scale, scale);
  ctx.translate(-CANVAS_SIZE / 2, -startY);

  ctx.lineJoin = 'miter';
  ctx.miterLimit = 2;
  ctx.lineWidth = Math.max(3, strokeWidth || baseFontSize * 0.18);
  ctx.strokeStyle = strokeColor || '#000000';
  ctx.fillStyle = textColor || '#FFFFFF';

  // Drop shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 3;

  lines.forEach((line, index) => {
    const lineY = startY + index * lineHeight;
    // Outline
    ctx.strokeText(line, CANVAS_SIZE / 2, lineY);
    ctx.strokeText(line, CANVAS_SIZE / 2, lineY);
    // Fill text
    ctx.fillText(line, CANVAS_SIZE / 2, lineY);
  });

  ctx.restore();
}

/**
 * Procedural Background Renderers
 */
function drawAnimeSpeedLines(
  ctx: CanvasRenderingContext2D,
  t: number,
  primaryColor: string,
  bgDark: string
) {
  const bgGrad = ctx.createRadialGradient(
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    40,
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    300
  );
  bgGrad.addColorStop(0, '#1e293b');
  bgGrad.addColorStop(1, bgDark);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const lineCount = 36;
  ctx.save();
  ctx.translate(CANVAS_SIZE / 2, CANVAS_SIZE / 2);

  for (let i = 0; i < lineCount; i++) {
    const baseAngle = (i / lineCount) * Math.PI * 2;
    const jitter = Math.sin((t * 4 + i * 0.3) * Math.PI * 2) * 0.05;
    const angle = baseAngle + jitter;

    const innerRadius = 90 + Math.sin((t * 2 + i * 0.5) * Math.PI * 2) * 20;
    const outerRadius = 340;

    const x1 = Math.cos(angle) * innerRadius;
    const y1 = Math.sin(angle) * innerRadius;
    const x2 = Math.cos(angle) * outerRadius;
    const y2 = Math.sin(angle) * outerRadius;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = i % 2 === 0 ? primaryColor : 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 2 + (i % 3) * 2;
    ctx.stroke();
  }
  ctx.restore();
}

function drawComicBurst(
  ctx: CanvasRenderingContext2D,
  t: number,
  primaryColor: string,
  secondaryColor: string
) {
  const rayCount = 20;
  const angleStep = (Math.PI * 2) / rayCount;
  const rotationOffset = t * angleStep * 2;

  ctx.save();
  ctx.translate(CANVAS_SIZE / 2, CANVAS_SIZE / 2);

  for (let i = 0; i < rayCount; i++) {
    const startAngle = i * angleStep + rotationOffset;
    const endAngle = (i + 1) * angleStep + rotationOffset;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 360, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? primaryColor : secondaryColor;
    ctx.fill();
  }

  ctx.restore();
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.07)';
  const dotSpacing = 16;
  for (let x = 8; x < CANVAS_SIZE; x += dotSpacing) {
    for (let y = 8; y < CANVAS_SIZE; y += dotSpacing) {
      const distFromCenter = Math.hypot(x - 240, y - 240);
      const dotRadius = Math.max(1, (distFromCenter / 240) * 3);
      ctx.beginPath();
      ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawRetroGrid(
  ctx: CanvasRenderingContext2D,
  t: number,
  primaryColor: string,
  secondaryColor: string,
  bgDark: string
) {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_SIZE * 0.6);
  skyGrad.addColorStop(0, bgDark);
  skyGrad.addColorStop(0.7, '#2e1065');
  skyGrad.addColorStop(1, '#6b21a8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE * 0.6);

  const sunY = CANVAS_SIZE * 0.52;
  const sunRadius = 65;
  const sunGrad = ctx.createLinearGradient(0, sunY - sunRadius, 0, sunY + sunRadius);
  sunGrad.addColorStop(0, '#fde047');
  sunGrad.addColorStop(0.5, '#f43f5e');
  sunGrad.addColorStop(1, '#8b5cf6');

  ctx.save();
  ctx.beginPath();
  ctx.arc(CANVAS_SIZE / 2, sunY, sunRadius, 0, Math.PI * 2);
  ctx.fillStyle = sunGrad;
  ctx.fill();

  ctx.fillStyle = bgDark;
  for (let s = 0; s < 5; s++) {
    const cutY = sunY - 10 + s * 14;
    const cutHeight = 2 + s * 1.5;
    ctx.fillRect(CANVAS_SIZE / 2 - sunRadius - 10, cutY, (sunRadius + 10) * 2, cutHeight);
  }
  ctx.restore();

  const horizonY = CANVAS_SIZE * 0.58;
  const floorGrad = ctx.createLinearGradient(0, horizonY, 0, CANVAS_SIZE);
  floorGrad.addColorStop(0, '#180e29');
  floorGrad.addColorStop(1, '#05020a');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, horizonY, CANVAS_SIZE, CANVAS_SIZE - horizonY);

  ctx.beginPath();
  ctx.moveTo(0, horizonY);
  ctx.lineTo(CANVAS_SIZE, horizonY);
  ctx.strokeStyle = primaryColor;
  ctx.lineWidth = 3;
  ctx.shadowColor = primaryColor;
  ctx.shadowBlur = 12;
  ctx.stroke();
  ctx.shadowBlur = 0;

  const numLines = 14;
  for (let i = -numLines / 2; i <= numLines / 2; i++) {
    const vanishingX = CANVAS_SIZE / 2;
    const bottomX = CANVAS_SIZE / 2 + i * 50;

    ctx.beginPath();
    ctx.moveTo(vanishingX + i * 2, horizonY);
    ctx.lineTo(bottomX, CANVAS_SIZE);
    ctx.strokeStyle = primaryColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  const gridSteps = 9;
  for (let j = 0; j < gridSteps; j++) {
    const prog = (j + t) / gridSteps;
    const yRatio = Math.pow(prog % 1.0, 2.2);
    const lineY = horizonY + yRatio * (CANVAS_SIZE - horizonY);

    ctx.beginPath();
    ctx.moveTo(0, lineY);
    ctx.lineTo(CANVAS_SIZE, lineY);
    ctx.strokeStyle = secondaryColor;
    ctx.lineWidth = 1 + yRatio * 2;
    ctx.stroke();
  }
}

function drawGlitchVoid(ctx: CanvasRenderingContext2D, t: number, bgDark: string) {
  ctx.fillStyle = bgDark;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const scanlineSpacing = 6;
  const scanShift = (t * scanlineSpacing * 2) % scanlineSpacing;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  for (let y = scanShift; y < CANVAS_SIZE; y += scanlineSpacing) {
    ctx.fillRect(0, y, CANVAS_SIZE, 2);
  }

  const glitchCount = 6;
  for (let i = 0; i < glitchCount; i++) {
    const glitchTrigger = Math.sin((t * 3 + i * 1.7) * Math.PI * 2);
    if (glitchTrigger > 0.6) {
      const sliceY = (Math.sin(i * 99) * 0.5 + 0.5) * CANVAS_SIZE;
      const sliceH = 8 + (i % 4) * 6;
      const shiftX = Math.sin(t * Math.PI * 4 + i) * 18;

      ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 255, 255, 0.15)' : 'rgba(255, 0, 128, 0.15)';
      ctx.fillRect(shiftX, sliceY, CANVAS_SIZE, sliceH);
    }
  }
}

function drawFireInferno(
  ctx: CanvasRenderingContext2D,
  t: number,
  primaryColor: string,
  secondaryColor: string,
  bgDark: string
) {
  const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_SIZE);
  bgGrad.addColorStop(0, bgDark);
  bgGrad.addColorStop(0.7, '#450a0a');
  bgGrad.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const emberCount = 30;
  for (let i = 0; i < emberCount; i++) {
    const seed = i * 47.123;
    const baseX = (Math.sin(seed) * 0.5 + 0.5) * CANVAS_SIZE;
    const speed = 0.8 + ((i % 5) / 5) * 0.6;
    const progress = (t * speed + (i / emberCount)) % 1.0;
    const y = CANVAS_SIZE - progress * (CANVAS_SIZE + 40);
    const x = baseX + Math.sin((t * 2 + i) * Math.PI * 2) * 20;
    const size = 2 + (i % 4) * 1.5;
    const alpha = Math.sin(progress * Math.PI);

    ctx.fillStyle = i % 2 === 0 ? primaryColor : secondaryColor;
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1.0;
  }

  const flameTongues = 12;
  const flameStep = CANVAS_SIZE / flameTongues;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, CANVAS_SIZE);

  for (let i = 0; i <= flameTongues; i++) {
    const x = i * flameStep;
    const wave = Math.sin((t * 3 + i * 0.8) * Math.PI * 2) * 25;
    const y = CANVAS_SIZE - 70 + wave;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(CANVAS_SIZE, CANVAS_SIZE);
  ctx.closePath();
  ctx.fillStyle = primaryColor;
  ctx.globalAlpha = 0.5;
  ctx.fill();
  ctx.globalAlpha = 1.0;
  ctx.restore();
}

function drawFloatingEmojis(
  ctx: CanvasRenderingContext2D,
  t: number,
  bgDark: string
) {
  ctx.fillStyle = bgDark;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const emojis = ['⚡', '🔥', '✨', '💀', '💥', '👀', '🧠'];
  const gridRows = 6;
  const gridCols = 6;
  const colWidth = CANVAS_SIZE / gridCols;
  const rowHeight = CANVAS_SIZE / gridRows;

  const shiftX = (t * colWidth) % colWidth;
  const shiftY = (t * rowHeight) % rowHeight;

  ctx.save();
  ctx.font = '24px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = 0.22;

  for (let r = -1; r <= gridRows + 1; r++) {
    for (let c = -1; c <= gridCols + 1; c++) {
      const emojiIndex = Math.abs((r * 3 + c * 5) % emojis.length);
      const x = c * colWidth + shiftX + colWidth / 2;
      const y = r * rowHeight + shiftY + rowHeight / 2;
      ctx.fillText(emojis[emojiIndex], x, y);
    }
  }
  ctx.restore();
}

function drawNeonStars(
  ctx: CanvasRenderingContext2D,
  t: number,
  primaryColor: string,
  secondaryColor: string,
  bgDark: string
) {
  const grad = ctx.createRadialGradient(
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    50,
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    300
  );
  grad.addColorStop(0, '#2e1065');
  grad.addColorStop(1, bgDark);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const starCount = 35;
  for (let i = 0; i < starCount; i++) {
    const seedX = Math.sin(i * 12.9898) * 0.5 + 0.5;
    const seedY = Math.cos(i * 78.233) * 0.5 + 0.5;
    const x = seedX * CANVAS_SIZE;
    const y = seedY * CANVAS_SIZE;

    const pulse = Math.sin((t * 2 + i * 0.3) * Math.PI * 2) * 0.5 + 0.5;
    const size = (1.5 + (i % 3) * 1.5) * (0.6 + pulse * 0.5);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((t + i) * Math.PI * 0.5);
    ctx.fillStyle = i % 2 === 0 ? primaryColor : secondaryColor;
    ctx.globalAlpha = 0.3 + pulse * 0.7;

    ctx.beginPath();
    ctx.moveTo(0, -size * 2);
    ctx.lineTo(size * 0.6, -size * 0.6);
    ctx.lineTo(size * 2, 0);
    ctx.lineTo(size * 0.6, size * 0.6);
    ctx.lineTo(0, size * 2);
    ctx.lineTo(-size * 0.6, size * 0.6);
    ctx.lineTo(-size * 2, 0);
    ctx.lineTo(-size * 0.6, -size * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function drawHyperspace(
  ctx: CanvasRenderingContext2D,
  t: number,
  primaryColor: string,
  bgDark: string
) {
  ctx.fillStyle = bgDark;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const starCount = 60;
  ctx.save();
  ctx.translate(CANVAS_SIZE / 2, CANVAS_SIZE / 2);

  for (let i = 0; i < starCount; i++) {
    const angle = (i / starCount) * Math.PI * 2 + Math.sin(i) * 0.2;
    const speedMultiplier = 1.0 + (i % 3) * 0.5;
    const progress = (t * speedMultiplier + (i / starCount)) % 1.0;

    const dist = Math.pow(progress, 2.5) * 340;
    const prevDist = Math.max(0, dist - 25 * progress);

    const x1 = Math.cos(angle) * prevDist;
    const y1 = Math.sin(angle) * prevDist;
    const x2 = Math.cos(angle) * dist;
    const y2 = Math.sin(angle) * dist;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = i % 3 === 0 ? primaryColor : '#FFFFFF';
    ctx.lineWidth = 1 + progress * 2.5;
    ctx.globalAlpha = progress;
    ctx.stroke();
  }
  ctx.restore();
}

function drawRainbowPulse(
  ctx: CanvasRenderingContext2D,
  t: number,
  bgDark: string
) {
  ctx.fillStyle = bgDark;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const rings = 8;
  const maxRadius = 360;
  const colors = [
    '#f43f5e',
    '#f97316',
    '#eab308',
    '#10b981',
    '#06b6d4',
    '#6366f1',
    '#d946ef',
  ];

  for (let i = rings; i >= 0; i--) {
    const prog = (t + i / rings) % 1.0;
    const radius = prog * maxRadius;
    const color = colors[i % colors.length];

    ctx.beginPath();
    ctx.arc(CANVAS_SIZE / 2, CANVAS_SIZE / 2, radius, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 14;
    ctx.globalAlpha = 1 - prog;
    ctx.stroke();
  }
  ctx.globalAlpha = 1.0;
}

function drawMatrixRain(ctx: CanvasRenderingContext2D, t: number, bgDark: string) {
  ctx.fillStyle = bgDark;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  const cols = 20;
  const colWidth = CANVAS_SIZE / cols;
  const chars = '0123456789ABCDEF$#@*!';

  ctx.save();
  ctx.font = '14px monospace';
  ctx.textAlign = 'center';

  for (let i = 0; i < cols; i++) {
    const speed = 1.0 + (i % 4) * 0.3;
    const colProg = (t * speed + i / cols) % 1.0;
    const x = i * colWidth + colWidth / 2;

    for (let row = 0; row < 12; row++) {
      const charIndex = Math.abs((i * 13 + row * 7) % chars.length);
      const y = ((colProg * CANVAS_SIZE + row * 22) % (CANVAS_SIZE + 100)) - 50;
      const alpha = Math.max(0.1, 1 - (row / 12) * 0.9);

      ctx.fillStyle = row === 0 ? '#ffffff' : `rgba(34, 197, 94, ${alpha})`;
      ctx.fillText(chars[charIndex], x, y);
    }
  }
  ctx.restore();
}

function drawGoldenRadiance(
  ctx: CanvasRenderingContext2D,
  t: number,
  primaryColor: string,
  bgDark: string
) {
  const grad = ctx.createRadialGradient(
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    30,
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    320
  );
  grad.addColorStop(0, '#fef08a');
  grad.addColorStop(0.4, primaryColor || '#eab308');
  grad.addColorStop(1, bgDark);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // Rotating soft rays
  const rays = 18;
  ctx.save();
  ctx.translate(CANVAS_SIZE / 2, CANVAS_SIZE / 2);
  ctx.rotate(t * Math.PI * 0.4);

  for (let i = 0; i < rays; i++) {
    const angle = (i / rays) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 360, angle, angle + (Math.PI / rays));
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 240, 138, 0.25)' : 'rgba(234, 179, 8, 0.1)';
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Render procedural Laser Eyes effect with customizable beam color
 */
function drawLaserEyes(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  t: number,
  laserColor = '#ef4444'
) {
  const eyeOffsetX = 32;
  const eyeOffsetY = -18;

  const leftEye = { x: centerX - eyeOffsetX, y: centerY + eyeOffsetY };
  const rightEye = { x: centerX + eyeOffsetX, y: centerY + eyeOffsetY };

  ctx.save();
  [leftEye, rightEye].forEach((eye) => {
    const beamPulse = 1 + Math.sin(t * Math.PI * 8) * 0.2;

    const flare = ctx.createRadialGradient(eye.x, eye.y, 4, eye.x, eye.y, 35 * beamPulse);
    flare.addColorStop(0, '#ffffff');
    flare.addColorStop(0.3, laserColor);
    flare.addColorStop(0.7, `${laserColor}66`);
    flare.addColorStop(1, `${laserColor}00`);
    ctx.fillStyle = flare;
    ctx.beginPath();
    ctx.arc(eye.x, eye.y, 35 * beamPulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(eye.x - 30 * beamPulse, eye.y);
    ctx.lineTo(eye.x + 30 * beamPulse, eye.y);
    ctx.moveTo(eye.x, eye.y - 30 * beamPulse);
    ctx.lineTo(eye.x, eye.y + 30 * beamPulse);
    ctx.stroke();
  });
  ctx.restore();
}

/**
 * Render Anime Sweat Drop effect
 */
function drawSweatDrop(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  t: number
) {
  const cycle = (t * 2) % 1.0;
  const dropX = centerX + 60;
  const dropY = centerY - 50 + cycle * 35;
  const scale = 1 - cycle * 0.3;

  ctx.save();
  ctx.translate(dropX, dropY);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#38bdf8';
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.bezierCurveTo(-14, 0, -14, 16, 0, 16);
  ctx.bezierCurveTo(14, 16, 14, 0, 0, -18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-3, 6, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/**
 * Render Sparkle Particles effect
 */
function drawSparkles(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  t: number
) {
  const sparkleCount = 6;
  ctx.save();

  for (let i = 0; i < sparkleCount; i++) {
    const angle = (i / sparkleCount) * Math.PI * 2 + t * Math.PI * 2;
    const radius = 95 + Math.sin((t * 3 + i) * Math.PI * 2) * 15;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    const pulse = Math.sin((t * 4 + i * 1.5) * Math.PI * 2) * 0.5 + 0.5;
    const size = 6 + pulse * 6;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * Math.PI * 4);

    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.3, -size * 0.3);
    ctx.lineTo(size, 0);
    ctx.lineTo(size * 0.3, size * 0.3);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.3, size * 0.3);
    ctx.lineTo(-size, 0);
    ctx.lineTo(-size * 0.3, -size * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Render Money Rain ($100 bills falling down seamlessly)
 */
function drawMoneyRain(ctx: CanvasRenderingContext2D, t: number) {
  const billCount = 18;
  ctx.save();

  for (let i = 0; i < billCount; i++) {
    const speed = 1.0 + (i % 3) * 0.4;
    const prog = (t * speed + i / billCount) % 1.0;
    const x = ((Math.sin(i * 37.1) * 0.5 + 0.5) * (CANVAS_SIZE + 40)) - 20;
    const y = (prog * (CANVAS_SIZE + 80)) - 40;
    const rot = Math.sin((t * 2 + i) * Math.PI * 2) * 0.4;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    // Green dollar bill
    ctx.fillStyle = '#16a34a';
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 1.5;
    ctx.fillRect(-22, -12, 44, 24);
    ctx.strokeRect(-22, -12, 44, 24);

    // Inner details
    ctx.fillStyle = '#dcfce7';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('$', 0, 0);

    ctx.restore();
  }
  ctx.restore();
}

/**
 * Render Thug Life Pixel Sunglasses dropping down onto the subject
 */
function drawThugLifeGlasses(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  t: number
) {
  // Glasses drop down from top and land on the eyes
  // Ease in drop then rest on eyes
  const dropProgress = Math.min(1.0, Math.sin(t * Math.PI) * 1.4);
  const targetY = centerY - 16;
  const startY = -40;
  const glassesY = startY + (targetY - startY) * dropProgress;

  ctx.save();
  ctx.translate(centerX, glassesY);

  // Black pixel frames
  ctx.fillStyle = '#000000';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1;

  // Left lens
  ctx.fillRect(-48, -12, 40, 24);
  // Right lens
  ctx.fillRect(8, -12, 40, 24);
  // Bridge
  ctx.fillRect(-8, -8, 16, 6);

  // White pixel glares
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-42, -9, 8, 4);
  ctx.fillRect(-32, -5, 6, 4);

  ctx.fillRect(14, -9, 8, 4);
  ctx.fillRect(24, -5, 6, 4);

  ctx.restore();
}

/**
 * Render Party Confetti
 */
function drawPartyConfetti(ctx: CanvasRenderingContext2D, t: number) {
  const pieces = 24;
  const colors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
  ctx.save();

  for (let i = 0; i < pieces; i++) {
    const speed = 0.8 + (i % 4) * 0.3;
    const prog = (t * speed + i / pieces) % 1.0;
    const x = ((Math.sin(i * 88.3) * 0.5 + 0.5) * CANVAS_SIZE) + Math.sin(t * Math.PI * 4 + i) * 20;
    const y = prog * (CANVAS_SIZE + 40) - 20;
    const color = colors[i % colors.length];

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * Math.PI * 4 + i);
    ctx.fillStyle = color;
    ctx.fillRect(-4, -6, 8, 12);
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Render Floating Heart Eyes
 */
function drawHeartEyes(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  t: number
) {
  const pulse = 1.0 + Math.sin(t * Math.PI * 4) * 0.18;
  const eyeOffsetX = 32;
  const eyeOffsetY = -18;

  ctx.save();
  [-eyeOffsetX, eyeOffsetX].forEach((offset) => {
    ctx.save();
    ctx.translate(centerX + offset, centerY + eyeOffsetY);
    ctx.scale(pulse, pulse);
    ctx.font = '34px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('💖', 0, 0);
    ctx.restore();
  });
  ctx.restore();
}

/**
 * Render Sound Waves / Comic Shockwave Rings
 */
function drawSoundWaves(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  t: number
) {
  const ringCount = 3;
  ctx.save();

  for (let i = 0; i < ringCount; i++) {
    const prog = (t + i / ringCount) % 1.0;
    const radius = 80 + prog * 100;
    const alpha = 1 - prog;

    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
    ctx.lineWidth = 4 * (1 - prog);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Render Vignette Border
 */
function drawVignette(ctx: CanvasRenderingContext2D) {
  const grad = ctx.createRadialGradient(
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    180,
    CANVAS_SIZE / 2,
    CANVAS_SIZE / 2,
    340
  );
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(0,0,0,0.75)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
}

/**
 * MAIN FRAME RENDERER:
 * Pure deterministic rendering function.
 * Given normalized loop time t (0.0 <= t < 1.0), renders the exact 480x480 frame.
 */
export function renderMemeFrame(
  ctx: CanvasRenderingContext2D,
  config: MemeConfig,
  t: number
) {
  ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  ctx.save();

  // 1. Screen Shake Transformation
  let shakeX = 0;
  let shakeY = 0;
  if (config.effects.screenShake || config.motionVibe === 'pure_chaos') {
    const intensity = config.motionIntensity || 1.0;
    const shakeFreq = config.motionVibe === 'pure_chaos' ? 24 : 12;
    const shakeAmp = (config.motionVibe === 'pure_chaos' ? 7 : 3.5) * intensity;
    shakeX = Math.sin(t * Math.PI * 2 * shakeFreq) * shakeAmp;
    shakeY = Math.cos(t * Math.PI * 2 * (shakeFreq + 1)) * shakeAmp;
    ctx.translate(shakeX, shakeY);
  }

  // 2. Render Animated Background
  const { primary, secondary, bgDark } = config.palette;
  switch (config.backgroundTheme) {
    case 'anime_speed':
      drawAnimeSpeedLines(ctx, t, primary, bgDark);
      break;
    case 'comic_burst':
      drawComicBurst(ctx, t, primary, secondary);
      break;
    case 'retro_grid':
      drawRetroGrid(ctx, t, primary, secondary, bgDark);
      break;
    case 'glitch_void':
      drawGlitchVoid(ctx, t, bgDark);
      break;
    case 'fire_inferno':
      drawFireInferno(ctx, t, primary, secondary, bgDark);
      break;
    case 'floating_emojis':
      drawFloatingEmojis(ctx, t, bgDark);
      break;
    case 'neon_stars':
      drawNeonStars(ctx, t, primary, secondary, bgDark);
      break;
    case 'hyperspace':
      drawHyperspace(ctx, t, primary, bgDark);
      break;
    case 'rainbow_pulse':
      drawRainbowPulse(ctx, t, bgDark);
      break;
    case 'matrix_rain':
      drawMatrixRain(ctx, t, bgDark);
      break;
    case 'golden_radiance':
      drawGoldenRadiance(ctx, t, primary, bgDark);
      break;
    default:
      drawAnimeSpeedLines(ctx, t, primary, bgDark);
  }

  // 3. Calculate Subject Motion Transformations (Procedural Keyframe Math)
  const isFullTemplate =
    config.subjectType === 'image' &&
    Boolean(config.customImageUrl) &&
    config.imageCrop === 'template';
  const rawIntensity = config.motionIntensity || 1.0;
  const intensity = isFullTemplate ? rawIntensity * 0.4 : rawIntensity;
  let subjectX = CANVAS_SIZE / 2 + (config.subjectOffsetX || 0);
  let subjectY = CANVAS_SIZE / 2 + (config.subjectOffsetY || 0);
  let scaleX = config.subjectScale || 1.0;
  let scaleY = config.subjectScale || 1.0;
  let rotation = ((config.subjectRotation || 0) * Math.PI) / 180;

  switch (config.motionVibe) {
    case 'dramatic_zoom': {
      const zoomCycle = Math.sin(t * Math.PI * 2);
      const zoomDelta = Math.pow(Math.max(0, zoomCycle), 2) * 0.45 * intensity;
      scaleX *= 1.0 + zoomDelta;
      scaleY *= 1.0 + zoomDelta;
      break;
    }
    case 'pure_chaos': {
      const jitterX = Math.sin(t * Math.PI * 28) * 10 * intensity;
      const jitterY = Math.cos(t * Math.PI * 24) * 10 * intensity;
      subjectX += jitterX;
      subjectY += jitterY;
      rotation += Math.sin(t * Math.PI * 18) * 0.18 * intensity;
      const scaleJitter = 1.0 + Math.sin(t * Math.PI * 14) * 0.15 * intensity;
      scaleX *= scaleJitter;
      scaleY *= scaleJitter;
      break;
    }
    case 'vibing_bounce': {
      const bounce = Math.abs(Math.sin(t * Math.PI * 2));
      subjectY -= bounce * 36 * intensity;
      const squash = Math.cos(t * Math.PI * 4) * 0.18 * intensity;
      scaleX *= 1 + squash;
      scaleY *= 1 - squash;
      rotation += Math.sin(t * Math.PI * 2) * 0.12 * intensity;
      break;
    }
    case 'glitch_panic': {
      const twitch = Math.sin(t * Math.PI * 20);
      if (Math.abs(twitch) > 0.7) {
        subjectX += Math.sign(twitch) * 12 * intensity;
      }
      subjectY += Math.sin(t * Math.PI * 10) * 5 * intensity;
      scaleX *= 1.0 + Math.sin(t * Math.PI * 8) * 0.08 * intensity;
      scaleY *= 1.0 - Math.sin(t * Math.PI * 8) * 0.08 * intensity;
      break;
    }
    case 'wholesome_sparkle': {
      subjectY += Math.sin(t * Math.PI * 2) * 14 * intensity;
      rotation += Math.sin(t * Math.PI * 2) * 0.1 * intensity;
      scaleX *= 1.05 + Math.sin(t * Math.PI * 2) * 0.05 * intensity;
      scaleY *= 1.05 + Math.sin(t * Math.PI * 2) * 0.05 * intensity;
      break;
    }
    case 'laser_focus': {
      const breath = Math.sin(t * Math.PI * 4) * 0.06 * intensity;
      scaleX *= 1.1 + breath;
      scaleY *= 1.1 + breath;
      break;
    }
    case 'orbit_spin': {
      subjectX += Math.cos(t * Math.PI * 2) * 22 * intensity;
      subjectY += Math.sin(t * Math.PI * 2) * 16 * intensity;
      rotation += t * Math.PI * 2;
      break;
    }
    case 'dvd_bounce': {
      // Periodic triangular wave for seamless DVD corner bounce
      const waveX = Math.abs(((t * 2) % 2) - 1);
      const waveY = Math.abs(((t * 3) % 2) - 1);
      subjectX = 100 + waveX * (CANVAS_SIZE - 200) + (config.subjectOffsetX || 0);
      subjectY = 100 + waveY * (CANVAS_SIZE - 200) + (config.subjectOffsetY || 0);
      break;
    }
    case 'jelly_wobble': {
      const wobbleX = Math.sin(t * Math.PI * 4) * 0.22 * intensity;
      const wobbleY = Math.cos(t * Math.PI * 4) * 0.22 * intensity;
      scaleX *= 1 + wobbleX;
      scaleY *= 1 - wobbleY;
      rotation += Math.sin(t * Math.PI * 2) * 0.15 * intensity;
      break;
    }
    case 'heartbeat_thump': {
      // Double thump pulse
      const phase = (t * 2) % 1.0;
      let thump = 0;
      if (phase < 0.15) thump = Math.sin((phase / 0.15) * Math.PI) * 0.3;
      else if (phase >= 0.2 && phase < 0.35) thump = Math.sin(((phase - 0.2) / 0.15) * Math.PI) * 0.2;
      scaleX *= 1.0 + thump * intensity;
      scaleY *= 1.0 + thump * intensity;
      break;
    }
    default:
      break;
  }

  // 4. Render Center Visual: Custom Image or Emoji
  ctx.save();
  ctx.translate(subjectX, subjectY);
  ctx.rotate(rotation);
  if (config.flipHorizontal) {
    ctx.scale(-1, 1);
  }
  ctx.scale(scaleX, scaleY);

  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 14;

  if (config.subjectType === 'skeleton') {
    const skelCfg = config.skeletonConfig || DEFAULT_SKELETON_CONFIG;
    renderProceduralCharacter(ctx, skelCfg, t, 0, 0, 1.0, config.customImageUrl);
  } else if (config.subjectType === 'image' && config.customImageUrl) {
    const loadedImg = getLoadedImage(config.customImageUrl);
    if (loadedImg) {
      if (config.imageCrop === 'template') {
        // Full-frame meme template mode: fit full image cleanly inside CANVAS_SIZE without cropping panels
        const natW = loadedImg.naturalWidth || CANVAS_SIZE;
        const natH = loadedImg.naturalHeight || CANVAS_SIZE;
        const aspect = natW / natH;

        // Ambient blurred cover backdrop for non-square templates (zero ugly black bars)
        if (Math.abs(aspect - 1) > 0.06) {
          ctx.save();
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          const coverScale = Math.max(CANVAS_SIZE / natW, CANVAS_SIZE / natH) * 1.08;
          const coverW = natW * coverScale;
          const coverH = natH * coverScale;
          ctx.globalAlpha = 0.35;
          ctx.drawImage(loadedImg, -coverW / 2, -coverH / 2, coverW, coverH);
          ctx.fillStyle = 'rgba(2, 6, 23, 0.45)';
          ctx.fillRect(-CANVAS_SIZE / 2 - 40, -CANVAS_SIZE / 2 - 40, CANVAS_SIZE + 80, CANVAS_SIZE + 80);
          ctx.restore();
        }

        // Crisp full meme template centered and scaled to fill canvas
        const fitScale = Math.min(CANVAS_SIZE / natW, CANVAS_SIZE / natH);
        const drawW = natW * fitScale;
        const drawH = natH * fitScale;
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 6;
        ctx.drawImage(loadedImg, -drawW / 2, -drawH / 2, drawW, drawH);
      } else if (config.imageCrop === 'circle') {
        const imgSize = 180;
        ctx.save();
        ctx.beginPath();
        ctx.arc(0, 0, imgSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(loadedImg, -imgSize / 2, -imgSize / 2, imgSize, imgSize);
        ctx.restore();

        // Glowing border for avatar
        ctx.beginPath();
        ctx.arc(0, 0, imgSize / 2, 0, Math.PI * 2);
        ctx.strokeStyle = config.palette.primary;
        ctx.lineWidth = 4;
        ctx.stroke();
      } else {
        // Floating card (contain) maintaining aspect ratio
        const imgSize = 220;
        const aspect = loadedImg.naturalWidth / loadedImg.naturalHeight;
        let drawW = imgSize;
        let drawH = imgSize;
        if (aspect > 1) {
          drawH = imgSize / aspect;
        } else {
          drawW = imgSize * aspect;
        }
        ctx.drawImage(loadedImg, -drawW / 2, -drawH / 2, drawW, drawH);
      }
    } else {
      // Subtle loading state while external template loads
      ctx.font = '64px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🖼️', 0, -14);
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText('Loading meme template...', 0, 42);
    }
  } else {
    // Render Emoji
    ctx.font = '130px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(config.emoji || '😎', 0, 10);
  }

  ctx.restore();

  // 5. Render Active Procedural Effects & Meme Stickers
  if (config.effects.soundWaves) {
    drawSoundWaves(ctx, subjectX, subjectY, t);
  }
  if (config.effects.laserEyes || config.motionVibe === 'laser_focus') {
    drawLaserEyes(ctx, subjectX, subjectY, t, config.laserEyeColor || '#ef4444');
  }
  if (config.effects.sweatDrop) {
    drawSweatDrop(ctx, subjectX, subjectY, t);
  }
  if (config.effects.sparkles || config.motionVibe === 'wholesome_sparkle') {
    drawSparkles(ctx, subjectX, subjectY, t);
  }
  if (config.effects.moneyRain) {
    drawMoneyRain(ctx, t);
  }
  if (config.effects.thugLifeGlasses) {
    drawThugLifeGlasses(ctx, subjectX, subjectY, t);
  }
  if (config.effects.partyConfetti) {
    drawPartyConfetti(ctx, t);
  }
  if (config.effects.heartEyes) {
    drawHeartEyes(ctx, subjectX, subjectY, t);
  }

  // 6. Vignette
  if (config.effects.vignette) {
    drawVignette(ctx);
  }

  // 7. Typography (Top, Middle, Bottom Captions with custom styles)
  const textPulse = 1.0 + Math.max(0, Math.sin(t * Math.PI * 2)) * 0.03;

  if (config.topCaption) {
    const topY = config.topCaptionY !== undefined ? config.topCaptionY : 24;
    drawMemeCaption(
      ctx,
      config.topCaption,
      topY,
      'top',
      textPulse,
      config.fontFamily,
      config.textColor,
      config.strokeColor,
      config.strokeWidth,
      config.fontSize
    );
  }

  if (config.middleCaption) {
    drawMemeCaption(
      ctx,
      config.middleCaption,
      CANVAS_SIZE / 2,
      'center',
      textPulse,
      config.fontFamily,
      config.textColor,
      config.strokeColor,
      config.strokeWidth,
      (config.fontSize || 1) * 0.85
    );
  }

  if (config.bottomCaption) {
    const bottomY = config.bottomCaptionY !== undefined ? CANVAS_SIZE - config.bottomCaptionY : CANVAS_SIZE - 24;
    drawMemeCaption(
      ctx,
      config.bottomCaption,
      bottomY,
      'bottom',
      textPulse,
      config.fontFamily,
      config.textColor,
      config.strokeColor,
      config.strokeWidth,
      config.fontSize
    );
  }

  // Reset transform
  ctx.restore();
}
