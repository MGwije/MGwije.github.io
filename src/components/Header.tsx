import React from 'react';
import { Sparkles, Moon, Sun, Film, Flame, Bookmark, LayoutGrid } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenPresets: () => void;
  onOpenTemplates: () => void;
  onOpenSaved: () => void;
  onGoHome?: () => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  isDark,
  onToggleTheme,
  onOpenPresets,
  onOpenTemplates,
  onOpenSaved,
  onGoHome,
  savedCount,
}) => {
  return (
    <header className="border-b border-slate-200 dark:border-slate-700/60 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-40 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="/"
          onClick={(e) => {
            if (onGoHome) {
              e.preventDefault();
              onGoHome();
            }
          }}
          className="flex items-center gap-3 hover:opacity-95 transition-opacity"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-[2px] shadow-lg shadow-purple-500/20">
            <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Flame className="w-5 h-5 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400 animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-purple-800 to-pink-700 dark:from-white dark:via-slate-100 dark:to-purple-200 bg-clip-text text-transparent">
                MemeLoop
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/30">
                Studio
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 hidden sm:block">
              Loopable Animated Memes • Pure In-Browser GIF &amp; Video Engine
            </p>
          </div>
        </a>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Saved Creations */}
          <button
            onClick={onOpenSaved}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-amber-500/60 dark:hover:border-amber-500/40 transition-all shadow-sm cursor-pointer whitespace-nowrap"
            title="View your saved meme library"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
            <span className="hidden sm:inline">My Memes</span>
            {savedCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-500/30">
                {savedCount}
              </span>
            )}
          </button>

          {/* Popular Copyright-Free Meme Templates */}
          <button
            onClick={onOpenTemplates}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 dark:from-amber-500/20 dark:to-orange-500/20 dark:hover:from-amber-500/30 dark:hover:to-orange-500/30 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-500/40 hover:border-amber-500 dark:hover:border-amber-400 transition-all shadow-sm cursor-pointer whitespace-nowrap"
            title="Edit Original Copyright-Free Popular Meme Templates"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="hidden sm:inline">Meme Templates</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-extrabold bg-emerald-500 dark:bg-emerald-400 text-white dark:text-slate-950">
              FREE
            </span>
          </button>

          {/* Preset Library */}
          <button
            onClick={onOpenPresets}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-purple-500/60 dark:hover:border-purple-500/40 transition-all shadow-sm cursor-pointer whitespace-nowrap"
            title="Browse meme presets"
          >
            <Film className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="hidden sm:inline">Presets</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300 dark:border-slate-700 transition-colors cursor-pointer shrink-0"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          <div className="hidden lg:flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 px-2.5 py-1 rounded-full whitespace-nowrap shrink-0">
            <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400 animate-spin shrink-0" />
            <span>100% Client-Side</span>
          </div>
        </div>
      </div>
    </header>
  );
};
