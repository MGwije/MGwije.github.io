import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Download,
  Video,
  Check,
  AlertCircle,
  Copy,
  Loader2,
  Sparkles,
  Image as ImageIcon,
  Bookmark,
} from 'lucide-react';
import { MemeConfig, ExportProgress } from '../types/meme';
import {
  CANVAS_SIZE,
  renderMemeFrame,
  DEFAULT_DURATION_SECONDS,
  TOTAL_LOOP_FRAMES,
  preloadImage,
} from '../services/canvasRenderer';
import {
  exportMemeToGif,
  exportMemeToWebm,
  exportFrameToPng,
  triggerFileDownload,
  formatBytes,
} from '../services/gifExporter';
import { saveMemeToStorage } from '../services/historyStorage';

interface CanvasPreviewProps {
  config: MemeConfig;
  onExportSuccess?: (result: { blob: Blob; filename: string; sizeBytes: number; format: 'gif' | 'webm' | 'png' }) => void;
  onMemeSaved?: () => void;
}

export const CanvasPreview: React.FC<CanvasPreviewProps> = ({ config, onExportSuccess, onMemeSaved }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentFrame, setCurrentFrame] = useState<number>(0);
  const [exportProgress, setExportProgress] = useState<ExportProgress>({
    status: 'idle',
    percent: 0,
    stage: '',
  });
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);

  const animFrameId = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());
  const loopTimeRef = useRef<number>(0); // in seconds, from 0 to 2.5

  // Render a specific normalized frame t (0 to 1)
  const drawFrame = useCallback(
    (t: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      renderMemeFrame(ctx, config, t);
    },
    [config]
  );

  // Main playback animation loop
  useEffect(() => {
    let active = true;

    const tick = (now: number) => {
      if (!active) return;

      if (isPlaying) {
        const deltaMs = now - lastTimeRef.current;
        lastTimeRef.current = now;

        // Apply speed modifier to time progression
        const speed = config.speed || 1.0;
        const deltaSec = (deltaMs / 1000) * speed;

        loopTimeRef.current = (loopTimeRef.current + deltaSec) % DEFAULT_DURATION_SECONDS;
        const t = loopTimeRef.current / DEFAULT_DURATION_SECONDS;
        const frameIndex = Math.floor(t * TOTAL_LOOP_FRAMES);

        setCurrentFrame(frameIndex);
        drawFrame(t);
      } else {
        lastTimeRef.current = now;
      }

      animFrameId.current = requestAnimationFrame(tick);
    };

    lastTimeRef.current = performance.now();
    animFrameId.current = requestAnimationFrame(tick);

    return () => {
      active = false;
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
      }
    };
  }, [isPlaying, config.speed, drawFrame]);

  // Redraw when config changes even if paused
  useEffect(() => {
    const t = currentFrame / TOTAL_LOOP_FRAMES;
    drawFrame(t);
  }, [config, currentFrame, drawFrame]);

  // Preload custom image and trigger immediate redraw on load
  useEffect(() => {
    if (!config.customImageUrl) return;
    let cancelled = false;
    preloadImage(config.customImageUrl).then((img) => {
      if (!cancelled && img) {
        drawFrame(currentFrame / TOTAL_LOOP_FRAMES);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [config.customImageUrl, drawFrame, currentFrame]);

  // Scrubbing handler
  const handleScrub = (frame: number) => {
    setIsPlaying(false);
    setCurrentFrame(frame);
    const t = frame / TOTAL_LOOP_FRAMES;
    loopTimeRef.current = t * DEFAULT_DURATION_SECONDS;
    drawFrame(t);
  };

  const handleReset = () => {
    setCurrentFrame(0);
    loopTimeRef.current = 0;
    lastTimeRef.current = performance.now();
    drawFrame(0);
  };

  // Export to GIF
  const handleDownloadGif = async () => {
    if (exportProgress.status === 'rendering' || exportProgress.status === 'encoding') return;

    try {
      setExportProgress({ status: 'rendering', percent: 0, stage: 'Starting GIF export...' });
      const result = await exportMemeToGif(config, (prog) => {
        setExportProgress(prog);
      });

      triggerFileDownload(result.blob, result.filename);
      onExportSuccess?.({
        blob: result.blob,
        filename: result.filename,
        sizeBytes: result.sizeBytes,
        format: 'gif',
      });

      setTimeout(() => {
        setExportProgress({ status: 'idle', percent: 0, stage: '' });
      }, 3500);
    } catch (err) {
      console.error('Failed to export GIF:', err);
      setExportProgress({
        status: 'error',
        percent: 0,
        stage: 'Failed to create GIF',
        error: String(err),
      });
    }
  };

  // Export to WebM
  const handleDownloadWebm = async () => {
    if (exportProgress.status === 'rendering' || exportProgress.status === 'encoding') return;

    try {
      setExportProgress({ status: 'rendering', percent: 0, stage: 'Recording WebM clip...' });
      const result = await exportMemeToWebm(config, (prog) => {
        setExportProgress(prog);
      });

      triggerFileDownload(result.blob, result.filename);
      onExportSuccess?.({
        blob: result.blob,
        filename: result.filename,
        sizeBytes: result.sizeBytes,
        format: 'webm',
      });

      setTimeout(() => {
        setExportProgress({ status: 'idle', percent: 0, stage: '' });
      }, 3500);
    } catch (err) {
      console.error('Failed to export WebM:', err);
      setExportProgress({
        status: 'error',
        percent: 0,
        stage: 'Failed to record WebM',
        error: String(err),
      });
    }
  };

  // Export current frame to PNG sticker
  const handleDownloadPng = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const result = await exportFrameToPng(canvas, config.prompt || config.topCaption);
      triggerFileDownload(result.blob, result.filename);
      onExportSuccess?.({
        blob: result.blob,
        filename: result.filename,
        sizeBytes: result.sizeBytes,
        format: 'png',
      });
    } catch (err) {
      console.error('Failed to export PNG:', err);
    }
  };

  // Save meme configuration to local storage
  const handleSaveMeme = () => {
    saveMemeToStorage(config);
    setCopiedNotification('Saved to My Memes library!');
    onMemeSaved?.();
    setTimeout(() => setCopiedNotification(null), 2500);
  };

  // Copy current canvas snapshot to clipboard as image/png
  const handleCopySnapshot = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob }),
        ]);
        setCopiedNotification('Frame copied to clipboard!');
        setTimeout(() => setCopiedNotification(null), 2500);
      });
    } catch (err) {
      console.warn('Clipboard write failed:', err);
    }
  };

  const isExporting = exportProgress.status === 'rendering' || exportProgress.status === 'encoding';

  return (
    <div className="flex flex-col items-center w-full max-w-[520px] mx-auto">
      {/* Canvas Container with Frame */}
      <div className="relative group w-full aspect-square max-w-[480px] rounded-2xl overflow-hidden bg-slate-950 border-2 border-slate-700/80 shadow-2xl shadow-purple-900/30 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          className="w-full h-full object-contain block"
        />

        {/* Live Loop Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/70 text-[11px] font-semibold text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>2.5s Loop</span>
          <span className="text-slate-500">•</span>
          <span className="text-slate-400">480×480</span>
        </div>

        {/* Exporting Overlay */}
        {isExporting && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-20">
            <div className="w-16 h-16 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center mb-4">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
            </div>
            <h4 className="text-lg font-bold text-white mb-1">
              {exportProgress.status === 'encoding' ? 'Compressing...' : 'Rendering Loop...'}
            </h4>
            <p className="text-xs text-slate-300 mb-4 max-w-xs">{exportProgress.stage}</p>

            {/* Progress Bar */}
            <div className="w-full max-w-xs bg-slate-800 rounded-full h-2.5 overflow-hidden border border-slate-700">
              <div
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 h-full rounded-full transition-all duration-150"
                style={{ width: `${exportProgress.percent}%` }}
              />
            </div>
            <span className="text-xs font-mono text-purple-300 mt-2 font-bold">
              {exportProgress.percent}%
            </span>
          </div>
        )}

        {/* Copied / Saved Notification Toast */}
        {copiedNotification && (
          <div className="absolute bottom-4 inset-x-4 mx-auto max-w-xs bg-emerald-900/90 border border-emerald-500/60 text-emerald-200 text-xs font-bold py-2 px-3 rounded-xl flex items-center justify-center gap-2 shadow-lg backdrop-blur-md animate-fade-in z-30">
            <Check className="w-4 h-4 text-emerald-300" />
            <span>{copiedNotification}</span>
          </div>
        )}
      </div>

      {/* Scrubber & Playback Controls Bar */}
      <div className="w-full max-w-[480px] mt-3.5 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 shadow-sm dark:shadow-none flex flex-col gap-2">
        {/* Timeline Slider */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white transition-colors active:scale-95 cursor-pointer"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 transition-colors active:scale-95 cursor-pointer"
            title="Replay from start"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <input
            type="range"
            min={0}
            max={TOTAL_LOOP_FRAMES - 1}
            value={currentFrame}
            onChange={(e) => handleScrub(Number(e.target.value))}
            className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"
          />

          <div className="text-[11px] font-mono text-slate-600 dark:text-slate-400 font-semibold shrink-0 w-20 text-right">
            {((currentFrame / TOTAL_LOOP_FRAMES) * DEFAULT_DURATION_SECONDS).toFixed(2)}s / 2.5s
          </div>
        </div>
      </div>

      {/* Export Action Buttons Underneath */}
      <div className="w-full max-w-[480px] grid grid-cols-2 gap-2.5 mt-3">
        {/* Primary Download GIF Button */}
        <button
          type="button"
          onClick={handleDownloadGif}
          disabled={isExporting}
          className="relative group flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-bold shadow-lg shadow-purple-600/30 transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <Download className="w-4 h-4 text-white group-hover:-translate-y-0.5 transition-transform" />
          <div className="flex flex-col text-left">
            <span className="leading-tight">Download GIF</span>
            <span className="text-[10px] text-purple-100 dark:text-purple-200 font-normal">Loopable • &lt; 2MB</span>
          </div>
        </button>

        {/* Download WebM Video */}
        <button
          type="button"
          onClick={handleDownloadWebm}
          disabled={isExporting}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 text-sm font-bold border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 shadow-sm dark:shadow-none transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <Video className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          <div className="flex flex-col text-left">
            <span className="leading-tight">Download Video</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">.WebM Clip</span>
          </div>
        </button>
      </div>

      {/* Secondary Row: PNG Sticker, Save to My Memes, Copy Image */}
      <div className="w-full max-w-[480px] grid grid-cols-3 gap-2 mt-2">
        <button
          type="button"
          onClick={handleDownloadPng}
          className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
          title="Download the current frozen frame as a transparent/crisp PNG sticker"
        >
          <ImageIcon className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
          <span className="truncate">PNG Sticker</span>
        </button>

        <button
          type="button"
          onClick={handleCopySnapshot}
          className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold transition-colors cursor-pointer"
          title="Copy current frame image to clipboard for Discord/Slack"
        >
          <Copy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
          <span className="truncate">Copy Image</span>
        </button>

        <button
          type="button"
          onClick={handleSaveMeme}
          className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/60 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/40 text-xs font-semibold transition-colors cursor-pointer"
          title="Save this custom meme recipe to your local history"
        >
          <Bookmark className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          <span className="truncate">Save Meme</span>
        </button>
      </div>

      {/* Secondary Quick Action: Copy Frame Snapshot */}
      <div className="w-full max-w-[480px] flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mt-2 px-1">
        <button
          type="button"
          onClick={handleCopySnapshot}
          className="flex items-center gap-1.5 hover:text-purple-700 dark:hover:text-purple-300 transition-colors cursor-pointer"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>Copy current frame image</span>
        </button>

        <span className="text-[11px] text-slate-500 font-mono">
          Frame {currentFrame + 1} of {TOTAL_LOOP_FRAMES}
        </span>
      </div>

      {/* Status banner when complete or error */}
      {exportProgress.status === 'completed' && (
        <div className="w-full max-w-[480px] mt-2 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="flex-1 truncate">
            Downloaded <strong className="text-emerald-950 dark:text-white">{exportProgress.fileName}</strong>{' '}
            ({formatBytes(exportProgress.fileSizeBytes || 0)})
          </span>
        </div>
      )}

      {exportProgress.status === 'error' && (
        <div className="w-full max-w-[480px] mt-2 p-2.5 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-300 dark:border-red-500/40 text-red-800 dark:text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
          <span>{exportProgress.error || 'Export failed. Please try again.'}</span>
        </div>
      )}
    </div>
  );
};
