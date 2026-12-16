import React, { useState } from 'react';
import {
  ChevronDown,
  Sparkles,
  Download,
  HelpCircle,
  LayoutGrid,
  Film,
  Share2,
  ShieldCheck,
  Check,
  Layers,
} from 'lucide-react';
import { ORIGINAL_MEME_TEMPLATES } from '../services/originalTemplates';

interface FAQSectionProps {
  onSelectTemplate?: (templateId: string) => void;
}

interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'templates' | 'technical' | 'licensing' | 'privacy';
}

const FAQS: FAQItem[] = [
  {
    category: 'general',
    question: 'Is MemeLoop Studio completely free to use with no watermarks?',
    answer:
      'Yes! MemeLoop Studio is 100% free with unlimited meme template edits, animated GIF loops, WebM video exports, and high-resolution PNG or JPG downloads. There are no sign-ups, subscriptions, or watermarks added to your creations.',
  },
  {
    category: 'templates',
    question: 'Are the built-in popular meme templates original and safe to share commercially?',
    answer:
      'Yes. All 29 built-in meme templates in our Popular Meme Template Editor are 100% original vector illustrations created specifically for MemeLoop Studio and hosted locally. You can freely edit, download, publish, and share your finished memes across YouTube, TikTok, Reddit, Instagram, X, Discord, and commercial campaigns.',
  },
  {
    category: 'templates',
    question: 'Can I upload my own blank meme template or photo to edit?',
    answer:
      'Absolutely. Click "Upload Your Own Template" or drag and drop any PNG, JPG, or WebP image directly onto the editor canvas. You can add unlimited draggable text boxes, adjust fonts, colors, outlines, rotation, and background fills, and download at native aspect ratio — all processed 100% locally in your browser.',
  },
  {
    category: 'privacy',
    question: 'Are my uploaded photos, templates, or captions sent to a server?',
    answer:
      'Never. MemeLoop Studio runs entirely client-side inside your web browser using HTML5 Canvas, FileReader, and local encoding engines. Your uploaded images and meme captions remain strictly in your device memory and are never uploaded to or stored on any external server.',
  },
  {
    category: 'technical',
    question: 'How do the 30 FPS animated character meme loops work?',
    answer:
      'In the Animated Meme Loop workspace, our procedural 2D kinematics engine animates 6 character models (Man, Woman, Child, Dog, Cat, and Skeleton) using smooth harmonic motion loops across 8 dance and reaction choreographies. You can also animate 1,350+ emojis or your own uploaded photo with effects like laser eyes, screen shake, confetti, and retro synthwave backgrounds.',
  },
  {
    category: 'technical',
    question: 'Will my exported animated GIFs work on Discord, Slack, and WhatsApp?',
    answer:
      'Yes. Our in-browser GIF encoder optimizes every 2.5-second loop with an adaptive 128-color palette so exported GIFs typically stay between 0.8 MB and 1.8 MB — well under Discord, Slack, and messaging app file-size limits — while keeping text and motion crisp.',
  },
  {
    category: 'general',
    question: 'Does MemeLoop Studio work on mobile phones and tablets?',
    answer:
      'Yes. Every workspace is fully responsive for iPhone, Android, and tablet screens. You can drag text boxes directly with touch gestures in the Template Editor, switch character rigs with a tap, and save PNG, JPG, GIF, or WebM files straight to your device.',
  },
];

const FEATURE_SPECS = [
  { feature: 'Pricing & Limits', value: '100% Free — Unlimited memes & exports' },
  { feature: 'Watermarks', value: 'Zero watermarks on PNG, JPG, GIF, and WebM' },
  { feature: 'Account / Login', value: 'No sign-up or email required — start instantly' },
  { feature: 'Built-In Templates', value: '29 original illustrated, copyright-free meme formats' },
  { feature: 'Custom Uploads', value: 'Drag & drop any blank PNG/JPG/WebP locally in-browser' },
  { feature: 'Text Box Editing', value: 'Unlimited draggable, rotatable multi-panel text boxes' },
  { feature: 'Animated GIF / Video', value: '30 FPS procedural characters & emojis (< 2MB Discord-ready GIFs)' },
  { feature: 'Privacy & Storage', value: '100% client-side HTML5 Canvas — files never leave your device' },
  { feature: 'Commercial Rights', value: '100% user ownership for social media, YouTube & brand use' },
];

export const FAQSection: React.FC<FAQSectionProps> = ({ onSelectTemplate }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      aria-label="How MemeLoop Studio works, template directory, and frequently asked questions"
      className="w-full max-w-6xl mx-auto flex flex-col gap-10 pt-8 pb-4"
    >
      {/* 1. THREE CREATIVE WORKSPACES OVERVIEW */}
      <div className="flex flex-col gap-4">
        <div className="text-center max-w-2xl mx-auto space-y-1.5">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-800 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-500/30 px-3 py-1 rounded-full">
            All-In-One Meme Creation Suite
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            From Classic Meme Templates to 30 FPS Animated GIFs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Fast, private, watermark-free creation powered entirely by your browser&apos;s HTML5 Canvas engine
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <article className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/70 shadow-sm dark:shadow-lg flex flex-col gap-3 hover:border-amber-400 dark:hover:border-amber-500/50 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-500/20 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Original Meme Template Editor
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Choose from <strong className="text-slate-800 dark:text-slate-200">29 original illustrated meme formats</strong> — including 2-panel choice cards,
              two red buttons, 4-level galaxy brain, trade offers, debate signs, and multi-panel comics — or
              drop your own blank image. Drag text boxes directly on the canvas and export crisp PNG or JPG images.
            </p>
          </article>

          <article className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/70 shadow-sm dark:shadow-lg flex flex-col gap-3 hover:border-purple-400 dark:hover:border-purple-500/50 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <Film className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Animated GIF &amp; Video Loops
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Turn any idea or prompt into a seamless <strong className="text-slate-800 dark:text-slate-200">30 FPS looping meme</strong>. Pick from{' '}
              <strong className="text-slate-800 dark:text-slate-200">6 animated character rigs</strong> (Man, Woman, Child, Dog, Cat, Skeleton), browse{' '}
              <strong className="text-slate-800 dark:text-slate-200">1,350+ emojis</strong>, add laser eyes or screen shake, and export lightweight GIFs (&lt; 2MB) or WebM clips.
            </p>
          </article>

          <article className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/70 shadow-sm dark:shadow-lg flex flex-col gap-3 hover:border-emerald-400 dark:hover:border-emerald-500/50 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-600/20 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Share2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Social Meme Post Cards
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Package punchlines into ready-to-post <strong className="text-slate-800 dark:text-slate-200">Social Tweet Cards</strong>,{' '}
              <strong className="text-slate-800 dark:text-slate-200">Reddit/Instagram Banners</strong>, <strong className="text-slate-800 dark:text-slate-200">Breaking News Tickers</strong>, and{' '}
              <strong className="text-slate-800 dark:text-slate-200">Two-Panel Expectation vs. Reality</strong> comparisons with 1-click PNG download and clipboard copy.
            </p>
          </article>
        </div>

        {/* Pro Tips Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-start gap-3 shadow-sm dark:shadow-none">
            <Sparkles className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-900 dark:text-slate-200 block mb-0.5">Tip: Keep Punchlines Short</strong>
              Short, bold 3–7 word captions read fastest on mobile feeds and stay sharp inside multi-panel templates.
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-start gap-3 shadow-sm dark:shadow-none">
            <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-900 dark:text-slate-200 block mb-0.5">Tip: Pick the Best Format</strong>
              Use <strong className="text-slate-800 dark:text-slate-200">PNG</strong> for crisp comic lines, <strong className="text-slate-800 dark:text-slate-200">JPG</strong> for smaller file sizes, and{' '}
              <strong className="text-slate-800 dark:text-slate-200">GIF / WebM</strong> for Discord, Slack, and X reaction loops.
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-start gap-3 shadow-sm dark:shadow-none">
            <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-900 dark:text-slate-200 block mb-0.5">100% Private Local Engine</strong>
              Every edit and export runs locally in your browser — no account required, no cloud uploads, zero watermarks.
            </div>
          </div>
        </div>
      </div>

      {/* 2. AT A GLANCE FEATURE TABLE (AI & SEARCH-ENGINE QUOTABLE SPECS) */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-600/20 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              MemeLoop Studio at a Glance
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Key capabilities, export specifications, and privacy guarantees
            </p>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/75 shadow-sm dark:shadow-lg">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4 font-bold">Capability</th>
                <th className="py-3 px-4 font-bold">Included in MemeLoop Studio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70">
              {FEATURE_SPECS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-2.5 px-4 font-bold text-slate-900 dark:text-slate-200 whitespace-nowrap">{row.feature}</td>
                  <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{row.value}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. INTERACTIVE DIRECTORY OF ALL 29 ORIGINAL MEME FORMATS */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-500/20 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              All {ORIGINAL_MEME_TEMPLATES.length} Original Meme Formats Included
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Click any copyright-free meme format below to open it immediately in the Template Editor
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {ORIGINAL_MEME_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => onSelectTemplate?.(tpl.id)}
              className="flex flex-col text-left p-2.5 rounded-xl bg-white dark:bg-slate-900/70 hover:bg-amber-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-500/50 transition-all cursor-pointer group shadow-sm dark:shadow-none"
            >
              <span className="text-xs font-bold text-slate-900 dark:text-slate-200 group-hover:text-amber-700 dark:group-hover:text-amber-300 truncate">
                {tpl.name}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {tpl.subtitle} • {tpl.boxCount} {tpl.boxCount === 1 ? 'box' : 'boxes'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. FREQUENTLY ASKED QUESTIONS */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Everything you need to know about templates, animated GIFs, privacy, and usage rights
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/70 overflow-hidden transition-colors shadow-sm dark:shadow-none"
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-4 text-left font-bold text-sm text-slate-900 dark:text-slate-200 hover:text-purple-700 dark:hover:text-white transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-purple-700 dark:text-purple-300' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-950/40 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
