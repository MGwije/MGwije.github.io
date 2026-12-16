import React, { useState } from 'react';
import {
  ArrowLeft,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  Shield,
  Scale,
  MessageSquare,
  Loader2,
  Sparkles,
  RefreshCw,
} from 'lucide-react';

interface PageProps {
  onNavigate: (path: string) => void;
}

// FormSubmit delivery target (replace with your opaque FormSubmit hash string after activation to hide even from JS source)
const FORMSUBMIT_TARGET =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_FORMSUBMIT_ID || 'algansiya@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_TARGET}`;

export const ContactUsPage: React.FC<PageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Feedback');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Honeypot bot check
    if (honeypot.trim()) {
      setSubmitStatus('sent');
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill out your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          _subject: `[MemeLoop Studio] ${topic} — from ${name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      if (response.ok) {
        setSubmitStatus('sent');
      } else {
        setSubmitStatus('error');
        setError('Unable to send right now. Please try again in a moment.');
      }
    } catch {
      setSubmitStatus('error');
      setError('Network error while sending your message. Please check your connection and try again.');
    } finally {
      setIsSending(false);
    }
  };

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
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Typical response: 24–48 hours</span>
        </span>
      </div>

      {/* Hero Header */}
      <header className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-white via-purple-50/70 to-white dark:from-slate-900 dark:via-purple-950/30 dark:to-slate-900 border border-slate-200 dark:border-slate-800 shadow-md dark:shadow-xl space-y-2.5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-600/20 border border-purple-200 dark:border-purple-500/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Contact Us
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              Questions, template requests, bug reports, privacy requests, or copyright inquiries
            </p>
          </div>
        </div>
      </header>

      {/* Two-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Contact Form */}
        <section className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg">
          {submitStatus === 'sent' ? (
            <div className="py-8 flex flex-col items-center text-center gap-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Message Sent Successfully!</h2>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-md leading-relaxed">
                Thank you, <strong>{name}</strong>! Your message regarding <strong>{topic}</strong> has
                been received by the MemeLoop Studio team. We&apos;ll reply to <strong>{email}</strong>{' '}
                within 24–48 business hours.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitStatus('idle');
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-300 dark:border-slate-700 transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Send Another Message</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <MessageSquare className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">Send Us a Message</h2>
              </div>

              {/* Hidden anti-spam honeypot field */}
              <input
                type="text"
                name="_honey"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {error && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-500/40 text-red-700 dark:text-red-200 text-xs font-semibold">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white rounded-xl border border-slate-300 dark:border-slate-700 focus:border-purple-500 outline-none placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Your Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white rounded-xl border border-slate-300 dark:border-slate-700 focus:border-purple-500 outline-none placeholder-slate-400 dark:placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-topic" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white rounded-xl border border-slate-300 dark:border-slate-700 focus:border-purple-500 outline-none"
                >
                  <option value="General Feedback">General Feedback &amp; Suggestions</option>
                  <option value="Template Request">Request a New Original Meme Template</option>
                  <option value="Bug Report">Report a Technical Issue / Bug</option>
                  <option value="Privacy Request">Privacy &amp; Data Request</option>
                  <option value="Copyright / DMCA">Copyright / DMCA Inquiry</option>
                  <option value="Business & Partnerships">Business &amp; Partnerships</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help, suggest a new meme template format, or share feedback..."
                  className="px-3 py-2.5 text-xs sm:text-sm bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white rounded-xl border border-slate-300 dark:border-slate-700 focus:border-purple-500 outline-none resize-none placeholder-slate-400 dark:placeholder-slate-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 text-white text-xs sm:text-sm font-extrabold shadow-lg transition-all active:scale-95 cursor-pointer disabled:opacity-60"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </section>

        {/* Right: How We Can Help & Quick Policies (No Private Email Exposed) */}
        <aside className="lg:col-span-5 flex flex-col gap-4">
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg space-y-4">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2.5">
              How We Can Help
            </h2>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                  Template &amp; Feature Suggestions
                </span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Want a new original illustrated meme format or animated character action? Choose{' '}
                  <strong className="text-slate-800 dark:text-slate-200">Template Request</strong> in the form and describe it.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Privacy &amp; Data Inquiries
                </span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Questions regarding GDPR, CCPA, or cookie preferences? Select{' '}
                  <strong className="text-slate-800 dark:text-slate-200">Privacy Request</strong> and our team will respond within 24–48 hours.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1">
                <span className="font-bold text-slate-900 dark:text-slate-200 flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  Copyright &amp; DMCA Notices
                </span>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  For intellectual property or DMCA notices, choose <strong className="text-slate-800 dark:text-slate-200">Copyright / DMCA</strong> in
                  the form and include all required details from our DMCA page.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-lg space-y-2.5 text-xs">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">Helpful Resources</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Looking for details on commercial meme rights, cookie preferences, or local privacy?
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold border border-slate-300 dark:border-slate-700"
              >
                About Us
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/privacy-policy');
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold border border-slate-300 dark:border-slate-700"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms');
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold border border-slate-300 dark:border-slate-700"
              >
                Terms of Service
              </a>
              <a
                href="/dmca"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/dmca');
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold border border-slate-300 dark:border-slate-700"
              >
                DMCA Notice
              </a>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
};
