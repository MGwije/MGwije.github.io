import React from 'react';
import { X, Scale, ShieldCheck, Mail, FileWarning, Cpu } from 'lucide-react';

interface DmcaPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DmcaPolicyModal: React.FC<DmcaPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base font-extrabold text-white">DMCA &amp; Copyright Notice</h2>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  100% ORIGINAL ART
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Intellectual property policy, original template ownership &amp; takedown procedure
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close DMCA & Copyright Notice"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {/* 1. Original Artwork */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>1. 100% Original Built-In Templates &amp; Procedural Assets</span>
            </h3>
            <p className="text-slate-300">
              MemeLoop Studio respects the intellectual property rights of creators, studios, and photographers.
              Every built-in meme template, illustrated vector artwork, and procedural 2D animated character rig
              provided inside MemeLoop Studio is <strong>100% originally illustrated and locally hosted</strong>.
              We do not scrape, hotlink, or distribute third-party copyrighted movie stills, television frames,
              or licensed stock photography.
            </p>
          </section>

          {/* 2. Client-Side Local Processing */}
          <section className="space-y-2 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400 shrink-0" />
              <span>2. User-Uploaded Blank Templates (Zero Server Hosting)</span>
            </h3>
            <p className="text-slate-300">
              Visitors may optionally load their own images using the <em>&quot;Upload Your Own Template&quot;</em> or
              photo upload features. All user-selected files are read exclusively inside the visitor&apos;s own web
              browser via the HTML5 FileReader and Canvas APIs. <strong>No user-uploaded images are ever transmitted
              to, hosted on, indexed by, or redistributed from our servers.</strong> Users are solely responsible for
              ensuring they own the rights, hold a valid license, or have lawful permission for any personal media
              they edit locally.
            </p>
          </section>

          {/* 3. Filing a DMCA Takedown Notice */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileWarning className="w-4 h-4 text-amber-400 shrink-0" />
              <span>3. Reporting Copyright Concerns (DMCA Procedure)</span>
            </h3>
            <p>
              In accordance with the Digital Millennium Copyright Act (17 U.S.C. &sect; 512), if you believe
              any material hosted on MemeLoop Studio infringes your copyright, please submit a written notice
              to our designated copyright contact containing:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-300">
              <li>A physical or electronic signature of the copyright owner or authorized representative.</li>
              <li>Clear identification of the copyrighted work claimed to have been infringed.</li>
              <li>Identification of the specific material or URL on our site requested for removal.</li>
              <li>Your contact details (name, mailing address, telephone number, and email address).</li>
              <li>
                A statement that you have a good-faith belief that the disputed use is not authorized by the
                copyright owner, its agent, or the law.
              </li>
              <li>
                A statement, made under penalty of perjury, that the information in your notice is accurate
                and that you are authorized to act on behalf of the copyright owner.
              </li>
            </ul>
          </section>

          {/* 4. Designated Contact */}
          <section className="p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-emerald-200 font-semibold">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Designated DMCA Contact:</span>
            </div>
            <a
              href="mailto:algansiya@gmail.com?subject=DMCA%20Copyright%20Notice"
              className="text-emerald-300 hover:text-emerald-200 font-mono font-bold underline"
            >
              algansiya@gmail.com
            </a>
          </section>

          <p className="text-[11px] text-slate-400">
            Valid DMCA notices are reviewed promptly, and any confirmed infringing material is removed or disabled
            within 24&ndash;48 business hours.
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">Last updated: {new Date().getFullYear()}</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            I Understand &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
