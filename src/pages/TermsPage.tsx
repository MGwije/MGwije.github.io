import React from 'react';
import { ArrowLeft, FileText, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const TermsPage: React.FC<PageProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <article className="w-full max-w-4xl mx-auto py-4 flex flex-col gap-6">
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
        <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">Last Updated: {year}</span>
      </div>

      <header className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-white via-pink-50/70 to-white dark:from-slate-900 dark:via-pink-950/20 dark:to-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-pink-100 dark:bg-pink-600/20 border border-pink-200 dark:border-pink-500/40 flex items-center justify-center text-pink-600 dark:text-pink-400 shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Terms of Service
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Meme ownership rights, acceptable use, and service guidelines
            </p>
          </div>
        </div>
      </header>

      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg space-y-7 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>1. Acceptance of Terms</span>
          </h2>
          <p>
            By accessing or using <strong className="text-slate-900 dark:text-white">MemeLoop Studio</strong>, you agree to be bound by these Terms of
            Service and our{' '}
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 underline font-semibold"
            >
              Privacy Policy
            </a>
            . If you do not agree to these terms, please refrain from using the application.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <span>2. Ownership of Generated Memes &amp; Commercial Freedom</span>
          </h2>
          <p>
            You retain <strong className="text-slate-900 dark:text-white">100% ownership</strong> of every meme image, animated GIF loop, WebM video,
            and social post card you create using MemeLoop Studio. We claim no copyright, royalty, or
            proprietary interest over your finished creations.
          </p>
          <p>
            You are free to publish, share, and distribute your generated memes across YouTube, TikTok, X,
            Instagram, Reddit, Discord, Slack, newsletters, and commercial projects with zero watermarks.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>3. Acceptable Use &amp; User-Uploaded Media</span>
          </h2>
          <p>
            When loading custom images or blank templates locally into MemeLoop Studio, you are solely
            responsible for ensuring you hold the necessary rights or permissions to use those files. You
            agree not to use MemeLoop Studio to create unlawful, defamatory, harassing, or infringing content.
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">4. Disclaimer of Warranties</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            MemeLoop Studio is provided on an &quot;as is&quot; and &quot;as available&quot; basis without
            warranties of any kind, either express or implied. In no event shall MemeLoop Studio be liable
            for any direct, indirect, incidental, or consequential damages arising from your use of the service.
          </p>
        </section>

        <section className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm">
          Have questions about these terms? Visit our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 underline font-semibold"
          >
            Contact Us
          </a>{' '}
          page.
        </section>
      </div>
    </article>
  );
};
