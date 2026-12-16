import React from 'react';
import { ArrowLeft, Scale, ShieldCheck, Cpu, FileWarning, Mail } from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

export const DmcaPage: React.FC<PageProps> = ({ onNavigate }) => {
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
          className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to MemeLoop Studio</span>
        </a>
        <span className="text-[11px] font-mono text-slate-400">Last Updated: {year}</span>
      </div>

      <header className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950/25 to-slate-900 border border-slate-800 shadow-xl space-y-2">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                DMCA &amp; Copyright Notice
              </h1>
              <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                100% Original Built-In Art
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
              Intellectual property policy, original template ownership &amp; takedown procedure
            </p>
          </div>
        </div>
      </header>

      <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-7 text-sm text-slate-300 leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>1. 100% Original Built-In Templates &amp; Procedural Assets</span>
          </h2>
          <p>
            Every built-in meme template, illustrated vector artwork, and procedural 2D animated character rig
            provided inside MemeLoop Studio is <strong>100% originally illustrated and locally hosted</strong>.
            We do not scrape, hotlink, or distribute third-party copyrighted movie stills, television frames,
            or licensed stock photography.
          </p>
        </section>

        <section className="space-y-2.5 p-4 rounded-xl bg-slate-950/70 border border-slate-800">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-purple-400 shrink-0" />
            <span>2. User-Uploaded Blank Templates (Zero Server Hosting)</span>
          </h2>
          <p>
            All user-selected files loaded via <em>&quot;Upload Your Own Template&quot;</em> or photo upload
            are read exclusively inside the visitor&apos;s own web browser via HTML5 FileReader and Canvas APIs.{' '}
            <strong>No user-uploaded images are ever transmitted to, stored on, or redistributed by our servers.</strong>
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <FileWarning className="w-5 h-5 text-amber-400 shrink-0" />
            <span>3. Filing a Copyright / DMCA Notice (17 U.S.C. &sect; 512)</span>
          </h2>
          <p>
            If you believe any material hosted on MemeLoop Studio infringes your copyright, please submit a
            written notice including:
          </p>
          <ul className="list-disc pl-6 space-y-1.5 text-slate-300">
            <li>A physical or electronic signature of the copyright owner or authorized representative.</li>
            <li>Clear identification of the copyrighted work claimed to have been infringed.</li>
            <li>The specific URL or material on our site requested for review or removal.</li>
            <li>Your contact information (name, mailing address, phone number, and email address).</li>
            <li>A good-faith statement that the disputed use is not authorized by the copyright owner or law.</li>
            <li>
              A statement, under penalty of perjury, that the information in your notice is accurate and that
              you are authorized to act on behalf of the copyright owner.
            </li>
          </ul>
        </section>

        <section className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-emerald-200 font-semibold">
            <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Designated Copyright Contact:</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="mailto:algansiya@gmail.com?subject=DMCA%20Copyright%20Notice"
              className="text-emerald-300 hover:text-emerald-200 font-mono font-bold underline"
            >
              algansiya@gmail.com
            </a>
            <span className="text-slate-600">•</span>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="text-purple-300 hover:text-purple-200 font-semibold underline"
            >
              Contact Form
            </a>
          </div>
        </section>
      </div>
    </article>
  );
};
