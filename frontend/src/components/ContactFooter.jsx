import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export default function ContactFooter({ profile, onOpenChat }) {
  const [copiedField, setCopiedField] = useState('');

  const email = profile?.contact?.email || 'chaitanyaarora2006@gmail.com';
  const phone = profile?.contact?.phone || '+91-9599758527';
  const github = profile?.contact?.github || 'https://github.com/Chaitanya14e';
  const linkedin = profile?.contact?.linkedin || 'https://www.linkedin.com/in/chaitanya-arora-rs/';

  const copyText = (field, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 1800);
  };

  return (
    <footer id="contact" className="portfolio-page min-h-screen flex flex-col justify-center py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="rounded-3xl bg-gradient-to-br from-[#111725] to-[#0B0F17] border border-slate-800/90 p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.22em] text-[#E2A856]">
              Get In Touch
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
              Let&apos;s build reliable AI &amp; backend systems together.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl">
              Available for Backend AI Engineering, Agentic RAG, and Full-Stack Software Engineering internships or collaborations.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E2A856] hover:bg-[#ebb76d] text-[#080B11] font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                Send an Email
              </a>
              <button
                type="button"
                onClick={onOpenChat}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 hover:border-slate-600 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
              >
                Ask Portfolio AI
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl bg-[#080B11]/90 border border-slate-800 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-4 h-4 text-[#E2A856] shrink-0" />
                <span className="text-xs sm:text-sm font-mono text-slate-200 truncate">{email}</span>
              </div>
              <button
                type="button"
                onClick={() => copyText('email', email)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
                aria-label="Copy email"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="rounded-xl bg-[#080B11]/90 border border-slate-800 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <Phone className="w-4 h-4 text-[#E2A856] shrink-0" />
                <span className="text-xs sm:text-sm font-mono text-slate-200 truncate">{phone}</span>
              </div>
              <button
                type="button"
                onClick={() => copyText('phone', phone)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
                aria-label="Copy phone"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-[#080B11]/90 border border-slate-800 hover:border-slate-700 p-3.5 flex items-center gap-2.5 text-xs font-mono text-slate-200 transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-[#E2A856]" />
                GitHub
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-[#080B11]/90 border border-slate-800 hover:border-slate-700 p-3.5 flex items-center gap-2.5 text-xs font-mono text-slate-200 transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-[#E2A856]" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800/70 text-xs text-slate-500 font-mono">
          <span>© {CURRENT_YEAR} Chaitanya Arora. All rights reserved.</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#E2A856]" />
            {profile?.location || 'New Delhi, India'}
          </span>
        </div>
      </div>
    </footer>
  );
}
