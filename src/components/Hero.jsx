import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Mic,
  Workflow,
  AudioWaveform,
  Rocket,
  Sparkles,
  GraduationCap,
  Layers,
  ShieldCheck,
  Terminal,
  Cpu,
} from 'lucide-react';
import CornerButton from './CornerButton';
import { portfolioData } from '../data/portfolioData';

// Crisp bespoke live mini-UI visuals for each flagship build in the hero showreel
function MiniVisual({ id }) {
  if (id === 'vocalrohith') {
    const bars = [26, 52, 82, 46, 94, 62, 34, 78, 56, 40, 88, 48, 30];
    return (
      <div className="h-24 w-full flex items-center justify-center gap-1 px-4 rounded-xl bg-[#050505] border border-white/5 overflow-hidden">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            animate={{ height: [`${Math.max(18, h * 0.45)}%`, `${h}%`, `${Math.max(18, h * 0.55)}%`] }}
            transition={{
              duration: 1.4 + (i % 4) * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.08,
            }}
            className="w-1.5 rounded-full bg-gradient-to-t from-[#e8ff19]/30 via-[#e8ff19] to-white"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    );
  }

  if (id === 'agentflow') {
    return (
      <div className="h-24 w-full relative flex items-center justify-between px-4 rounded-xl bg-[#050505] border border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-30" />
        <svg viewBox="0 0 220 70" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <path d="M 38 35 C 72 35, 72 16, 110 16" fill="none" stroke="rgba(232,255,25,0.4)" strokeWidth="1.5" />
          <path d="M 38 35 C 72 35, 72 54, 110 54" fill="none" stroke="rgba(232,255,25,0.4)" strokeWidth="1.5" />
          <path d="M 110 16 C 148 16, 148 35, 182 35" fill="none" stroke="rgba(232,255,25,0.4)" strokeWidth="1.5" />
          <path d="M 110 54 C 148 54, 148 35, 182 35" fill="none" stroke="rgba(232,255,25,0.4)" strokeWidth="1.5" />
        </svg>
        <div className="relative z-10 w-6 h-6 rounded-md bg-white/5 border border-white/15 flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-[#e8ff19]" />
        </div>
        <div className="relative z-10 flex flex-col gap-3">
          <div className="px-2 py-0.5 rounded bg-[#e8ff19]/12 border border-[#e8ff19]/35 text-[8px] font-mono text-[#f9ffb3]">PLAN</div>
          <div className="px-2 py-0.5 rounded bg-[#e8ff19]/12 border border-[#e8ff19]/35 text-[8px] font-mono text-[#f9ffb3]">HEAL</div>
        </div>
        <div className="relative z-10 w-6 h-6 rounded-md bg-[#e8ff19]/20 border border-[#e8ff19]/50 flex items-center justify-center">
          <Workflow className="w-3 h-3 text-[#e8ff19]" />
        </div>
      </div>
    );
  }

  if (id === 'greenops') {
    const metrics = [
      { label: 'O(n²)', w: '88%', color: 'bg-slate-600' },
      { label: 'O(n log n)', w: '42%', color: 'bg-[#e8ff19]/80' },
      { label: 'O(n)', w: '24%', color: 'bg-[#e8ff19]' },
    ];
    return (
      <div className="h-24 w-full flex flex-col justify-center gap-2 px-4 rounded-xl bg-[#050505] border border-white/5">
        {metrics.map((m) => (
          <div key={m.label} className="flex items-center gap-2">
            <span className="text-[9px] font-mono text-slate-400 w-14 text-left shrink-0">{m.label}</span>
            <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
              <div className={`h-full rounded-full ${m.color}`} style={{ width: m.w }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'sahayak') {
    return (
      <div className="h-24 w-full flex items-center justify-center gap-2.5 px-4 rounded-xl bg-[#050505] border border-white/5">
        <div className="px-2.5 py-2 rounded-lg bg-white/[0.04] border border-white/10 text-center">
          <Sparkles className="w-3.5 h-3.5 text-[#e8ff19] mx-auto mb-1" />
          <p className="text-[8px] font-mono text-slate-300">Gemini Cloud</p>
        </div>
        <span className="text-[10px] font-mono text-[#e8ff19]/70">⇄</span>
        <div className="px-2.5 py-2 rounded-lg bg-[#e8ff19]/10 border border-[#e8ff19]/30 text-center">
          <Cpu className="w-3.5 h-3.5 text-[#e8ff19] mx-auto mb-1" />
          <p className="text-[8px] font-mono text-[#f9ffb3]">Ollama Local</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-24 w-full flex flex-col justify-center gap-1.5 px-4 rounded-xl bg-[#050505] border border-white/5 text-left font-mono">
      <div className="flex items-center gap-1.5 mb-0.5">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
        <span className="w-1.5 h-1.5 rounded-full bg-[#e8ff19]" />
        <span className="text-[8px] text-slate-500 ml-1">sync.ts</span>
      </div>
      <p className="text-[9px] text-slate-400"><span className="text-[#e8ff19]">const</span> bridge = sync.connect();</p>
      <p className="text-[9px] text-slate-300">bridge.<span className="text-[#f4ff80]">type</span>(clipboard);</p>
    </div>
  );
}

const SHOWREEL_ITEMS = [
  {
    id: 'vocalrohith',
    title: 'VocalRohith AI',
    meta: '< 400ms Voice Twin',
    href: 'https://vocalrohithai.vercel.app/',
    badge: 'Flagship',
  },
  {
    id: 'agentflow',
    title: 'Agentflow AI',
    meta: '5-Agent Automation',
    href: 'https://agentflow-client.vercel.app/',
    badge: 'Agentic',
  },
  {
    id: 'greenops',
    title: 'GreenOps Auditor',
    meta: 'Big-O Eco Analysis',
    href: 'https://greenops-code-auditor-eight.vercel.app/',
    badge: 'Nominee',
  },
  {
    id: 'sahayak',
    title: 'Sahayak AI',
    meta: 'Dual-Engine Clinical',
    href: 'https://sahayak-portal-nhm.vercel.app/login',
    badge: 'Offline AI',
  },
  {
    id: 'studentpaste',
    title: 'StudentPaste',
    meta: 'Keystroke Sync Tool',
    href: 'https://studentpaste.app',
    badge: 'Live Tool',
  },
];

const HERO_METRICS = [
  { value: '5', label: 'Live Shipped Apps' },
  { value: '< 400ms', label: 'Voice AI Latency' },
  { value: '5-Agent', label: 'Self-Healing Loop' },
  { value: "Idea2Impact '26", label: 'Hackathon Nominee' },
];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#000000]">
      {/* Atmospheric Horizon Arc & Volumetric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_-5%,rgba(232,255,25,0.22),transparent_62%),radial-gradient(ellipse_55%_40%_at_50%_42%,rgba(255,255,255,0.05),transparent_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_72%_65%_at_50%_30%,black,transparent)]"
      />

      {/* Glowing curved horizon edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[450px] sm:top-[485px] left-1/2 -translate-x-1/2 w-[1400px] h-[520px] rounded-[100%] border-t border-[#e8ff19]/20 bg-[radial-gradient(ellipse_60%_25%_at_50%_0%,rgba(232,255,25,0.09),transparent_65%)]"
      />

      {/* CENTERED CINEMATIC STAGE */}
      <div className="relative z-10 pt-24 sm:pt-28 pb-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto text-center">
        {/* Presenter Avatar Pill (Sai Rohith's real portrait, seamlessly integrated!) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#0d0d0d]/90 border border-white/12 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.6)] mb-5"
        >
          <img
            src="/sai-rohith-portrait.jpg"
            alt="Sai Rohith"
            className="w-7 h-7 rounded-full object-cover object-top ring-1 ring-[#e8ff19]/50"
          />
          <span className="text-xs font-medium text-slate-200">
            Sai Rohith
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-600" />
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for Builds
          </span>
        </motion.div>

        {/* Monumental Outcome-Focused Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2.5 max-w-4xl mx-auto"
        >
          <p className="font-serif italic text-xl sm:text-2xl text-slate-300 tracking-wide">
            for founders, teams &amp; modern businesses
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-black tracking-[-0.04em] leading-[1.0] text-white">
            AI Agents That{' '}
            <span className="bg-gradient-to-b from-[#f9ffb3] via-[#e8ff19] to-[#d4eb00] bg-clip-text text-transparent">
              Run Your Ops.
            </span>
          </h1>
        </motion.div>

        {/* Tight Outcome-Driven Value Proposition */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto"
        >
          Replace repetitive manual workflows with autonomous AI agents, voice assistants, and custom apps — shipped from idea to live production.
        </motion.p>

        {/* Exactly 2 Crisp Focal CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <CornerButton
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            variant="accent"
            className="px-7 py-3.5"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </CornerButton>

          <a
            href="https://vocalrohithai.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg font-semibold text-sm bg-[#0d0d0d]/90 hover:bg-[#e8ff19]/10 text-slate-100 hover:text-white border border-white/12 hover:border-[#e8ff19]/45 transition-all active:scale-[0.98]"
          >
            <Mic className="w-4 h-4 text-[#e8ff19]" />
            <span>Talk to My AI Twin</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#e8ff19]/12 text-[#e8ff19] border border-[#e8ff19]/25">
              Live
            </span>
          </a>
        </motion.div>
      </div>

      {/* FULL-BLEED CINEMATIC SHOWREEL STRIP (All 5 Live AI Builds) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full mt-2 pb-12"
      >
        <div className="marquee-container relative overflow-hidden edge-fade-x py-2">
          <div className="marquee-track gap-4 px-2">
            {[...SHOWREEL_ITEMS, ...SHOWREEL_ITEMS].map((item, idx) => (
              <a
                key={`${item.id}-${idx}`}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                data-card="true"
                className="group w-[260px] sm:w-[290px] shrink-0 rounded-2xl bg-[#0b0b0b]/92 border border-white/10 hover:border-[#e8ff19]/45 p-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)] text-left"
              >
                <MiniVisual id={item.id} />
                <div className="mt-3 px-1 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white group-hover:text-[#e8ff19] transition-colors truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 truncate">{item.meta}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.04] text-slate-300 border border-white/10">
                      {item.badge}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#e8ff19] transition-colors" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* CLEAN SINGLE-ROW METRICS BAR */}
      <div className="relative z-10 border-y border-white/8 bg-[#060606]/75 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {HERO_METRICS.map((m) => (
            <div key={m.label}>
              <p className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {m.value}
              </p>
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-slate-400 mt-1">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Agentic Solutions 3-Pillar Strip */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {[
            {
              icon: Workflow,
              title: 'Agentic Workflows',
              desc: 'Autonomous multi-agent pipelines connecting Gmail, Slack, Sheets & custom tools with self-healing runs.',
            },
            {
              icon: AudioWaveform,
              title: 'Voice & RAG Assistants',
              desc: 'Low-latency voice twins and grounded AI chatbots trained on your docs, FAQs, and business knowledge.',
            },
            {
              icon: Rocket,
              title: 'Custom Web & MVP Builds',
              desc: 'Production-ready Next.js & FastAPI apps shipped end-to-end for startups and rapid product launches.',
            },
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                data-card="true"
                className="rounded-2xl bg-[#0b0b0b]/80 border border-white/10 hover:border-[#e8ff19]/35 p-6 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-[#e8ff19]/10 border border-[#e8ff19]/20 text-[#e8ff19] flex items-center justify-center mb-4">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5">{pillar.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{pillar.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
