import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  Download,
  Copy,
  Check,
  Sparkles,
  Share2,
  Tv,
  Newspaper,
  Twitter,
  Image as ImageIcon,
  Columns,
  User,
  AtSign,
} from 'lucide-react';
import { MemeConfig, MemePostConfig, MemePostFormat } from '../types/meme';
import { renderMemePost, downloadMemePostImage, POST_WIDTH, POST_HEIGHT } from '../services/memePostRenderer';
import { preloadImage } from '../services/canvasRenderer';
import { formatBytes } from '../services/gifExporter';

interface MemePostStudioProps {
  memeConfig: MemeConfig;
  onExportSuccess?: (result: { blob: Blob; filename: string; sizeBytes: number; format: 'png' | 'gif' | 'webm' }) => void;
  onUpdateCaptions?: (top: string, bottom: string) => void;
}

const POST_FORMATS: { id: MemePostFormat; label: string; icon: React.ElementType; desc: string }[] = [
  { id: 'social_tweet', label: 'Social Tweet', icon: Twitter, desc: 'Verified viral tweet card' },
  { id: 'modern_banner', label: 'Reddit / Insta Banner', icon: Newspaper, desc: 'Top caption header bar' },
  { id: 'breaking_news', label: 'Breaking News', icon: Tv, desc: 'Live lower-third news ticker' },
  { id: 'classic_macro', label: 'Classic Macro', icon: ImageIcon, desc: 'Pure full-bleed meme square' },
  { id: 'two_panel', label: 'Two-Panel Reaction', icon: Columns, desc: 'Expectation vs Reality comparison' },
];

export const MemePostStudio: React.FC<MemePostStudioProps> = ({
  memeConfig,
  onExportSuccess,
  onUpdateCaptions,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [copiedNotification, setCopiedNotification] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // Meme Post Configuration
  const [postConfig, setPostConfig] = useState<MemePostConfig>({
    format: 'social_tweet',
    authorName: 'Meme Creator',
    authorHandle: '@memelord',
    authorAvatar: memeConfig.emoji || '⚡',
    postText: memeConfig.prompt || `${memeConfig.topCaption} ${memeConfig.bottomCaption}`,
    breakingHeadline: memeConfig.prompt || memeConfig.topCaption,
    panel1Title: 'ME AT 9:00 AM READY TO WORK',
    panel1Emoji: '😎',
    panel2Title: `ME AT 9:05 AM: ${memeConfig.bottomCaption || 'PANIC'}`,
    panel2Emoji: memeConfig.emoji || '🫠',
    theme: 'dark',
    badge: 'verified',
    likesCount: '48.9K',
    repostsCount: '12.4K',
  });

  // Keep postText in sync when memeConfig.prompt changes
  useEffect(() => {
    setPostConfig((prev) => ({
      ...prev,
      authorAvatar: memeConfig.emoji || '⚡',
      postText: memeConfig.prompt || `${memeConfig.topCaption} ${memeConfig.bottomCaption}`,
      breakingHeadline: memeConfig.prompt || memeConfig.topCaption,
      panel2Title: `ME AFTERWARDS: ${memeConfig.bottomCaption || 'PANIC'}`,
      panel2Emoji: memeConfig.emoji || '🫠',
    }));
  }, [memeConfig.prompt, memeConfig.topCaption, memeConfig.bottomCaption, memeConfig.emoji]);

  // Redraw canvas whenever configs change
  const redrawPost = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderMemePost(canvas, memeConfig, postConfig);
  }, [memeConfig, postConfig]);

  useEffect(() => {
    redrawPost();
  }, [redrawPost]);

  // Preload custom image and redraw immediately once loaded
  useEffect(() => {
    if (!memeConfig.customImageUrl) return;
    let cancelled = false;
    preloadImage(memeConfig.customImageUrl).then((img) => {
      if (!cancelled && img) {
        redrawPost();
      }
    });
    return () => {
      cancelled = true;
    };
  }, [memeConfig.customImageUrl, redrawPost]);

  // Instant 1-Click Download of the Meme Post Image
  const handleDownloadImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas || isDownloading) return;

    try {
      setIsDownloading(true);
      const result = await downloadMemePostImage(canvas, postConfig.postText || memeConfig.prompt, 'png');
      onExportSuccess?.({
        blob: result.blob,
        filename: result.filename,
        sizeBytes: result.sizeBytes,
        format: 'png',
      });
      setCopiedNotification(`Downloaded ${result.filename} (${formatBytes(result.sizeBytes)})`);
      setTimeout(() => setCopiedNotification(null), 3500);
    } catch (err) {
      console.error('Failed to download meme post image:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  // Copy Meme Post image directly to clipboard
  const handleCopyPostImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        setCopiedNotification('Meme post image copied to clipboard!');
        setTimeout(() => setCopiedNotification(null), 2500);
      });
    } catch (err) {
      console.warn('Clipboard write failed:', err);
    }
  };

  const updatePostField = <K extends keyof MemePostConfig>(key: K, value: MemePostConfig[K]) => {
    setPostConfig((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 items-start">
      {/* Left Column: Live Meme Post Canvas Preview & Download Action */}
      <div className="flex-1 flex flex-col items-center w-full max-w-[540px] mx-auto">
        <div className="relative group w-full rounded-2xl overflow-hidden bg-slate-950 border-2 border-slate-700/80 shadow-2xl shadow-purple-950/40 flex items-center justify-center p-2">
          <canvas
            ref={canvasRef}
            width={POST_WIDTH}
            height={POST_HEIGHT}
            className="w-full h-auto max-h-[580px] object-contain rounded-xl block shadow-inner"
          />

          {/* Format Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 backdrop-blur-md border border-slate-700 text-xs font-bold text-purple-300">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span className="capitalize">{postConfig.format.replace('_', ' ')}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">Instant PNG</span>
          </div>

          {/* Copied Notification Toast */}
          {copiedNotification && (
            <div className="absolute bottom-6 inset-x-6 mx-auto max-w-sm bg-emerald-900/95 border border-emerald-500/70 text-emerald-200 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl backdrop-blur-md animate-fade-in z-30">
              <Check className="w-4 h-4 text-emerald-300 shrink-0" />
              <span className="truncate">{copiedNotification}</span>
            </div>
          )}
        </div>

        {/* Primary Downloadable Image Actions */}
        <div className="w-full grid grid-cols-2 gap-3 mt-3.5">
          <button
            type="button"
            onClick={handleDownloadImage}
            disabled={isDownloading}
            className="flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:via-teal-500 hover:to-cyan-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/40 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <div className="flex flex-col text-left">
              <span className="leading-tight">Download Meme Image</span>
              <span className="text-[10px] text-emerald-100 font-normal">High-Res PNG • Instant</span>
            </div>
          </button>

          <button
            type="button"
            onClick={handleCopyPostImage}
            className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 font-bold text-sm border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 shadow-sm dark:shadow-none transition-all active:scale-95 cursor-pointer"
          >
            <Copy className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <div className="flex flex-col text-left">
              <span className="leading-tight">Copy Image</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal">Paste to Discord / Slack</span>
            </div>
          </button>
        </div>
      </div>

      {/* Right Column: Meme Post Template & Card Customization Controls */}
      <div className="flex-1 w-full flex flex-col gap-5 p-5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 backdrop-blur-md shadow-md dark:shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700/60 pb-3">
          <div className="flex items-center gap-2">
            <Share2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm tracking-wide">
              Meme Post Layout &amp; Card Style
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-500/30 px-2 py-0.5 rounded-full">
            Social Ready
          </span>
        </div>

        {/* 1. Format Selector Chips */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Post Format Template
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {POST_FORMATS.map((fmt) => {
              const Icon = fmt.icon;
              const isSelected = postConfig.format === fmt.id;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => updatePostField('format', fmt.id)}
                  className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-600/30 border-emerald-500 dark:border-emerald-400 text-emerald-950 dark:text-white shadow-sm dark:shadow-md'
                      : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
                  }`}
                  title={fmt.desc}
                >
                  <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold truncate">{fmt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Top / Bottom Meme Captions when in Classic Macro or using a Template */}
        {onUpdateCaptions && (postConfig.format === 'classic_macro' || Boolean(memeConfig.templateId)) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400">
                Top Meme Caption
              </label>
              <input
                type="text"
                value={memeConfig.topCaption}
                onChange={(e) => onUpdateCaptions(e.target.value.toUpperCase(), memeConfig.bottomCaption)}
                placeholder="TOP CAPTION..."
                className="px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 focus:border-amber-500 outline-none uppercase"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400">
                Bottom Meme Caption
              </label>
              <input
                type="text"
                value={memeConfig.bottomCaption}
                onChange={(e) => onUpdateCaptions(memeConfig.topCaption, e.target.value.toUpperCase())}
                placeholder="BOTTOM CAPTION..."
                className="px-2.5 py-1.5 text-xs font-bold bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 focus:border-amber-500 outline-none uppercase"
              />
            </div>
          </div>
        )}

        {/* 2. Main Post Text / Caption */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Post Text / Headline Caption
          </label>
          <textarea
            rows={2}
            value={postConfig.postText}
            onChange={(e) => updatePostField('postText', e.target.value)}
            placeholder="Type your meme post headline..."
            className="w-full p-2.5 text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white rounded-xl border border-slate-300 dark:border-slate-700 focus:border-emerald-500 outline-none resize-none font-medium placeholder-slate-400 dark:placeholder-slate-500"
          />
        </div>

        {/* 3. Format-specific controls */}
        {postConfig.format === 'social_tweet' && (
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70">
            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400 flex items-center gap-1">
                <User className="w-3 h-3 text-emerald-600 dark:text-emerald-400" /> Author Name
              </label>
              <input
                type="text"
                value={postConfig.authorName}
                onChange={(e) => updatePostField('authorName', e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400 flex items-center gap-1">
                <AtSign className="w-3 h-3 text-cyan-600 dark:text-cyan-400" /> Handle
              </label>
              <input
                type="text"
                value={postConfig.authorHandle}
                onChange={(e) => updatePostField('authorHandle', e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">Likes Counter</label>
              <input
                type="text"
                value={postConfig.likesCount}
                onChange={(e) => updatePostField('likesCount', e.target.value)}
                className="px-2.5 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">Card Theme</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => updatePostField('theme', 'dark')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    postConfig.theme === 'dark' ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                  }`}
                >
                  Dark
                </button>
                <button
                  type="button"
                  onClick={() => updatePostField('theme', 'light')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    postConfig.theme === 'light' ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                  }`}
                >
                  Light
                </button>
              </div>
            </div>
          </div>
        )}

        {postConfig.format === 'breaking_news' && (
          <div className="flex flex-col gap-2 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70">
            <label className="text-[11px] font-bold uppercase text-slate-600 dark:text-slate-400">
              Breaking News Ticker Banner
            </label>
            <input
              type="text"
              value={postConfig.breakingHeadline || ''}
              onChange={(e) => updatePostField('breakingHeadline', e.target.value)}
              placeholder="BREAKING NEWS HEADLINE..."
              className="px-3 py-2 text-xs font-bold bg-white dark:bg-slate-950 text-amber-800 dark:text-yellow-300 rounded-lg border border-slate-300 dark:border-slate-700 outline-none uppercase"
            />
          </div>
        )}

        {postConfig.format === 'two_panel' && (
          <div className="flex flex-col gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/70">
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400 block mb-1">
                  Panel 1 Label (Expectation)
                </label>
                <input
                  type="text"
                  value={postConfig.panel1Title || ''}
                  onChange={(e) => updatePostField('panel1Title', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none uppercase font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400 block mb-1">
                  Emoji 1
                </label>
                <input
                  type="text"
                  value={postConfig.panel1Emoji || '😎'}
                  onChange={(e) => updatePostField('panel1Emoji', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-center text-base bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400 block mb-1">
                  Panel 2 Label (Reality)
                </label>
                <input
                  type="text"
                  value={postConfig.panel2Title || ''}
                  onChange={(e) => updatePostField('panel2Title', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none uppercase font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase text-slate-600 dark:text-slate-400 block mb-1">
                  Emoji 2
                </label>
                <input
                  type="text"
                  value={postConfig.panel2Emoji || '🫠'}
                  onChange={(e) => updatePostField('panel2Emoji', e.target.value)}
                  className="w-full px-2.5 py-1.5 text-center text-base bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-lg border border-slate-300 dark:border-slate-700 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Tip Box */}
        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            Every prompt automatically builds both a <strong>Loopable Animated Meme</strong> and an <strong>Instantly Downloadable Meme Image</strong>!
          </span>
        </div>
      </div>
    </div>
  );
};
