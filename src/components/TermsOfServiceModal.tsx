import React from 'react';
import { X, FileText, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

interface TermsOfServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsOfServiceModal: React.FC<TermsOfServiceModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[85vh] flex flex-col bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/95 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pink-600/20 border border-pink-500/40 flex items-center justify-center text-pink-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <span>Terms of Service</span>
                <span className="text-[10px] font-mono uppercase bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">
                  Standard Web License
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Last Updated: November 2026 • Free Creative License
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
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              1. Acceptance of Terms
            </h3>
            <p>
              By accessing or using <strong>MemeLoop Studio</strong> (&quot;the Service&quot;), you agree to be bound
              by these Terms of Service. If you do not agree to these terms, please do not use the application.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              2. Meme Ownership &amp; Intellectual Property
            </h3>
            <p>
              <strong>You own 100% of the memes you create.</strong> MemeLoop Studio does not claim any
              copyright, trademark, or proprietary interest in the animated GIFs, WebM videos, or PNG meme
              cards you generate using our tool.
            </p>
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-300 space-y-1">
              <div>
                <strong>Commercial &amp; Social Freedom:</strong> You are free to share, publish, monetize,
                and distribute your generated memes across YouTube, TikTok, X (Twitter), Reddit, Instagram,
                Discord, and commercial brand channels without paying royalties to MemeLoop Studio.
              </div>
              <div className="text-slate-400 text-[11px] pt-1">
                Note: You are solely responsible for ensuring any custom photos or copyrighted slogans you
                upload or type do not infringe upon the intellectual property rights of third parties.
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              3. Acceptable Use Policy
            </h3>
            <p className="text-xs">
              MemeLoop Studio is designed for creative expression, comedy, and satirical entertainment.
              You agree not to use the Service to generate or distribute content that:
            </p>
            <ul className="list-disc list-inside space-y-1 text-xs text-slate-400 pl-2">
              <li>Promotes violence, terrorism, illegal acts, or severe self-harm.</li>
              <li>Constitutes harassment, defamation, stalking, or targeted hate speech.</li>
              <li>Generates non-consensual sexually explicit imagery or deepfakes.</li>
              <li>Distributes malware, phishing campaigns, or fraudulent scams.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-2">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              4. Disclaimer of Warranties &amp; Limitation of Liability
            </h3>
            <p className="text-xs text-slate-400">
              THE SERVICE IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES
              OF ANY KIND, EITHER EXPRESS OR IMPLIED. MEMELOOP STUDIO DOES NOT WARRANT THAT THE SERVICE WILL
              BE UNINTERRUPTED, ERROR-FREE, OR SECURE. IN NO EVENT SHALL MEMELOOP STUDIO BE LIABLE FOR ANY
              DIRECT, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES ARISING FROM YOUR USE OF THE SERVICE.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-900/90 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-bold rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-md cursor-pointer"
          >
            I Agree &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
