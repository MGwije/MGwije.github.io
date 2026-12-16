import React, { useState, useMemo } from 'react';
import {
  X,
  Search,
  Check,
  Sparkles,
  LayoutGrid,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  ORIGINAL_MEME_TEMPLATES,
  TEMPLATE_CATEGORIES,
  TemplateCategory,
  MemeTemplate,
  searchOriginalTemplates,
} from '../services/originalTemplates';

interface MemeTemplatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTemplate: (template: MemeTemplate, applySampleCaptions: boolean) => void;
  onUploadOwnClick?: () => void;
  currentTemplateId?: string | null;
}

export const MemeTemplatesModal: React.FC<MemeTemplatesModalProps> = ({
  isOpen,
  onClose,
  onSelectTemplate,
  onUploadOwnClick,
  currentTemplateId,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory>('all');
  const [applySampleCaptions, setApplySampleCaptions] = useState<boolean>(true);

  const filteredTemplates = useMemo(() => {
    return searchOriginalTemplates(searchQuery, selectedCategory);
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl max-h-[90vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-800 bg-gradient-to-r from-slate-900 via-amber-950/25 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-amber-400 to-orange-500 p-[1.5px] shadow-lg shadow-amber-950/40 shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                  Original Popular Meme Templates
                </h2>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  100% ORIGINAL • COPYRIGHT-FREE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {ORIGINAL_MEME_TEMPLATES.length} custom-illustrated meme formats hosted locally — zero external hotlinking &amp; safe for commercial sharing!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onUploadOwnClick && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onUploadOwnClick();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300 border border-amber-500/40 transition-all cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Own Template</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close meme templates gallery"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="px-5 py-3.5 border-b border-slate-800/80 bg-slate-900/95 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 flex items-center">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search formats (e.g., Approve, Buttons, Brain, Stonks, Cat, Trade Offer, Boardroom)..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-950 text-white rounded-xl border border-slate-700 focus:border-amber-500 outline-none placeholder-slate-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 text-xs text-slate-400 hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setApplySampleCaptions(!applySampleCaptions)}
              className={`flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer shrink-0 ${
                applySampleCaptions
                  ? 'bg-purple-600/30 border-purple-400 text-purple-200'
                  : 'bg-slate-950 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
              title="Toggle whether selecting a template loads default sample captions or keeps your current text"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>{applySampleCaptions ? 'Auto-Fill Sample Text: ON' : 'Keep My Text'}</span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
              {TEMPLATE_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md'
                        : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/70'
                    }`}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] font-semibold text-slate-400">
              Showing <strong className="text-white">{filteredTemplates.length}</strong> original templates
            </span>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-950/50">
          {filteredTemplates.length === 0 ? (
            <div className="py-16 text-center flex flex-col items-center gap-2 text-slate-400">
              <LayoutGrid className="w-10 h-10 text-slate-600" />
              <p className="text-sm font-bold text-slate-300">No templates matched &quot;{searchQuery}&quot;</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="mt-1 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {filteredTemplates.map((tpl) => {
                const isSelected = currentTemplateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => {
                      onSelectTemplate(tpl, applySampleCaptions);
                      onClose();
                    }}
                    className={`group relative flex flex-col rounded-xl overflow-hidden border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-950/30 border-amber-400 ring-2 ring-amber-400/50 shadow-lg'
                        : 'bg-slate-900 border-slate-700/80 hover:border-amber-400/80 hover:shadow-xl hover:-translate-y-0.5'
                    }`}
                  >
                    {/* Original SVG Thumbnail */}
                    <div className="relative w-full aspect-square bg-slate-950 flex items-center justify-center overflow-hidden p-1.5">
                      <img
                        src={tpl.url}
                        alt={tpl.name}
                        className="w-full h-full object-contain rounded-lg group-hover:scale-105 transition-transform duration-200"
                      />

                      <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-md bg-emerald-950/90 border border-emerald-500/40 text-[9px] font-bold text-emerald-300">
                        ORIGINAL
                      </span>

                      {isSelected && (
                        <span className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold shadow">
                          <Check className="w-3 h-3" /> Active
                        </span>
                      )}

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2.5">
                        <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold shadow-lg">
                          Edit Template
                        </span>
                      </div>
                    </div>

                    {/* Template Details */}
                    <div className="p-2.5 flex flex-col gap-0.5 border-t border-slate-800/80 bg-slate-900">
                      <h3 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors truncate">
                        {tpl.name}
                      </h3>
                      <p className="text-[10px] text-slate-400 truncate">{tpl.subtitle}</p>
                      <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                        <span className="capitalize px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                          {tpl.category}
                        </span>
                        <span>{tpl.boxCount} text {tpl.boxCount === 1 ? 'box' : 'boxes'}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-800 bg-slate-950/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-1.5 text-emerald-400/90">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>100% Original Vector Illustrations • Locally Hosted • Free for Personal &amp; Commercial Use</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
