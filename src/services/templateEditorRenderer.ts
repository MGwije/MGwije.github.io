import { MemeTemplate } from './originalTemplates';
import { getLoadedImage, preloadImage } from './canvasRenderer';
import { triggerFileDownload } from './gifExporter';

export interface TemplateTextBox {
  id: string;
  text: string;
  /** Normalized center X (0 to 1) relative to image width */
  x: number;
  /** Normalized center Y (0 to 1) relative to image height */
  y: number;
  /** Normalized max text box width (0.15 to 0.98) relative to image width */
  width: number;
  /** Font size scaled relative to an 800px reference canvas width */
  fontSize: number;
  fontFamily: string;
  color: string;
  strokeColor: string;
  strokeWidth: number;
  uppercase: boolean;
  align: 'left' | 'center' | 'right';
  rotation: number; // degrees (-45 to 45)
  bgColor: 'none' | '#ffffff' | '#000000' | 'rgba(0,0,0,0.65)';
  shadow: boolean;
}

export interface RenderedBoxBounds {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  rotationRad: number;
}

const DEFAULT_IMPACT_FONT = "'Anton', 'Impact', sans-serif";
const CLEAN_SANS_FONT = "'Inter', Arial, sans-serif";

function makeBox(
  id: string,
  text: string,
  x: number,
  y: number,
  overrides: Partial<TemplateTextBox> = {}
): TemplateTextBox {
  return {
    id,
    text,
    x,
    y,
    width: 0.9,
    fontSize: 44,
    fontFamily: DEFAULT_IMPACT_FONT,
    color: '#FFFFFF',
    strokeColor: '#000000',
    strokeWidth: 5,
    uppercase: true,
    align: 'center',
    rotation: 0,
    bgColor: 'none',
    shadow: true,
    ...overrides,
  };
}

/**
 * Curated smart text-box positions tailored precisely to each original copyright-free template.
 */
const CURATED_BOX_LAYOUTS: Record<string, () => TemplateTextBox[]> = {
  // 1. Approve vs. Reject (2 white panels on right half)
  'approve-reject': () => [
    makeBox('box-1', 'Writing boring documentation', 0.74, 0.25, {
      width: 0.44,
      fontSize: 40,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-2', 'Making memes in 10 seconds', 0.74, 0.75, {
      width: 0.44,
      fontSize: 40,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
  ],
  // 2. Two Red Buttons (2 angled white plates + bottom sweating hero)
  'two-buttons': () => [
    makeBox('box-1', 'Sleep early', 0.27, 0.17, {
      width: 0.28,
      fontSize: 32,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      rotation: -10,
      shadow: false,
    }),
    makeBox('box-2', 'One more video', 0.65, 0.12, {
      width: 0.28,
      fontSize: 30,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      rotation: -10,
      shadow: false,
    }),
    makeBox('box-3', 'ME AT 3 AM', 0.5, 0.89, {
      width: 0.82,
      fontSize: 46,
    }),
  ],
  // 3. Distracted Trio
  'distracted-trio': () => [
    makeBox('box-1', 'NEW SIDE PROJECT', 0.22, 0.78, { width: 0.34, fontSize: 34 }),
    makeBox('box-2', 'ME', 0.56, 0.62, { width: 0.22, fontSize: 38 }),
    makeBox('box-3', 'MY CURRENT TASKS', 0.83, 0.76, { width: 0.3, fontSize: 34 }),
  ],
  // 4. 4-Level Galaxy Brain (4 white panels on left half)
  'galaxy-brain': () => [
    makeBox('box-1', 'Reading the manual', 0.25, 0.125, {
      width: 0.44,
      fontSize: 32,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-2', 'Watching a tutorial', 0.25, 0.375, {
      width: 0.44,
      fontSize: 32,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-3', 'Pressing random buttons', 0.25, 0.625, {
      width: 0.44,
      fontSize: 32,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-4', 'It works on the first try', 0.25, 0.875, {
      width: 0.44,
      fontSize: 32,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
  ],
  // 5. Change My Mind (angled sign)
  'change-my-mind': () => [
    makeBox('box-1', 'Dark mode is objectively better', 0.61, 0.7, {
      width: 0.52,
      fontSize: 32,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      rotation: -5,
      shadow: false,
    }),
  ],
  // 6. Or Draw 25 Cards
  'draw-25': () => [
    makeBox('box-1', 'Close your 47 browser tabs\nor draw 25', 0.27, 0.45, {
      width: 0.28,
      fontSize: 26,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      rotation: -6,
      shadow: false,
    }),
    makeBox('box-2', 'ME', 0.74, 0.85, { width: 0.36, fontSize: 48 }),
  ],
  // 7. Trade Offer
  'trade-offer': () => [
    makeBox('box-1', 'COFFEE', 0.26, 0.34, { width: 0.38, fontSize: 36 }),
    makeBox('box-2', 'FUNCTIONING HUMAN', 0.74, 0.34, { width: 0.38, fontSize: 34 }),
  ],
  // 8. Everything Is Fine
  'everything-fine': () => [
    makeBox('box-1', '47 UNREAD NOTIFICATIONS', 0.5, 0.11, { width: 0.9, fontSize: 42 }),
    makeBox('box-2', 'THIS IS FINE', 0.5, 0.89, { width: 0.9, fontSize: 46 }),
  ],
  // 9. Always Has Been
  'always-has-been': () => [
    makeBox('box-1', 'WAIT, IT WAS ALL A MEME?', 0.34, 0.16, { width: 0.54, fontSize: 34 }),
    makeBox('box-2', 'ALWAYS HAS BEEN', 0.77, 0.18, { width: 0.4, fontSize: 34 }),
  ],
  // 10. Mega Stonks Chart
  'stonks-chart': () => [
    makeBox('box-1', 'MY FREE SIDE PROJECT GETS 100 USERS', 0.5, 0.12, { width: 0.9, fontSize: 36 }),
    makeBox('box-2', 'STONKS 📈', 0.68, 0.86, { width: 0.52, fontSize: 52, color: '#4ADE80' }),
  ],
  // 11. Absolute Masterpiece
  'absolute-masterpiece': () => [
    makeBox('box-1', 'WHEN THE CODE COMPILES FIRST TRY', 0.5, 0.11, { width: 0.9, fontSize: 40 }),
    makeBox('box-2', 'ABSOLUTE MASTERPIECE', 0.5, 0.89, { width: 0.9, fontSize: 48 }),
  ],
  // 12. Casual vs. Fancy
  'classy-upgrade': () => [
    makeBox('box-1', 'Googling the error message', 0.71, 0.25, {
      width: 0.48,
      fontSize: 38,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-2', 'Conducting independent technical research', 0.71, 0.75, {
      width: 0.48,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
  ],
  // 13. Buff Champ vs. Tiny Pup
  'buff-vs-tiny': () => [
    makeBox('box-1', 'ME IN MY HEAD', 0.25, 0.1, {
      width: 0.44,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      shadow: false,
    }),
    makeBox('box-2', 'ME IN REAL LIFE', 0.75, 0.1, {
      width: 0.44,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      shadow: false,
    }),
    makeBox('box-3', 'I will conquer everything today', 0.25, 0.9, {
      width: 0.44,
      fontSize: 28,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-4', 'pls no phone calls', 0.75, 0.9, {
      width: 0.44,
      fontSize: 28,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
  ],
  // 14. Panik / Kalm / Panik
  'panic-calm-panic': () => [
    makeBox('box-1', 'Cannot find my phone', 0.25, 0.17, {
      width: 0.44,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-2', 'It was in my hand', 0.25, 0.5, {
      width: 0.44,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-3', 'Battery is at 1%', 0.25, 0.83, {
      width: 0.44,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
  ],
  // 15. 4-Step Clown Mode
  'clown-steps': () => [
    makeBox('box-1', 'Just checking my phone for 2 mins', 0.25, 0.125, {
      width: 0.44,
      fontSize: 28,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-2', 'Just one more scroll', 0.25, 0.375, {
      width: 0.44,
      fontSize: 28,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-3', 'I still have plenty of time', 0.25, 0.625, {
      width: 0.44,
      fontSize: 28,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
    makeBox('box-4', 'It is now 4:00 AM', 0.25, 0.875, {
      width: 0.44,
      fontSize: 28,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      shadow: false,
    }),
  ],
  // 16. Boardroom Meeting
  'boardroom-pitch': () => [
    makeBox('box-1', 'How do we grow faster?', 0.5, 0.08, {
      width: 0.82,
      fontSize: 32,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      bgColor: '#ffffff',
      shadow: false,
    }),
    makeBox('box-2', 'More popups!', 0.19, 0.41, {
      width: 0.26,
      fontSize: 24,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      bgColor: '#ffffff',
      shadow: false,
    }),
    makeBox('box-3', 'Add AI buzzwords!', 0.5, 0.41, {
      width: 0.26,
      fontSize: 24,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      bgColor: '#ffffff',
      shadow: false,
    }),
    makeBox('box-4', 'Make it actually useful!', 0.81, 0.41, {
      width: 0.26,
      fontSize: 24,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      uppercase: false,
      bgColor: '#ffffff',
      shadow: false,
    }),
  ],
  // 17. Highway Exit Swerve
  'exit-ramp': () => [
    makeBox('box-1', 'Being productive', 0.31, 0.16, { width: 0.34, fontSize: 28 }),
    makeBox('box-2', 'Making memes', 0.69, 0.16, { width: 0.34, fontSize: 28 }),
    makeBox('box-3', 'ME', 0.63, 0.78, { width: 0.32, fontSize: 44 }),
  ],
  // 18. For The Better, Right?
  'four-panel-twist': () => [
    makeBox('box-1', 'I pushed straight to prod', 0.25, 0.43, { width: 0.44, fontSize: 28 }),
    makeBox('box-2', 'You tested it first, right?', 0.75, 0.43, { width: 0.44, fontSize: 28 }),
    makeBox('box-3', 'You tested it first, right?!', 0.75, 0.92, { width: 0.44, fontSize: 28 }),
  ],
  // 19. Epic Unity Handshake
  'epic-handshake': () => [
    makeBox('box-1', 'CATS', 0.2, 0.74, { width: 0.3, fontSize: 40 }),
    makeBox('box-2', 'DEVELOPERS', 0.8, 0.74, { width: 0.32, fontSize: 38 }),
    makeBox('box-3', 'SLEEPING ALL DAY', 0.5, 0.22, { width: 0.58, fontSize: 40 }),
  ],
  // 20. Yelling vs. Unbothered Cat
  'yelling-vs-cat': () => [
    makeBox('box-1', 'MY ALARM AT 7 AM', 0.25, 0.13, { width: 0.45, fontSize: 34 }),
    makeBox('box-2', 'ME STARING AT THE CEILING', 0.75, 0.13, { width: 0.45, fontSize: 32 }),
  ],
  // 21. Triple Hero Pointing
  'triple-pointing': () => [
    makeBox('box-1', 'FRONTEND', 0.2, 0.22, { width: 0.3, fontSize: 34 }),
    makeBox('box-2', 'BACKEND', 0.8, 0.22, { width: 0.3, fontSize: 34 }),
    makeBox('box-3', 'DEVOPS', 0.5, 0.9, { width: 0.34, fontSize: 36 }),
  ],
  // 22. Expectation vs. Reality
  'expectation-reality': () => [
    makeBox('box-1', 'EXPECTATION:\nPRODUCTIVE WEEKEND', 0.25, 0.14, { width: 0.44, fontSize: 32 }),
    makeBox('box-2', 'REALITY:\n4 HOURS OF MEMES', 0.75, 0.14, { width: 0.44, fontSize: 32 }),
  ],
  // 23. Breaking News Live
  'breaking-news': () => [
    makeBox('box-1', 'LOCAL HUMAN FINISHES TASK BEFORE DEADLINE', 0.5, 0.89, {
      width: 0.92,
      fontSize: 30,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      shadow: false,
    }),
    makeBox('box-2', 'SCIENTISTS BAFFLED', 0.72, 0.12, { width: 0.48, fontSize: 32 }),
  ],
  // 24. Awkward Side-Eye
  'side-eye-puppet': () => [
    makeBox('box-1', 'WHO BROKE THE COFFEE MACHINE?', 0.68, 0.25, {
      width: 0.48,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      shadow: false,
    }),
    makeBox('box-2', 'ME LOOKING AWAY SLOWLY', 0.68, 0.75, {
      width: 0.48,
      fontSize: 34,
      fontFamily: CLEAN_SANS_FONT,
      color: '#111827',
      strokeWidth: 0,
      shadow: false,
    }),
  ],
  // 25. Two Serious, One Goofy
  'three-dragons': () => [
    makeBox('box-1', 'FRIEND #1', 0.2, 0.14, { width: 0.28, fontSize: 34 }),
    makeBox('box-2', 'FRIEND #2', 0.5, 0.14, { width: 0.28, fontSize: 34 }),
    makeBox('box-3', 'ME', 0.8, 0.14, { width: 0.28, fontSize: 38, color: '#FACC15' }),
  ],
};

/**
 * Create smart default editable text boxes for any template
 */
export function createDefaultBoxesForTemplate(template: MemeTemplate): TemplateTextBox[] {
  const curated = CURATED_BOX_LAYOUTS[template.id];
  if (curated) {
    return curated();
  }

  const count = Math.max(2, Math.min(template.boxCount || 2, 5));
  if (count === 2) {
    return [
      makeBox('box-1', template.suggestedTop || 'TOP TEXT', 0.5, 0.11, { fontSize: 44 }),
      makeBox('box-2', template.suggestedBottom || 'BOTTOM TEXT', 0.5, 0.89, { fontSize: 44 }),
    ];
  }

  if (count === 3) {
    return [
      makeBox('box-1', template.suggestedTop || 'TEXT BOX 1', 0.5, 0.12, { fontSize: 40 }),
      makeBox('box-2', 'TEXT BOX 2', 0.5, 0.5, { fontSize: 40 }),
      makeBox('box-3', template.suggestedBottom || 'TEXT BOX 3', 0.5, 0.88, { fontSize: 40 }),
    ];
  }

  return Array.from({ length: count }, (_, idx) => {
    const y = (idx + 0.5) / count;
    const defaultLabel =
      idx === 0 && template.suggestedTop
        ? template.suggestedTop
        : idx === count - 1 && template.suggestedBottom
        ? template.suggestedBottom
        : `TEXT BOX ${idx + 1}`;
    return makeBox(`box-${idx + 1}`, defaultLabel, 0.5, y, { fontSize: 34 });
  });
}

/**
 * Create a brand-new blank text box when user clicks "+ Add Text Box"
 */
export function createExtraTextBox(index: number): TemplateTextBox {
  const offset = ((index % 5) - 2) * 0.06;
  return makeBox(
    `box-${Date.now()}-${index}`,
    `TEXT #${index + 1}`,
    0.5,
    Math.min(0.85, Math.max(0.15, 0.5 + offset)),
    {
      width: 0.65,
      fontSize: 40,
    }
  );
}

/**
 * Word-wrap multiline text (respecting explicit \n line breaks)
 */
function wrapMultilineText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }
    let current = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = `${current} ${words[i]}`;
      if (ctx.measureText(test).width > maxWidth) {
        lines.push(current);
        current = words[i];
      } else {
        current = test;
      }
    }
    lines.push(current);
  }
  return lines;
}

/**
 * Render an editable Meme Template + all draggable Text Boxes onto a canvas.
 * Returns bounding boxes for pointer hit-testing (click & drag).
 */
export function renderEditableTemplate(
  canvas: HTMLCanvasElement,
  imageUrl: string,
  fallbackWidth: number,
  fallbackHeight: number,
  boxes: TemplateTextBox[],
  selectedBoxId: string | null,
  showEditorGuides = true
): RenderedBoxBounds[] {
  const img = getLoadedImage(imageUrl);
  const natW = img?.naturalWidth || fallbackWidth || 800;
  const natH = img?.naturalHeight || fallbackHeight || 800;

  const maxDim = 960;
  const scale = Math.min(1, maxDim / Math.max(natW, natH));
  const targetW = Math.max(320, Math.round(natW * scale));
  const targetH = Math.max(240, Math.round(natH * scale));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return [];

  ctx.clearRect(0, 0, targetW, targetH);

  // 1. Draw template image
  if (img) {
    ctx.drawImage(img, 0, 0, targetW, targetH);
  } else {
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Loading meme template...', targetW / 2, targetH / 2);
  }

  const fontScale = targetW / 800;
  const boundsList: RenderedBoxBounds[] = [];

  // 2. Draw each editable text box
  for (const box of boxes) {
    const displayText = (box.uppercase ? box.text.toUpperCase() : box.text) || '';
    const cx = box.x * targetW;
    const cy = box.y * targetH;
    const maxBoxW = Math.max(80, box.width * targetW);
    const scaledFontSize = Math.max(12, Math.round(box.fontSize * fontScale));
    const lineHeight = scaledFontSize * 1.18;
    const rotationRad = (box.rotation * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotationRad);

    ctx.font = `900 ${scaledFontSize}px ${box.fontFamily}`;
    ctx.textAlign = box.align;
    ctx.textBaseline = 'middle';

    const lines = displayText.trim()
      ? wrapMultilineText(ctx, displayText, maxBoxW)
      : showEditorGuides
      ? ['(Empty text)']
      : [];

    const totalH = Math.max(lineHeight, lines.length * lineHeight);
    let measuredMaxLineW = 0;
    for (const l of lines) {
      measuredMaxLineW = Math.max(measuredMaxLineW, ctx.measureText(l).width);
    }
    const padX = Math.max(12, scaledFontSize * 0.35);
    const padY = Math.max(8, scaledFontSize * 0.22);
    const rectW = Math.max(Math.min(maxBoxW, measuredMaxLineW) + padX * 2, Math.min(maxBoxW, 120));
    const rectH = totalH + padY * 2;

    boundsList.push({
      id: box.id,
      cx,
      cy,
      w: rectW,
      h: rectH,
      rotationRad,
    });

    if (lines.length > 0 && displayText.trim()) {
      if (box.bgColor && box.bgColor !== 'none') {
        ctx.fillStyle = box.bgColor;
        const r = Math.max(6, scaledFontSize * 0.2);
        const rx = -rectW / 2;
        const ry = -rectH / 2;
        ctx.beginPath();
        ctx.roundRect(rx, ry, rectW, rectH, r);
        ctx.fill();
      }

      let textX = 0;
      if (box.align === 'left') textX = -rectW / 2 + padX;
      else if (box.align === 'right') textX = rectW / 2 - padX;

      if (box.shadow) {
        ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
        ctx.shadowBlur = Math.max(4, scaledFontSize * 0.16);
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 2;
      }

      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;
      const scaledStroke = box.strokeWidth * fontScale;

      const startY = -((lines.length - 1) * lineHeight) / 2;
      lines.forEach((line, i) => {
        const ly = startY + i * lineHeight;
        if (scaledStroke > 0.2) {
          ctx.strokeStyle = box.strokeColor;
          ctx.lineWidth = scaledStroke * 2;
          ctx.strokeText(line, textX, ly);
        }
        ctx.fillStyle = box.color;
        ctx.fillText(line, textX, ly);
      });
    }

    // 3. Draw editor selection frame (ONLY in interactive preview, NEVER on export)
    if (showEditorGuides && box.id === selectedBoxId) {
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([7, 5]);
      ctx.strokeRect(-rectW / 2 - 4, -rectH / 2 - 4, rectW + 8, rectH + 8);
      ctx.setLineDash([]);

      ctx.fillStyle = '#f59e0b';
      const corners = [
        [-rectW / 2 - 4, -rectH / 2 - 4],
        [rectW / 2 + 4, -rectH / 2 - 4],
        [-rectW / 2 - 4, rectH / 2 + 4],
        [rectW / 2 + 4, rectH / 2 + 4],
      ];
      for (const [hx, hy] of corners) {
        ctx.beginPath();
        ctx.arc(hx, hy, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  return boundsList;
}

/**
 * Hit-test pointer coordinates (in canvas pixel space) against rendered text boxes
 */
export function hitTestTextBox(
  canvasX: number,
  canvasY: number,
  boundsList: RenderedBoxBounds[]
): string | null {
  for (let i = boundsList.length - 1; i >= 0; i--) {
    const b = boundsList[i];
    const dx = canvasX - b.cx;
    const dy = canvasY - b.cy;
    const cos = Math.cos(-b.rotationRad);
    const sin = Math.sin(-b.rotationRad);
    const localX = dx * cos - dy * sin;
    const localY = dx * sin + dy * cos;

    if (
      Math.abs(localX) <= b.w / 2 + 10 &&
      Math.abs(localY) <= b.h / 2 + 10
    ) {
      return b.id;
    }
  }
  return null;
}

/**
 * Export edited meme template cleanly (without selection guides) as PNG or JPEG
 */
export async function exportEditedTemplateImage(
  imageUrl: string,
  templateName: string,
  fallbackWidth: number,
  fallbackHeight: number,
  boxes: TemplateTextBox[],
  format: 'png' | 'jpeg' = 'png'
): Promise<{ blob: Blob; filename: string; sizeBytes: number }> {
  await preloadImage(imageUrl);

  const offscreen = document.createElement('canvas');
  renderEditableTemplate(
    offscreen,
    imageUrl,
    fallbackWidth,
    fallbackHeight,
    boxes,
    null,
    false
  );

  const sanitized = (templateName || 'meme-template')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);

  const ext = format === 'jpeg' ? 'jpg' : 'png';
  const filename = `${sanitized || 'meme'}-${Date.now().toString().slice(-4)}.${ext}`;
  const mime = format === 'jpeg' ? 'image/jpeg' : 'image/png';

  return new Promise((resolve, reject) => {
    offscreen.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to export meme template image'));
          return;
        }
        triggerFileDownload(blob, filename);
        resolve({ blob, filename, sizeBytes: blob.size });
      },
      mime,
      0.95
    );
  });
}

/**
 * Copy edited meme template cleanly to clipboard
 */
export async function copyEditedTemplateToClipboard(
  imageUrl: string,
  fallbackWidth: number,
  fallbackHeight: number,
  boxes: TemplateTextBox[]
): Promise<void> {
  await preloadImage(imageUrl);
  const offscreen = document.createElement('canvas');
  renderEditableTemplate(
    offscreen,
    imageUrl,
    fallbackWidth,
    fallbackHeight,
    boxes,
    null,
    false
  );

  return new Promise((resolve, reject) => {
    offscreen.toBlob(async (blob) => {
      if (!blob) {
        reject(new Error('Failed to create clipboard image'));
        return;
      }
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        resolve();
      } catch (err) {
        reject(err);
      }
    }, 'image/png');
  });
}
