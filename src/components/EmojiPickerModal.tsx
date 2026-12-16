import React, { useState, useMemo } from 'react';
import { X, Search, Sparkles } from 'lucide-react';
import { EMOJI_CATEGORIES, searchEmojis, EmojiItem } from '../services/emojiLibrary';

interface EmojiPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEmoji: (emoji: string) => void;
  currentEmoji?: string;
}

export const EmojiPickerModal: React.FC<EmojiPickerModalProps> = ({
  isOpen,
  onClose,
  onSelectEmoji,
  currentEmoji,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [customInput, setCustomInput] = useState('');

  const filteredEmojis = useMemo(() => {
    return searchEmojis(searchQuery, activeCategory);
  }, [searchQuery, activeCategory]);

  if (!isOpen) return null;

  const handleSelect = (emoji: string) => {
    onSelectEmoji(emoji);
    onClose();
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInput.trim()) {
      onSelectEmoji(customInput.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                All Emojis &amp; Meme Stickers ({filteredEmojis.length})
              </h2>
              <p className="text-xs text-slate-400">
                Browse, search, or paste any emoji to set as your central meme character
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar & Custom Paste */}
        <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1 flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search emojis by name or keyword (e.g., 'cat', 'dead', 'crying', 'fire', 'nerd')..."
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-900 text-white rounded-xl border border-slate-700 focus:border-purple-500 outline-none placeholder-slate-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Paste or Type Custom Glyph */}
          <form onSubmit={handleCustomSubmit} className="flex gap-2 shrink-0">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Paste any custom emoji..."
              className="w-36 px-3 py-2 text-xs bg-slate-900 text-white rounded-xl border border-slate-700 focus:border-amber-400 outline-none"
            />
            <button
              type="submit"
              disabled={!customInput.trim()}
              className="px-3 py-2 text-xs font-bold rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 disabled:opacity-50 cursor-pointer"
            >
              Use
            </button>
          </form>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 px-4 py-2 border-b border-slate-800 bg-slate-900/50 overflow-x-auto scrollbar-none text-xs">
          {EMOJI_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg font-bold shrink-0 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-slate-800/70 text-slate-400 hover:text-white hover:bg-slate-700'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Emojis Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          {filteredEmojis.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400">
              <span className="text-4xl mb-2">🔍</span>
              <p className="text-sm font-semibold">No emojis found for &quot;{searchQuery}&quot;</p>
              <p className="text-xs text-slate-500 mt-1">Try another keyword or paste any symbol above!</p>
            </div>
          ) : (
            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
              {filteredEmojis.map((item: EmojiItem, index: number) => {
                const isSelected = currentEmoji === item.emoji;
                const isKaomoji = item.category === 'kaomoji';
                return (
                  <button
                    key={`${item.emoji}-${index}`}
                    type="button"
                    onClick={() => handleSelect(item.emoji)}
                    className={`flex items-center justify-center rounded-xl p-2 transition-all cursor-pointer group relative ${
                      isKaomoji ? 'col-span-3 text-xs font-mono font-bold bg-slate-800' : 'text-2xl aspect-square'
                    } ${
                      isSelected
                        ? 'bg-purple-600/40 border-2 border-purple-400 scale-110 shadow-lg'
                        : 'bg-slate-800/60 hover:bg-slate-700 hover:scale-115 border border-slate-700/50'
                    }`}
                    title={`${item.name} (${item.tags.join(', ')})`}
                  >
                    <span>{item.emoji}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between text-xs text-slate-400">
          <span>Click any emoji to immediately apply to your meme</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
