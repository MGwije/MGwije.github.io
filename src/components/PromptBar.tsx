import React, { useState } from 'react';
import { Sparkles, Dices, ArrowRight, Wand2, BrainCircuit } from 'lucide-react';
import { getRandomPrompt } from '../services/samplePrompts';
import { MemeGeneratorService } from '../services/memeGenerator';

interface PromptBarProps {
  currentPrompt: string;
  onGenerate: (prompt: string) => void;
  onOpenAssistant: () => void;
  isGenerating?: boolean;
}

const QUICK_TAGS = [
  "cat realizing it's Monday morning",
  "when the code compiles on the first try",
  "me pretending to understand the meeting",
  "servers on fire but this is fine",
  "hotfixing on production with 10 people watching",
  "friday 5pm clocking out for the weekend",
  "my last two brain cells during a lecture",
  "trying to exit Vim for the first time",
];

export const PromptBar: React.FC<PromptBarProps> = ({
  currentPrompt,
  onGenerate,
  onOpenAssistant,
  isGenerating = false,
}) => {
  const [inputVal, setInputVal] = useState(currentPrompt);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      onGenerate(inputVal.trim());
    }
  };

  const handleInspireMe = () => {
    const random = getRandomPrompt(inputVal);
    setInputVal(random);
    onGenerate(random);
  };

  const handleQuickTagClick = (tag: string) => {
    setInputVal(tag);
    onGenerate(tag);
  };

  // Get live variations for the current text
  const variations = inputVal.trim().length > 5 ? MemeGeneratorService.getPromptVariations(inputVal) : [];

  return (
    <section className="w-full max-w-5xl mx-auto px-4 pt-6 pb-2">
      <form onSubmit={handleSubmit} className="relative flex flex-col gap-3">
        {/* Main Input Row */}
        <div className="relative flex flex-col sm:flex-row items-stretch gap-2.5 p-2 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-300 dark:border-slate-700/80 shadow-md dark:shadow-2xl dark:shadow-purple-950/20 backdrop-blur-md focus-within:border-purple-500/70 focus-within:ring-2 focus-within:ring-purple-500/20 transition-all">
          <div className="relative flex-1 flex items-center pl-3">
            <Wand2 className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0 mr-3" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Describe your exact meme thought (e.g. 'cat realizing it's Monday', 'when code compiles first try')..."
              className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 text-sm sm:text-base font-medium outline-none py-2 pr-2"
            />
          </div>

          <div className="flex items-center gap-2">
            {/* Mind Reader / Assistant Modal Trigger */}
            <button
              type="button"
              onClick={onOpenAssistant}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/60 text-purple-800 dark:text-purple-200 text-xs sm:text-sm font-semibold border border-purple-200 dark:border-purple-500/40 hover:text-purple-950 dark:hover:text-white transition-all active:scale-95 cursor-pointer"
              title="Open Prompt Assistant & Mind Reader"
            >
              <BrainCircuit className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Mind Reader</span>
            </button>

            {/* Inspire Me Button */}
            <button
              type="button"
              onClick={handleInspireMe}
              className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700/80 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold border border-slate-300 dark:border-slate-600/70 hover:border-purple-400 hover:text-purple-800 dark:hover:text-purple-200 transition-all active:scale-95 cursor-pointer"
              title="Pick a random meme prompt"
            >
              <Dices className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Inspire Me</span>
            </button>

            {/* Generate Button */}
            <button
              type="submit"
              disabled={isGenerating || !inputVal.trim()}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 text-white text-xs sm:text-sm font-bold shadow-lg shadow-purple-600/30 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-white" />
              <span>{isGenerating ? 'Generating...' : 'Generate Animation'}</span>
              <ArrowRight className="w-4 h-4 hidden sm:inline" />
            </button>
          </div>
        </div>

        {/* Live Thought Refinements */}
        {variations.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto text-xs py-1 scrollbar-none">
            <span className="text-purple-700 dark:text-purple-400 font-bold shrink-0">✨ Creative Spins:</span>
            {variations.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => handleQuickTagClick(v)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/30 dark:hover:bg-purple-800/50 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/30 transition-colors cursor-pointer"
              >
                {v}
              </button>
            ))}
          </div>
        )}

        {/* Quick Suggestion Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="text-slate-600 dark:text-slate-400 font-semibold shrink-0 flex items-center gap-1">
            ⚡ Quick Prompts:
          </span>
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => handleQuickTagClick(tag)}
              className="shrink-0 px-2.5 py-1 rounded-full bg-white hover:bg-purple-50 dark:bg-slate-800/70 dark:hover:bg-purple-900/40 text-slate-700 dark:text-slate-300 hover:text-purple-800 dark:hover:text-purple-200 border border-slate-200 dark:border-slate-700/60 hover:border-purple-400 dark:hover:border-purple-500/40 transition-colors whitespace-nowrap cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </form>
    </section>
  );
};
