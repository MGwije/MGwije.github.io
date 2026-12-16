import React from 'react';
import {
  ArrowLeft,
  Flame,
  LayoutGrid,
  Film,
  Share2,
  ShieldCheck,
  Sparkles,
  Smartphone,
  Cpu,
  Mail,
} from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const AboutUsPage: React.FC<PageProps> = ({ onNavigate }) => {
  return (
    <article className="w-full max-w-4xl mx-auto py-4 flex flex-col gap-6">
      {/* Back Navigation */}
      <div className="flex items-center justify-between gap-3">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to MemeLoop Studio</span>
        </a>
        <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-500/30 px-2.5 py-0.5 rounded-full">
          100% Free &amp; Browser-Based
        </span>
      </div>

      {/* Hero Section */}
      <header className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-white via-amber-50/70 to-purple-50/70 dark:from-slate-900 dark:via-amber-950/20 dark:to-purple-950/30 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-amber-400 p-[2px] shadow-lg shrink-0">
            <div className="w-full h-full bg-white dark:bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Flame className="w-6 h-6 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400" />
            </div>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              About Us — MemeLoop Studio
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Fast, private, watermark-free meme creation built for everyday creators
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong className="text-slate-900 dark:text-white">MemeLoop Studio</strong> was built with a straightforward mission: anyone with a funny idea
          should be able to turn it into a crisp meme image, animated GIF loop, or social post card in seconds
          — without creating an account, paying a subscription, sacrificing privacy, or dealing with ugly
          watermarks.
        </p>
      </header>

      {/* Three Creative Workspaces */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">What We Build</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Three purpose-built studios designed for speed, creative freedom, and effortless sharing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-500/20 border border-amber-200 dark:border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <LayoutGrid className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Original Meme Template Editor</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              29 originally illustrated, copyright-free popular meme formats with pre-aligned multi-panel
              text boxes, click-and-drag positioning, custom typography, and local drag-and-drop blank template uploads.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
              <Film className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Animated GIF &amp; Video Studio</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              A 30 FPS procedural animation engine with 6 moving character rigs (Man, Woman, Child, Dog, Cat,
              Skeleton), 1,350+ emojis, dynamic effects, and optimized &lt; 2MB GIF exports ready for Discord and Slack.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-600/20 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Share2 className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Social Meme Post Cards</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Clean, high-resolution Social Tweet cards, Reddit/Instagram banners, Breaking News lower-thirds,
              and Two-Panel Expectation vs. Reality comparison cards ready for instant PNG download.
            </p>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg space-y-5">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Our Core Principles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">100% Client-Side Privacy</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Every pixel, caption, photo upload, and GIF frame is rendered directly inside your browser.
                Your files never touch an external server.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">100% Original Copyright-Free Art</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Every built-in template and animated character rig is custom-crafted locally, giving creators
                peace of mind when publishing across social media and commercial channels.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <Cpu className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Zero Watermarks, Zero Paywalls</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                You own 100% of the memes you make. Download crisp PNG, JPG, GIF, or WebM files with no
                branding stamps or forced sign-ups.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
            <Smartphone className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-1">Built for Desktop &amp; Mobile</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Lightweight code-split architecture with touch drag-and-drop editing so creating memes feels
                instant on phones, tablets, and laptops alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="p-6 rounded-2xl bg-gradient-to-r from-purple-50 via-white to-amber-50 dark:from-purple-950/50 dark:via-slate-900 dark:to-amber-950/40 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm dark:shadow-none">
        <div>
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Have feedback or a template idea?</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            We love hearing from creators and constantly improve MemeLoop Studio based on community requests.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-extrabold shadow transition-all"
          >
            Start Creating Memes
          </a>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs font-bold border border-slate-300 dark:border-slate-700 transition-all"
          >
            <Mail className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>Contact Us</span>
          </a>
        </div>
      </section>
    </article>
  );
};
