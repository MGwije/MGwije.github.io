import React, { useState } from 'react';
import { X, Sparkles, Wand2, Compass, Layers, Check, ArrowRight } from 'lucide-react';
import { CATEGORIZED_PROMPTS } from '../services/samplePrompts';
import { MemeGeneratorService } from '../services/memeGenerator';
import { MemeConfig } from '../types/meme';

interface PromptAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyConfig: (config: MemeConfig) => void;
}

export const PromptAssistantModal: React.FC<PromptAssistantModalProps> = ({
  isOpen,
  onClose,
  onApplyConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'mind-dump' | 'formula' | 'browse'>('mind-dump');

  // Mind dump state
  const [rawThought, setRawThought] = useState('');
  const [analyzedConfig, setAnalyzedConfig] = useState<MemeConfig | null>(null);

  // Formula state
  const [subject, setSubject] = useState('My boss');
  const [situation, setSituation] = useState('says "quick question" at 4:59 PM');
  const [reaction, setReaction] = useState('and it becomes a 2-hour call');

  if (!isOpen) return null;

  const handleAnalyzeThought = () => {
    if (!rawThought.trim()) return;
    const config = MemeGeneratorService.generateFromPrompt(rawThought.trim());
    setAnalyzedConfig(config);
  };

  const handleApplyAnalyzed = () => {
    if (analyzedConfig) {
      onApplyConfig(analyzedConfig);
      onClose();
    }
  };

  const handleApplyFormula = () => {
    const fullPrompt = `when ${subject} ${situation} ${reaction}`;
    const config = MemeGeneratorService.generateFromPrompt(fullPrompt);
    // Explicitly set captions from formula fields
    config.topCaption = `WHEN ${subject.toUpperCase()} ${situation.toUpperCase()}`;
    config.bottomCaption = reaction.toUpperCase();
    onApplyConfig(config);
    onClose();
  };

  const handleSelectCategorized = (promptText: string) => {
    const config = MemeGeneratorService.generateFromPrompt(promptText);
    onApplyConfig(config);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Wand2 className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Prompt Assistant &amp; Mind Reader
              </h2>
              <p className="text-xs text-slate-400">
                Turn the exact thought in your head into a tuned meme loop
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

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-6 gap-2 pt-2">
          <button
            onClick={() => setActiveTab('mind-dump')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'mind-dump'
                ? 'border-purple-500 text-purple-400 bg-purple-500/10 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Raw Mind Dump</span>
          </button>

          <button
            onClick={() => setActiveTab('formula')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'formula'
                ? 'border-purple-500 text-purple-400 bg-purple-500/10 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Meme Formula Builder</span>
          </button>

          <button
            onClick={() => setActiveTab('browse')}
            className={`flex items-center gap-2 px-3 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'browse'
                ? 'border-purple-500 text-purple-400 bg-purple-500/10 rounded-t-lg'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Categorized Ideas</span>
          </button>
        </div>

        {/* Tab 1: Raw Mind Dump */}
        {activeTab === 'mind-dump' && (
          <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Type your thoughts freely without worrying about meme formatting:
              </label>
              <textarea
                rows={3}
                value={rawThought}
                onChange={(e) => setRawThought(e.target.value)}
                placeholder="e.g. I spent 4 hours looking for a bug and it turned out to be a missing comma in my JSON file and now it's 2 AM..."
                className="w-full p-3 text-sm bg-slate-950/80 text-white rounded-xl border border-slate-700 focus:border-purple-500 outline-none placeholder-slate-500 resize-none"
              />
              <button
                type="button"
                onClick={handleAnalyzeThought}
                disabled={!rawThought.trim()}
                className="self-end flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Decompose &amp; Structure Meme</span>
              </button>
            </div>

            {/* Analyzed Breakdown Card */}
            {analyzedConfig && (
              <div className="p-4 rounded-xl bg-slate-800/80 border border-purple-500/50 flex flex-col gap-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-slate-700 pb-2">
                  <span className="text-xs font-bold text-purple-300 uppercase flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-400" />
                    Structured Meme Blueprint
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Mood: <strong className="text-white">{analyzedConfig.mood}</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                      Top Caption
                    </span>
                    <span className="font-extrabold text-white font-impact tracking-wide">
                      {analyzedConfig.topCaption}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700">
                    <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">
                      Bottom Caption
                    </span>
                    <span className="font-extrabold text-white font-impact tracking-wide">
                      {analyzedConfig.bottomCaption}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">
                      Subject Emoji
                    </span>
                    <span className="text-2xl">{analyzedConfig.emoji}</span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 uppercase font-bold">
                      Motion &amp; Background
                    </span>
                    <span className="font-mono text-purple-300 text-[11px]">
                      {analyzedConfig.motionVibe}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleApplyAnalyzed}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  <span>Apply This Meme to Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Formula Builder */}
        {activeTab === 'formula' && (
          <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-4">
            <p className="text-xs text-slate-400">
              Build your custom meme following the classic situational comedy formula:
            </p>

            <div className="flex flex-col gap-3">
              <div>
                <label className="text-[11px] font-bold uppercase text-slate-300 block mb-1">
                  1. The Subject (Who is it?)
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-950 text-white rounded-lg border border-slate-700 focus:border-purple-500 outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-300 block mb-1">
                  2. The Situation (What happens?)
                </label>
                <input
                  type="text"
                  value={situation}
                  onChange={(e) => setSituation(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-950 text-white rounded-lg border border-slate-700 focus:border-purple-500 outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-300 block mb-1">
                  3. The Punchline / Complication (The twist)
                </label>
                <input
                  type="text"
                  value={reaction}
                  onChange={(e) => setReaction(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-slate-950 text-white rounded-lg border border-slate-700 focus:border-purple-500 outline-none"
                />
              </div>
            </div>

            {/* Live Formula Preview */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-700/80 text-center flex flex-col gap-2">
              <span className="text-[10px] text-slate-500 uppercase font-bold">
                Formula Caption Preview
              </span>
              <span className="text-sm font-black text-amber-400 font-impact tracking-wider">
                WHEN {subject.toUpperCase()} {situation.toUpperCase()}
              </span>
              <span className="text-sm font-black text-white font-impact tracking-wider">
                {reaction.toUpperCase()}
              </span>
            </div>

            <button
              type="button"
              onClick={handleApplyFormula}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-all shadow-md cursor-pointer"
            >
              <span>Build &amp; Animate Formula</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Tab 3: Categorized Ideas */}
        {activeTab === 'browse' && (
          <div className="p-6 flex-1 overflow-y-auto flex flex-col gap-5">
            {CATEGORIZED_PROMPTS.map((cat) => (
              <div key={cat.category} className="flex flex-col gap-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <span>{cat.icon}</span>
                  <span>{cat.category}</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cat.prompts.map((p) => (
                    <button
                      key={p}
                      onClick={() => handleSelectCategorized(p)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-purple-900/50 text-slate-300 hover:text-white border border-slate-700 hover:border-purple-500/50 text-xs transition-colors text-left"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
