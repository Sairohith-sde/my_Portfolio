import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Copy, Check, Mail, Mic, Sparkles, Workflow, Layers, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import CornerButton from './CornerButton';
import { portfolioData } from '../data/portfolioData';

const ENGAGEMENT_OPTIONS = [
  {
    id: 'agentic',
    label: 'Agentic Automation',
    icon: Workflow,
    subject: 'Agentic Automation Project Inquiry',
    body: 'Hi Sai Rohith,\n\nI have a workflow I would like to automate with AI agents:\n',
  },
  {
    id: 'voice',
    label: 'Voice / RAG AI Agent',
    icon: Mic,
    subject: 'Custom Voice / RAG AI Agent Inquiry',
    body: 'Hi Sai Rohith,\n\nI am interested in building a custom Voice or RAG AI assistant:\n',
  },
  {
    id: 'mvp',
    label: 'Full-Stack Build / Role',
    icon: Layers,
    subject: 'Full-Stack Build or Role Opportunity',
    body: 'Hi Sai Rohith,\n\nI would love to discuss a build or engineering opportunity:\n',
  },
];

export default function Contact() {
  const [selected, setSelected] = useState(ENGAGEMENT_OPTIONS[0]);
  const [copied, setCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState(false);

  const email = portfolioData.personal.email;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}&su=${encodeURIComponent(selected.subject)}&body=${encodeURIComponent(selected.body)}`;
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
    selected.subject
  )}&body=${encodeURIComponent(selected.body)}`;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSendEmailClick = () => {
    // Also copy email as a zero-friction fallback in case popups/mail handlers are blocked
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopied(true);
    setActionNotice(true);
    setTimeout(() => setCopied(false), 2600);
    setTimeout(() => setActionNotice(false), 4500);
  };

  return (
    <section id="contact" className="bg-[#050505] border-t border-white/5 py-24 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto px-4 sm:px-6 text-center"
      >
        {/* Minimal Eyebrow */}
        <p className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-[#e8ff19] mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>START_A_PROJECT</span>
        </p>

        {/* Editorial Headline */}
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
          Let's automate your{' '}
          <span className="font-serif italic font-normal text-[#e8ff19] text-[1.12em]">
            next big workflow.
          </span>
        </h2>

        <p className="text-slate-400 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
          Custom AI agents, voice assistants, and full-stack builds for founders & teams — also open to select engineering roles.
        </p>

        {/* 3-Step How We Work Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-left">
          {[
            { step: '01', title: 'Quick Scope (15 min)', desc: 'Share the workflow or MVP you want automated.' },
            { step: '02', title: 'Build & Preview', desc: 'Live demo links shared as milestones ship.' },
            { step: '03', title: 'Live Handover', desc: 'Deployed, documented, and ready for your team.' },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#0a0a0a]/90 border border-white/10 p-4 hover:border-[#e8ff19]/35 transition-colors"
            >
              <span className="text-[11px] font-mono font-bold text-[#e8ff19]">
                {item.step}
              </span>
              <p className="text-xs sm:text-sm font-bold text-white mt-1">{item.title}</p>
              <p className="text-[11px] text-slate-400 leading-relaxed mt-0.5">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Single Sleek Glass Contact Card */}
        <div
          data-card="true"
          className="mt-6 rounded-3xl bg-[#0b0b0b]/90 border border-white/10 p-6 sm:p-10 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md space-y-8"
        >
          {/* Engagement Selector Pills */}
          <div className="space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500">
              What are you looking to build?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {ENGAGEMENT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = selected.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelected(opt)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#e8ff19]/15 text-[#e8ff19] border-[#e8ff19]/50 shadow-[0_0_20px_rgba(232,255,25,0.12)]'
                        : 'bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:border-white/25'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct Email Copy Strip */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-[#050505]/90 border border-white/10 max-w-lg mx-auto">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              onClick={handleSendEmailClick}
              className="flex items-center gap-2.5 text-sm sm:text-base font-mono font-semibold text-white hover:text-[#e8ff19] transition-colors truncate"
            >
              <Mail className="w-4 h-4 text-[#e8ff19] shrink-0" />
              <span className="truncate">{email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-colors cursor-pointer shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Primary Action CTA: Opens Gmail Compose in browser (works even without desktop Outlook!) */}
          <div className="flex flex-col items-center gap-3 pt-1">
            <CornerButton
              href={gmailUrl}
              target="_blank"
              rel="noreferrer"
              onClick={handleSendEmailClick}
              variant="accent"
              className="px-8 py-3.5"
            >
              <span>Send Email</span>
              <ArrowRight className="w-4 h-4" />
            </CornerButton>

            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-[#f4ff80] transition-colors"
            >
              <span>or open default mail app</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>

            <p className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-400 pt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Usually replies within 24 hours</span>
            </p>

            <AnimatePresence>
              {actionNotice && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="text-xs font-mono text-emerald-400"
                >
                  Opening Gmail compose · {email} copied to clipboard
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Quiet Links Row */}
          <div className="pt-5 border-t border-white/8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#e8ff19] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#e8ff19] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://vocalrohithai.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#e8ff19] transition-colors"
            >
              <Mic className="w-3.5 h-3.5 text-[#e8ff19]" />
              <span>VocalRohith AI</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
