import React from 'react';
import { ArrowLeft, Shield, Lock, Cookie, Database, Globe, Eye, Mail } from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPolicyPage: React.FC<PageProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <article className="w-full max-w-4xl mx-auto py-4 flex flex-col gap-6">
      {/* Breadcrumb & Back Link */}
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
        <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
          Last Updated: {year}
        </span>
      </div>

      {/* Hero Header */}
      <header className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-white via-purple-50/70 to-white dark:from-slate-900 dark:via-purple-950/30 dark:to-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Privacy Policy
              </h1>
              <span className="text-[10px] font-mono uppercase bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-500/30 font-bold">
                GDPR &amp; CCPA Compliant
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              How MemeLoop Studio protects your privacy, handles local browser processing, and manages cookies.
            </p>
          </div>
        </div>
      </header>

      {/* Main Policy Content */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg space-y-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        {/* 1. Local Processing */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
            <span>1. 100% Client-Side Local Processing (Zero Server Uploads)</span>
          </h2>
          <p>
            At <strong className="text-slate-900 dark:text-white">MemeLoop Studio</strong>, your privacy is built directly into our architecture.
            All meme template edits, custom text boxes, animated GIF and WebM loop encodings, social meme
            post cards, and user-uploaded blank images or photos are processed{' '}
            <strong className="text-slate-900 dark:text-white">100% locally inside your web browser</strong> using HTML5 Canvas and client-side JavaScript.
          </p>
          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-950/35 border border-purple-200 dark:border-purple-500/30 text-xs sm:text-sm text-purple-950 dark:text-purple-100">
            <strong>Our Core Privacy Guarantee:</strong> Your uploaded photos, blank templates, and meme
            captions are <strong>never transmitted to, uploaded to, stored on, or indexed by any external
            server or database</strong>. Temporary image data remains strictly in your device memory (RAM)
            and is discarded when you close or reload the tab.
          </div>
        </section>

        {/* 2. Advertising, Analytics & Cookies */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Cookie className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>2. Advertising, Analytics &amp; Cookies</span>
          </h2>
          <p>
            To keep MemeLoop Studio completely free and continuously improve our tools, we may use privacy-safe
            aggregated usage analytics (such as <strong className="text-slate-900 dark:text-white">Google Analytics</strong>) and display non-intrusive
            advertisements provided by third-party advertising partners, including <strong className="text-slate-900 dark:text-white">Google</strong>.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300">
            <li>
              <strong className="text-slate-900 dark:text-white">Usage Analytics:</strong> Aggregated, anonymous metrics (such as page visits, device type,
              and which export format was used) help us understand site performance and improve popular features.
              We never send your uploaded images or meme text to analytics services.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Third-Party Cookies:</strong> Third-party vendors, including Google, use cookies to
              serve relevant ads based on a visitor&apos;s prior visits to this website or other websites across
              the Internet.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Personalized Advertising:</strong> Advertising cookies enable Google and its certified
              partners to display ads tailored to your interests based on your browsing activity.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-white">Opting Out &amp; Managing Preferences:</strong> You may opt out of personalized
              advertising at any time by visiting{' '}
              <a
                href="https://myadcenter.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 underline font-semibold"
              >
                Google My Ad Center
              </a>{' '}
              or by visiting the Digital Advertising Alliance opt-out portal at{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 underline font-semibold"
              >
                www.aboutads.info/choices
              </a>
              . You can also restrict or clear cookies directly through your browser settings.
            </li>
          </ul>
        </section>

        {/* 3. Browser Local Storage */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0" />
            <span>3. Browser Local Storage &amp; Saved Memes</span>
          </h2>
          <p>
            MemeLoop Studio uses your browser&apos;s built-in <code>localStorage</code> strictly to store
            your saved meme presets when you click <em>&quot;Save Meme&quot;</em> and to remember your
            selected interface preferences. This data stays solely on your own device and can be deleted
            anytime inside the <em>&quot;My Memes&quot;</em> library or by clearing your browser site data.
          </p>
        </section>

        {/* 4. GDPR & CCPA */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>4. GDPR (EEA/UK) &amp; CCPA/CPRA Privacy Rights</span>
          </h2>
          <p>
            Depending on your location, you have statutory rights regarding your personal information:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
              <strong className="text-slate-900 dark:text-white block">GDPR Rights (EEA &amp; UK)</strong>
              <p className="text-slate-600 dark:text-slate-400">
                The right to access, correct, or erase personal data, restrict processing, and withdraw
                consent for non-essential advertising cookies at any time.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
              <strong className="text-slate-900 dark:text-white block">CCPA / CPRA Rights (California)</strong>
              <p className="text-slate-600 dark:text-slate-400">
                The right to know what categories of data are collected, request deletion, and opt out of
                the sale or cross-context behavioral sharing of personal information.
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Because MemeLoop Studio does not require user registration, accounts, names, or email addresses
            to use the studio, we do not collect, sell, rent, or trade personal user profiles.
          </p>
        </section>

        {/* 5. Children's Privacy */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Eye className="w-5 h-5 text-pink-600 dark:text-pink-400 shrink-0" />
            <span>5. Children&apos;s Privacy (COPPA)</span>
          </h2>
          <p>
            MemeLoop Studio does not knowingly collect personally identifiable information from children
            under the age of 13 (or the applicable digital consent age in your jurisdiction). If you believe
            a child has submitted personal information via our contact form, please notify us right away so
            we can promptly delete it.
          </p>
        </section>

        {/* 6. Questions & Contact */}
        <section className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Mail className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>6. Policy Updates &amp; Privacy Questions</span>
          </h2>
          <p>
            We may update this Privacy Policy periodically to reflect improvements to our tools or changes
            in applicable laws. If you have any questions about this policy or wish to submit a privacy
            request, please reach out through our{' '}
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
          </p>
        </section>
      </div>
    </article>
  );
};
