import { MemeConfig, MemePostConfig } from '../types/meme';
import { renderMemeFrame, getLoadedImage } from './canvasRenderer';
import { triggerFileDownload } from './gifExporter';

export const POST_WIDTH = 600;
export const POST_HEIGHT = 680;

/**
 * Text word wrapping helper
 */
function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  if (words.length === 0 || !text.trim()) return [];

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
 * Draw a rounded rectangle on Canvas
 */
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Render Social Tweet / Post Card Format
 */
function renderSocialTweet(
  ctx: CanvasRenderingContext2D,
  memeConfig: MemeConfig,
  postConfig: MemePostConfig
) {
  const isDark = postConfig.theme === 'dark';
  const bgColor = isDark ? '#0b0f19' : '#ffffff';
  const cardBorder = isDark ? '#1e293b' : '#e2e8f0';
  const textColor = isDark ? '#f8fafc' : '#0f172a';
  const subtextColor = isDark ? '#94a3b8' : '#64748b';

  // 1. Fill card background
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, POST_WIDTH, POST_HEIGHT);

  // Outer border
  ctx.strokeStyle = cardBorder;
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, POST_WIDTH - 2, POST_HEIGHT - 2);

  // 2. Author Header
  const avatarX = 24;
  const avatarY = 24;
  const avatarSize = 48;

  // Avatar Circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? '#1e293b' : '#e2e8f0';
  ctx.fill();
  ctx.strokeStyle = memeConfig.palette.primary;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Avatar Emoji / Initial
  ctx.font = '26px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(postConfig.authorAvatar || '⚡', avatarX + avatarSize / 2, avatarY + avatarSize / 2 + 2);
  ctx.restore();

  // Author Name & Handle
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  // Author Name
  ctx.font = "bold 17px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = textColor;
  const nameX = avatarX + avatarSize + 14;
  const nameY = avatarY + 3;
  ctx.fillText(postConfig.authorName || 'Meme Creator', nameX, nameY);

  const nameWidth = ctx.measureText(postConfig.authorName || 'Meme Creator').width;

  // Blue Verified Badge
  if (postConfig.badge === 'verified') {
    const badgeX = nameX + nameWidth + 6;
    ctx.beginPath();
    ctx.arc(badgeX + 7, nameY + 8, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✓', badgeX + 7, nameY + 8);
  }

  // Handle & Time
  ctx.textAlign = 'left';
  ctx.font = "14px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = subtextColor;
  ctx.fillText(
    `${postConfig.authorHandle || '@memelord'} • Just now`,
    nameX,
    nameY + 22
  );

  // 3. Post Body Text (The user's prompt or thought)
  ctx.font = "500 17px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = textColor;
  const postLines = wrapLines(ctx, postConfig.postText || memeConfig.prompt, POST_WIDTH - 48);

  const textStartY = avatarY + avatarSize + 16;
  const lineHeight = 24;
  postLines.forEach((line, index) => {
    ctx.fillText(line, 24, textStartY + index * lineHeight);
  });

  const textBlockHeight = postLines.length * lineHeight;

  // 4. Render Embedded Meme Visual
  const memeY = textStartY + textBlockHeight + 12;
  const memeW = POST_WIDTH - 48;
  const memeH = 360;

  // Create sub-canvas for the meme frame
  const offscreen = document.createElement('canvas');
  offscreen.width = 480;
  offscreen.height = 480;
  const offCtx = offscreen.getContext('2d');
  if (offCtx) {
    renderMemeFrame(offCtx, memeConfig, 0.4); // Frozen at dynamic peak frame
  }

  // Draw rounded card container for the meme visual
  ctx.save();
  roundRect(ctx, 24, memeY, memeW, memeH, 14);
  ctx.clip();
  ctx.drawImage(offscreen, 0, 0, 480, 480, 24, memeY, memeW, memeH);
  ctx.restore();

  // Border around image
  ctx.save();
  roundRect(ctx, 24, memeY, memeW, memeH, 14);
  ctx.strokeStyle = cardBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // 5. Social Metrics Bar (Likes, Retweets, Comments)
  const footerY = memeY + memeH + 14;
  ctx.font = "13px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = subtextColor;

  const metrics = [
    `💬 1,428`,
    `🔁 ${postConfig.repostsCount || '14.2K'}`,
    `❤️ ${postConfig.likesCount || '89.5K'}`,
    `📊 420K`,
  ];

  const spacing = (POST_WIDTH - 48) / metrics.length;
  metrics.forEach((metric, idx) => {
    ctx.fillText(metric, 28 + idx * spacing, footerY);
  });
}

/**
 * Render Modern Reddit / Instagram Style Top-Banner Card
 */
function renderModernBanner(
  ctx: CanvasRenderingContext2D,
  memeConfig: MemeConfig,
  postConfig: MemePostConfig
) {
  const isDark = postConfig.theme === 'dark';
  ctx.fillStyle = isDark ? '#0f172a' : '#f8fafc';
  ctx.fillRect(0, 0, POST_WIDTH, POST_HEIGHT);

  // Top Title Banner
  ctx.fillStyle = isDark ? '#1e293b' : '#ffffff';
  ctx.fillRect(0, 0, POST_WIDTH, 140);
  ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, POST_WIDTH, 140);

  // Channel tag
  ctx.fillStyle = memeConfig.palette.primary;
  ctx.font = "bold 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillText(`r/memes • Posted by ${postConfig.authorHandle || 'u/memegod'}`, 24, 28);

  // Bold Headline
  ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
  ctx.font = "800 22px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  const lines = wrapLines(ctx, postConfig.postText || memeConfig.prompt, POST_WIDTH - 48);
  lines.slice(0, 3).forEach((line, i) => {
    ctx.fillText(line, 24, 58 + i * 28);
  });

  // Meme Visual
  const offscreen = document.createElement('canvas');
  offscreen.width = 480;
  offscreen.height = 480;
  const offCtx = offscreen.getContext('2d');
  if (offCtx) {
    renderMemeFrame(offCtx, memeConfig, 0.35);
  }

  const memeY = 150;
  const memeW = POST_WIDTH - 32;
  const memeH = 460;

  ctx.save();
  roundRect(ctx, 16, memeY, memeW, memeH, 12);
  ctx.clip();
  ctx.drawImage(offscreen, 0, 0, 480, 480, 16, memeY, memeW, memeH);
  ctx.restore();

  // Footer bar
  ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText(`⬆️ ${postConfig.likesCount || '24.8k'} Upvotes • 💬 482 Comments • ↗️ Share`, 24, 645);
}

/**
 * Render Breaking News Meme Format
 */
function renderBreakingNews(
  ctx: CanvasRenderingContext2D,
  memeConfig: MemeConfig,
  postConfig: MemePostConfig
) {
  // Render full-bleed meme background
  const offscreen = document.createElement('canvas');
  offscreen.width = 480;
  offscreen.height = 480;
  const offCtx = offscreen.getContext('2d');
  if (offCtx) {
    renderMemeFrame(offCtx, memeConfig, 0.4);
  }

  ctx.drawImage(offscreen, 0, 0, 480, 480, 0, 0, POST_WIDTH, POST_HEIGHT - 120);

  // Top LIVE bug
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(20, 20, 75, 28);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('● LIVE', 57, 34);

  // Channel Watermark
  ctx.textAlign = 'right';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.fillText('MEME 24/7 NEWS', POST_WIDTH - 24, 34);

  // Lower-Third Breaking News Bar
  const tickerY = POST_HEIGHT - 120;

  // Red Breaking News Header
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, tickerY, POST_WIDTH, 42);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.font = "900 20px 'Anton', Impact, sans-serif";
  ctx.fillText('⚡ BREAKING NEWS', 24, tickerY + 28);

  // Yellow live clock bug
  ctx.fillStyle = '#facc15';
  ctx.fillRect(POST_WIDTH - 120, tickerY, 120, 42);
  ctx.fillStyle = '#000000';
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('23:05 LIVE', POST_WIDTH - 60, tickerY + 26);

  // Yellow / Black Ticker
  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, tickerY + 42, POST_WIDTH, 78);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#ffffff';
  ctx.font = "bold 18px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

  const headline = postConfig.breakingHeadline || postConfig.postText || memeConfig.prompt;
  const lines = wrapLines(ctx, headline.toUpperCase(), POST_WIDTH - 48);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, 24, tickerY + 52 + i * 24);
  });
}

/**
 * Render Classic Image Macro Meme Format (600x680)
 */
function renderClassicMacro(
  ctx: CanvasRenderingContext2D,
  memeConfig: MemeConfig
) {
  // If using a full Meme Template image, render directly at native crisp resolution with proper aspect ratio
  if (
    memeConfig.subjectType === 'image' &&
    memeConfig.customImageUrl &&
    memeConfig.imageCrop === 'template'
  ) {
    const loadedImg = getLoadedImage(memeConfig.customImageUrl);
    if (loadedImg) {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, POST_WIDTH, POST_HEIGHT);

      const natW = loadedImg.naturalWidth || POST_WIDTH;
      const natH = loadedImg.naturalHeight || POST_HEIGHT;

      // Ambient blurred cover backdrop
      ctx.save();
      const coverScale = Math.max(POST_WIDTH / natW, POST_HEIGHT / natH) * 1.05;
      const coverW = natW * coverScale;
      const coverH = natH * coverScale;
      ctx.globalAlpha = 0.28;
      ctx.drawImage(
        loadedImg,
        (POST_WIDTH - coverW) / 2,
        (POST_HEIGHT - coverH) / 2,
        coverW,
        coverH
      );
      ctx.restore();

      // Fit full template crisply without distortion or cropping
      const fitScale = Math.min(POST_WIDTH / natW, POST_HEIGHT / natH);
      const drawW = natW * fitScale;
      const drawH = natH * fitScale;
      ctx.drawImage(
        loadedImg,
        (POST_WIDTH - drawW) / 2,
        (POST_HEIGHT - drawH) / 2,
        drawW,
        drawH
      );

      // Draw crisp Impact/Anton meme captions
      const drawPostCaption = (text: string, y: number, position: 'top' | 'bottom' | 'center') => {
        if (!text || !text.trim()) return;
        const maxWidth = POST_WIDTH - 48;
        let fontSize = Math.round(48 * (memeConfig.fontSize || 1));
        const fontFamily = memeConfig.fontFamily || "'Anton', 'Impact', sans-serif";

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = position === 'top' ? 'top' : position === 'bottom' ? 'bottom' : 'middle';
        ctx.font = `900 ${fontSize}px ${fontFamily}`;
        let lines = wrapLines(ctx, text.trim(), maxWidth);
        if (lines.length > 2) {
          fontSize = Math.round(36 * (memeConfig.fontSize || 1));
          ctx.font = `900 ${fontSize}px ${fontFamily}`;
          lines = wrapLines(ctx, text.trim(), maxWidth);
        }
        const lineHeight = fontSize * 1.15;
        const totalH = lines.length * lineHeight;
        let startY = y;
        if (position === 'bottom') startY = y - totalH + lineHeight;
        else if (position === 'center') startY = y - totalH / 2 + lineHeight / 2;

        ctx.lineJoin = 'miter';
        ctx.miterLimit = 2;
        ctx.lineWidth = Math.max(4, memeConfig.strokeWidth || fontSize * 0.18);
        ctx.strokeStyle = memeConfig.strokeColor || '#000000';
        ctx.fillStyle = memeConfig.textColor || '#FFFFFF';
        ctx.shadowColor = 'rgba(0,0,0,0.75)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 3;

        lines.forEach((line, idx) => {
          const ly = startY + idx * lineHeight;
          ctx.strokeText(line, POST_WIDTH / 2, ly);
          ctx.strokeText(line, POST_WIDTH / 2, ly);
          ctx.fillText(line, POST_WIDTH / 2, ly);
        });
        ctx.restore();
      };

      drawPostCaption(memeConfig.topCaption, 24, 'top');
      if (memeConfig.middleCaption) {
        drawPostCaption(memeConfig.middleCaption, POST_HEIGHT / 2, 'center');
      }
      drawPostCaption(memeConfig.bottomCaption, POST_HEIGHT - 24, 'bottom');
      return;
    }
  }

  const offscreen = document.createElement('canvas');
  offscreen.width = 480;
  offscreen.height = 480;
  const offCtx = offscreen.getContext('2d');
  if (offCtx) {
    renderMemeFrame(offCtx, memeConfig, 0.4);
  }

  // Draw full square
  ctx.drawImage(offscreen, 0, 0, 480, 480, 0, 0, POST_WIDTH, POST_HEIGHT);
}

/**
 * Render Two-Panel Split Reaction Card ("Me at 9:00 AM" vs "Me at 9:05 AM")
 */
function renderTwoPanel(
  ctx: CanvasRenderingContext2D,
  memeConfig: MemeConfig,
  postConfig: MemePostConfig
) {
  const isDark = postConfig.theme === 'dark';
  ctx.fillStyle = isDark ? '#090d16' : '#ffffff';
  ctx.fillRect(0, 0, POST_WIDTH, POST_HEIGHT);

  // Top Title
  ctx.fillStyle = isDark ? '#ffffff' : '#090d16';
  ctx.font = "800 22px 'Anton', Impact, sans-serif";
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(postConfig.postText || 'EXPECTATION VS REALITY', POST_WIDTH / 2, 20);

  const panelH = 260;
  const panelW = POST_WIDTH - 40;

  // Panel 1: Top
  const p1Y = 60;
  ctx.save();
  roundRect(ctx, 20, p1Y, panelW, panelH, 12);
  ctx.fillStyle = '#1e293b';
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Panel 1 Visual
  ctx.font = '80px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(postConfig.panel1Emoji || '😎', POST_WIDTH / 2, p1Y + panelH / 2 - 15);

  // Panel 1 Label
  ctx.font = "900 20px 'Anton', Impact, sans-serif";
  ctx.fillStyle = '#ffffff';
  ctx.fillText(postConfig.panel1Title || 'ME AT 9:00 AM READY TO WORK', POST_WIDTH / 2, p1Y + panelH - 35);
  ctx.restore();

  // Panel 2: Bottom
  const p2Y = p1Y + panelH + 20;
  ctx.save();
  roundRect(ctx, 20, p2Y, panelW, panelH, 12);
  ctx.fillStyle = '#260c04';
  ctx.fill();
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Panel 2 Visual
  ctx.font = '80px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(postConfig.panel2Emoji || memeConfig.emoji || '🫠', POST_WIDTH / 2, p2Y + panelH / 2 - 15);

  // Panel 2 Label
  ctx.font = "900 20px 'Anton', Impact, sans-serif";
  ctx.fillStyle = '#ffffff';
  ctx.fillText(postConfig.panel2Title || 'ME AT 9:05 AM AFTER OPENING SLACK', POST_WIDTH / 2, p2Y + panelH - 35);
  ctx.restore();
}

/**
 * Main Master Renderer for Meme Posts
 */
export function renderMemePost(
  canvas: HTMLCanvasElement,
  memeConfig: MemeConfig,
  postConfig: MemePostConfig
) {
  canvas.width = POST_WIDTH;
  canvas.height = POST_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  switch (postConfig.format) {
    case 'social_tweet':
      renderSocialTweet(ctx, memeConfig, postConfig);
      break;
    case 'modern_banner':
      renderModernBanner(ctx, memeConfig, postConfig);
      break;
    case 'breaking_news':
      renderBreakingNews(ctx, memeConfig, postConfig);
      break;
    case 'classic_macro':
      renderClassicMacro(ctx, memeConfig);
      break;
    case 'two_panel':
      renderTwoPanel(ctx, memeConfig, postConfig);
      break;
    default:
      renderSocialTweet(ctx, memeConfig, postConfig);
  }
}

/**
 * Download static Meme Post Image helper
 */
export async function downloadMemePostImage(
  canvas: HTMLCanvasElement,
  prompt: string,
  format: 'png' | 'jpeg' = 'png'
): Promise<{ blob: Blob; filename: string; sizeBytes: number }> {
  const sanitized = (prompt || 'meme-post')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);

  const filename = `${sanitized || 'meme'}-post-${Date.now().toString().slice(-4)}.${format}`;
  const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to create meme image blob'));
          return;
        }
        triggerFileDownload(blob, filename);
        resolve({ blob, filename, sizeBytes: blob.size });
      },
      mimeType,
      0.95
    );
  });
}
