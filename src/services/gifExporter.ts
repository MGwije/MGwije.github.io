import { GIFEncoder as namedGIFEncoder, quantize as namedQuantize, applyPalette as namedApplyPalette } from 'gifenc';
import * as allGifenc from 'gifenc';
import { MemeConfig, ExportProgress } from '../types/meme';
import { CANVAS_SIZE, renderMemeFrame, DEFAULT_DURATION_SECONDS, preloadImage } from './canvasRenderer';

// Robust cross-environment resolver for gifenc exports
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const gifencObj = allGifenc as any;
export const GIFEncoder =
  namedGIFEncoder ||
  gifencObj.GIFEncoder ||
  (typeof gifencObj.default === 'function' ? gifencObj.default : gifencObj.default?.GIFEncoder);

export const quantize =
  namedQuantize ||
  gifencObj.quantize ||
  gifencObj.default?.quantize;

export const applyPalette =
  namedApplyPalette ||
  gifencObj.applyPalette ||
  gifencObj.default?.applyPalette;

/**
 * Trigger browser file download helper
 */
export function triggerFileDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/**
 * Format bytes to readable string (e.g. 1.2 MB)
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Clean filename from prompt
 */
export function generateFilename(prompt: string, extension: 'gif' | 'webm' | 'png'): string {
  const sanitized = (prompt || 'animated-meme')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return `${sanitized || 'meme'}-${Date.now().toString().slice(-4)}.${extension}`;
}

/**
 * Export current canvas frame as a PNG sticker
 */
export async function exportFrameToPng(
  canvas: HTMLCanvasElement,
  prompt: string
): Promise<{ blob: Blob; filename: string; sizeBytes: number }> {
  const filename = generateFilename(prompt, 'png');
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Failed to convert canvas to PNG blob'));
        return;
      }
      resolve({ blob, filename, sizeBytes: blob.size });
    }, 'image/png');
  });
}

/**
 * Export animated GIF in browser
 */
export async function exportMemeToGif(
  config: MemeConfig,
  onProgress?: (progress: ExportProgress) => void
): Promise<{ blob: Blob; filename: string; sizeBytes: number }> {
  const totalFrames = 40; // 40 frames over 2.5s = 16fps (smooth animation while keeping file size strictly < 2MB)
  const frameDelay = Math.round((DEFAULT_DURATION_SECONDS / totalFrames) * 1000); // ~63ms

  const offscreen = document.createElement('canvas');
  offscreen.width = CANVAS_SIZE;
  offscreen.height = CANVAS_SIZE;
  const ctx = offscreen.getContext('2d', { willReadFrequently: true });

  if (!ctx) {
    throw new Error('Failed to create offscreen 2D canvas context');
  }

  const gif = GIFEncoder();
  const filename = generateFilename(config.prompt || config.topCaption, 'gif');

  onProgress?.({
    status: 'rendering',
    percent: 0,
    stage: 'Preparing animation frames...',
  });

  if (config.customImageUrl) {
    await preloadImage(config.customImageUrl);
  }

  for (let f = 0; f < totalFrames; f++) {
    const t = f / totalFrames;
    renderMemeFrame(ctx, config, t);

    const imgData = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    // Quantize 128 colors using rgb565 for crisp palette and lightweight file size (< 2MB)
    const palette = quantize(imgData.data, 128, { format: 'rgb565' });
    const index = applyPalette(imgData.data, palette, 'rgb565');

    gif.writeFrame(index, CANVAS_SIZE, CANVAS_SIZE, {
      palette,
      delay: frameDelay,
    });

    const percent = Math.round(((f + 1) / totalFrames) * 90);
    onProgress?.({
      status: 'rendering',
      percent,
      stage: `Rendering & encoding frame ${f + 1} of ${totalFrames}...`,
    });

    // Yield control to UI every 2 frames for smooth animation progress update
    if (f % 2 === 0) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  onProgress?.({
    status: 'encoding',
    percent: 95,
    stage: 'Finalizing GIF compression...',
  });

  await new Promise((resolve) => setTimeout(resolve, 30));
  gif.finish();

  const bytes = gif.bytes();
  const blob = new Blob([bytes as BlobPart], { type: 'image/gif' });

  onProgress?.({
    status: 'completed',
    percent: 100,
    stage: 'GIF generated successfully!',
    fileBlob: blob,
    fileName: filename,
    fileSizeBytes: blob.size,
    format: 'gif',
  });

  return { blob, filename, sizeBytes: blob.size };
}

/**
 * Export animated WebM video using browser MediaRecorder
 */
export async function exportMemeToWebm(
  config: MemeConfig,
  onProgress?: (progress: ExportProgress) => void
): Promise<{ blob: Blob; filename: string; sizeBytes: number }> {
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Could not get 2D canvas context for WebM export');
  }

  if (config.customImageUrl) {
    await preloadImage(config.customImageUrl);
  }

  const filename = generateFilename(config.prompt || config.topCaption, 'webm');
  const stream = canvas.captureStream(30);

  // Check supported mime types
  let mimeType = 'video/webm;codecs=vp9';
  if (!MediaRecorder.isTypeSupported(mimeType)) {
    mimeType = 'video/webm';
  }

  const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 2500000 });
  const recordedChunks: Blob[] = [];

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) {
      recordedChunks.push(e.data);
    }
  };

  onProgress?.({
    status: 'rendering',
    percent: 0,
    stage: 'Recording WebM video clip...',
  });

  return new Promise((resolve, reject) => {
    recorder.onerror = (e) => {
      reject(e);
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'video/webm' });
      onProgress?.({
        status: 'completed',
        percent: 100,
        stage: 'WebM video generated successfully!',
        fileBlob: blob,
        fileName: filename,
        fileSizeBytes: blob.size,
        format: 'webm',
      });
      resolve({ blob, filename, sizeBytes: blob.size });
    };

    recorder.start(100);

    const startTime = performance.now();
    const durationMs = DEFAULT_DURATION_SECONDS * 1000;

    function renderLoop(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(1.0, elapsed / durationMs);
      const t = progress % 1.0;

      if (ctx) {
        renderMemeFrame(ctx, config, t);
      }

      onProgress?.({
        status: 'rendering',
        percent: Math.round(progress * 90),
        stage: `Capturing video frames (${Math.round(progress * 100)}%)...`,
      });

      if (elapsed < durationMs) {
        requestAnimationFrame(renderLoop);
      } else {
        recorder.stop();
      }
    }

    requestAnimationFrame(renderLoop);
  });
}
