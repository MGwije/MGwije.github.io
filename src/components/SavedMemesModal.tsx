import React from 'react';
import { X, Bookmark, Trash2, ArrowRight } from 'lucide-react';
import { SavedMemeItem } from '../services/historyStorage';
import { MemeConfig } from '../types/meme';

interface SavedMemesModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedMemes: SavedMemeItem[];
  onLoadMeme: (config: MemeConfig) => void;
  onDeleteMeme: (id: string) => void;
}

export const SavedMemesModal: React.FC<SavedMemesModalProps> = ({
  isOpen,
  onClose,
  savedMemes,
  onLoadMeme,
  onDeleteMeme,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Bookmark className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">My Saved Creations</h2>
              <p className="text-xs text-slate-400">
                Your personal library of animated meme recipes ({savedMemes.length} saved)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-3">
          {savedMemes.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400">
              <span className="text-4xl mb-3">💾</span>
              <h3 className="text-sm font-bold text-white mb-1">No Saved Memes Yet</h3>
              <p className="text-xs max-w-xs">
                Click &quot;Save to My Memes&quot; in the studio toolbar anytime to preserve your favorite combinations!
              </p>
            </div>
          ) : (
            savedMemes.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/70 hover:border-purple-500/40 transition-all gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl shrink-0">
                  {item.config.emoji || '✨'}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-white truncate">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate">
                    {item.config.topCaption} • {item.config.bottomCaption}
                  </p>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {item.config.motionVibe}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onLoadMeme(item.config);
                      onClose();
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Load</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onDeleteMeme(item.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-700 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
