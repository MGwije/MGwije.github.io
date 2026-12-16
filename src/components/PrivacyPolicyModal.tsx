import React from 'react';
import { X, Shield, Lock, Eye, Cookie, Database, Globe } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[85vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Privacy Policy</span>
                <span className="text-[10px] font-mono uppercase bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                  GDPR &amp; CCPA Compliant
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Last Updated: {new Date().getFullYear()} • Effective Immediately
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 text-sm text-slate-300 leading-relaxed space-y-6">
          {/* Section 1 */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-400" />
              1. 100% Client-Side Local Processing (Zero Data Collection)
            </h3>
            <p>
              At <strong>MemeLoop Studio</strong>, your privacy is our core engineering priority.
              All animated memes, custom text prompts, typography renders, GIF/WebM encodings, and
              user-uploaded photos are processed <strong>100% locally in your web browser</strong> using
              client-side HTML5 Canvas and WebAssembly/JavaScript engines.
            </p>
            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs text-purple-200">
              <strong>Key Guarantee:</strong> Your uploaded photos and prompt descriptions are
              <strong> never transmitted to, uploaded to, or stored on any external server or database</strong>.
              When you close or reload the page, temporary image data in RAM is discarded automatically.
            </div>
          </section>

          {/* Section 2: Advertising & Cookies */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <Cookie className="w-4 h-4 text-amber-400" />
              2. Advertising &amp; Third-Party Cookies
            </h3>
            <p>
              To keep MemeLoop Studio free for everyone without paywalls or subscriptions, we may display
              non-intrusive advertisements delivered by third-party advertising partners, including Google.
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-400 pl-2">
              <li>
                <strong>Advertising Cookies:</strong> Third-party vendors, including Google, use cookies
                to serve relevant ads based on a visitor&apos;s prior visits to this website or other websites
                across the Internet.
              </li>
              <li>
                <strong>Personalized Ads:</strong> Advertising cookies enable Google and its certified partners
                to display tailored content based on your browsing interests. You may disable non-essential
                cookies anytime in your browser settings.
              </li>
              <li>
                <strong>Managing Ad Preferences:</strong> You may opt out of personalized
                advertising at any time by visiting{' '}
                <a
                  href="https://myadcenter.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 underline font-semibold"
                >
                  Google My Ad Center
                </a>{' '}
                or via the Digital Advertising Alliance at{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 underline font-semibold"
                >
                  www.aboutads.info/choices
                </a>.
              </li>
            </ul>
          </section>

          {/* Section 3: Local Storage */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              3. Web Browser Local Storage
            </h3>
            <p>
              Our application uses your browser&apos;s native <code>localStorage</code> feature strictly
              for saving your personal meme history when you click <em>&quot;Save Meme&quot;</em>. This data resides
              solely on your device and can be cleared at any time via your browser settings or by clicking
              the delete button in the <em>&quot;My Memes&quot;</em> library.
            </p>
          </section>

          {/* Section 4: GDPR & CCPA Compliance */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-400" />
              4. GDPR &amp; CCPA/CPRA Privacy Rights
            </h3>
            <p className="text-xs">
              If you reside in the European Economic Area (EEA), United Kingdom, or California (USA),
              you possess legal rights regarding your personal data:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                <strong className="text-white block mb-0.5">GDPR Rights (EEA/UK)</strong>
                The right to access, rectify, or erase your data, and the right to object to automated profiling.
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
                <strong className="text-white block mb-0.5">CCPA/CPRA Rights (California)</strong>
                The right to know what personal information is collected, and the right to opt-out of the sale or sharing of personal data.
              </div>
            </div>
            <p className="text-xs text-slate-400">
              Because MemeLoop Studio does not collect email addresses, names, or user accounts, we do
              not sell, rent, or trade your personal information.
            </p>
          </section>

          {/* Section 5: Children's Privacy */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <Eye className="w-4 h-4 text-pink-400" />
              5. Children&apos;s Privacy Protection (COPPA)
            </h3>
            <p className="text-xs">
              MemeLoop Studio does not knowingly collect any personally identifiable information from
              children under the age of 13. Because all image processing runs locally inside the browser,
              no personal user records or uploaded files are stored on our servers.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-900/90 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-md cursor-pointer"
          >
            I Understand &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
