import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Layers,
  Mic,
  Award,
  AudioWaveform,
  GitBranch,
  LayoutGrid,
  Workflow,
  Rocket,
  GraduationCap,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';
import CornerButton from './CornerButton';

const ROLES = [
  'Full-Stack Software Engineer',
  'Applied AI & LLM Systems Engineer',
  'Agentic Automations Workflow Builder'
];

const PROOF_PILLS = [
  {
    icon: LayoutGrid,
    label: '5 Live Shipped Apps',
    pos: 'lg:top-8 lg:-left-16',
    delay: 0.25,
  },
  {
    icon: AudioWaveform,
    label: '< 400ms Voice AI',
    pos: 'lg:top-20 lg:-right-14',
    delay: 0.35,
  },
  {
    icon: GitBranch,
    label: '5-Agent Loop',
    pos: 'lg:bottom-20 lg:-left-12',
    delay: 0.45,
  },
  {
    icon: Award,
    label: "Idea2Impact '26 Nominee",
    pos: 'lg:bottom-8 lg:-right-12',
    delay: 0.55,
  },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    let timer;

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && displayText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 250);
    } else {
      const updateSpeed = isDeleting ? 40 : 75;
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.substring(0, displayText.length - 1)
            : currentRole.substring(0, displayText.length + 1)
        );
      }, updateSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#05070d]"
    >
      {/* Atmospheric Deep Navy Backdrop & Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_60%_at_75%_40%,rgba(6,78,118,0.32),transparent_65%),radial-gradient(ellipse_55%_45%_at_18%_12%,rgba(14,116,144,0.16),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-55 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_40%,black,transparent)]"
      />

      <div className="relative z-10 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Main 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Headline, Bio & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0c101a]/90 border border-white/10 text-slate-300 text-xs font-mono shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <span>{portfolioData.personal.status}</span>
            </div>

            {/* Editorial Two-Font Headline */}
            <div className="space-y-2.5">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
                Hi, I'm {portfolioData.personal.name}
              </h1>
              <p className="text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
                Building AI systems that{' '}
                <span className="font-serif italic font-normal text-[#22d3ee] text-[1.16em] tracking-normal">
                  actually ship.
                </span>
              </p>

              {/* Subtle Typewriter Role Line */}
              <div className="h-7 flex items-center pt-1">
                <span className="font-mono text-sm sm:text-base text-slate-400 flex items-center gap-1.5">
                  <span className="text-[#22d3ee] font-bold">&gt;</span>
                  <span>{displayText}</span>
                  <span className="w-2 h-4 bg-[#22d3ee] animate-pulse ml-0.5" />
                </span>
              </div>
            </div>

            {/* Bio paragraph */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
              {portfolioData.personal.bio}
            </p>

            {/* Unified Action CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <CornerButton href="#projects" variant="cyan">
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </CornerButton>

              <a
                href="https://vocalrohithai.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-[#0c1220] hover:bg-cyan-400/10 text-cyan-200 border border-cyan-400/25 hover:border-cyan-400/55 active:scale-[0.98] transition-all"
              >
                <Mic className="w-4 h-4 text-[#22d3ee]" />
                <span>Talk to VocalRohith AI</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-[#0c101a] hover:bg-slate-800/90 text-slate-200 border border-white/10 hover:border-white/20 active:scale-[0.98] transition-all"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-1 text-slate-500 text-xs font-mono">
              <span>CONNECT:</span>
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-slate-400 hover:text-[#22d3ee] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <span className="text-slate-700">·</span>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-slate-400 hover:text-[#22d3ee] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Radial Concentric Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end relative py-4 lg:py-8"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[350px] lg:mr-8 flex flex-col items-center">
              {/* Subtle Concentric Orbital Rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] rounded-full border border-cyan-400/12"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] sm:w-[540px] sm:h-[540px] rounded-full border border-cyan-400/7"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-cyan-500/12 blur-3xl"
              />

              {/* Portrait Card (Exact Original Image Preserved) */}
              <div className="relative z-10 w-full group">
                <div className="absolute -inset-0.5 rounded-[26px] bg-gradient-to-b from-cyan-400/30 via-white/5 to-cyan-500/15 opacity-75 group-hover:opacity-100 blur-[1px] transition-opacity duration-500 pointer-events-none" />
                <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 bg-[#0c101a] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.9)]">
                  <img
                    src="/sai-rohith-portrait.jpg"
                    alt="Sai Rohith - Software Engineer & Applied AI Developer"
                    className="w-full h-full object-cover object-top select-none pointer-events-none group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070d]/45 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Desktop Floating Proof Pills (outside the face area) */}
              {PROOF_PILLS.map((pill) => {
                const Icon = pill.icon;
                return (
                  <motion.div
                    key={pill.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: pill.delay }}
                    className={`hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0a101d]/90 backdrop-blur-md border border-white/12 shadow-[0_12px_30px_rgba(0,0,0,0.6)] text-xs font-medium text-slate-100 whitespace-nowrap z-20 absolute ${pill.pos}`}
                  >
                    <Icon className="w-3.5 h-3.5 text-[#22d3ee] shrink-0" />
                    <span>{pill.label}</span>
                  </motion.div>
                );
              })}

              {/* Mobile / Tablet 2x2 Proof Pills Grid */}
              <div className="grid grid-cols-2 gap-2.5 w-full mt-5 lg:hidden relative z-20">
                {PROOF_PILLS.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <div
                      key={pill.label}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#0a101d]/90 border border-white/10 text-[11px] font-medium text-slate-200"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#22d3ee] shrink-0" />
                      <span className="truncate">{pill.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Agentic Solutions & Engineering Capabilities Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 relative z-10"
        >
          <div className="rounded-2xl bg-[#0a0e18]/90 border border-white/10 p-6 sm:p-7 backdrop-blur-md text-left hover:border-cyan-400/25 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/8 mb-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#22d3ee]">
                  AGENTIC_SOLUTIONS
                </p>
                <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
                  What I Build for Founders, Teams & Businesses
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start md:self-auto px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{portfolioData.recruiterSnapshot.availability}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-400/10 text-[#22d3ee] shrink-0 border border-cyan-400/20">
                  <Workflow className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Agentic Workflows</p>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    Autonomous multi-agent pipelines connecting Gmail, Slack, Sheets & custom tools with self-healing runs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-400/10 text-[#22d3ee] shrink-0 border border-cyan-400/20">
                  <AudioWaveform className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Voice & RAG Assistants</p>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    Low-latency voice twins and grounded AI chatbots trained on your docs, FAQs, and business knowledge.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-400/10 text-[#22d3ee] shrink-0 border border-cyan-400/20">
                  <Rocket className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Custom Web & MVP Builds</p>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    Production-ready Next.js & FastAPI apps shipped end-to-end for startups and rapid product launches.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#22d3ee]" />
                <span>{portfolioData.recruiterSnapshot.education}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#22d3ee]" />
                <span>5 Live Production Deployments</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
