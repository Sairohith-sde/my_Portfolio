import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, Mail, Layers, BookOpen, Code2, Mic } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

const ROLES = [
  'Full-Stack Software Engineer',
  'Applied AI & LLM Systems Engineer',
  'Agentic Automations Workflow Builder'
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
    <section id="hero" className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main 2-Column Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Headline, Bio & CTAs (lg:col-span-7) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs font-mono shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{portfolioData.personal.status}</span>
          </div>

          {/* Name & Headline */}
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                {portfolioData.personal.name}
              </span>
            </h1>

            {/* Dynamic Animated Role Switcher */}
            <div className="h-10 flex items-center">
              <span className="font-mono text-lg sm:text-2xl text-slate-300 flex items-center gap-1">
                <span className="text-cyan-400 font-bold">&gt;</span>
                <span>{displayText}</span>
                <span className="w-2.5 h-5 bg-cyan-400 animate-pulse ml-0.5" />
              </span>
            </div>
          </div>

          {/* Bio paragraph */}
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {portfolioData.personal.bio}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://vocalrohithai.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white shadow-lg shadow-purple-500/25 active:scale-95 transition-all border border-purple-400/30 group"
            >
              <Mic className="w-4 h-4 text-cyan-300 animate-pulse group-hover:scale-110 transition-transform" />
              <span>Talk to VocalRohith AI</span>
              <span className="text-[10px] bg-emerald-400/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono border border-emerald-400/30">Live Voice</span>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 active:scale-95 transition-all"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 active:scale-95 transition-all"
            >
              <span>Contact Me</span>
              <Mail className="w-4 h-4 text-slate-400" />
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-1 text-slate-400 text-sm font-mono">
            <span className="text-slate-500 text-xs">CONNECT:</span>
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 hover:text-cyan-300 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Editorial Portrait (lg:col-span-5) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end relative"
        >
          {/* Subtle cinematic radial backlighting */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-88 h-72 sm:h-88 bg-gradient-radial from-cyan-500/15 via-blue-700/10 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

          {/* Integrated Portrait Container */}
          <div className="relative z-10 w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px] flex flex-col items-center group">
            <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-cyan-500/25 via-transparent to-emerald-500/20 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-slate-700/70 group-hover:border-cyan-400/40 ring-1 ring-white/10 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)] bg-slate-900 transition-all duration-500">
              <img
                src="/sai-rohith-portrait.jpg"
                alt="Sai Rohith - Software Engineer & Applied AI Developer"
                className="w-full h-full object-cover object-top select-none pointer-events-none group-hover:scale-[1.02] transition-transform duration-500"
              />
              {/* Subtle Edge Integration */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 ring-1 ring-inset ring-cyan-400/10 rounded-3xl pointer-events-none" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recruiter 5-Second Snapshot Bento Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-14 relative z-10"
      >
        <div className="rounded-2xl bg-gradient-to-r from-slate-900/80 via-slate-900/60 to-slate-900/80 border border-slate-800/80 p-6 sm:p-7 backdrop-blur-md text-left hover:border-slate-700 transition-all">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-800/80 mb-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <Terminal className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-mono tracking-wide">
                  RECRUITER_SNAPSHOT.json
                </h3>
                <p className="text-xs text-slate-400">5-Second Direct Technical Evaluation</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start md:self-auto px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{portfolioData.recruiterSnapshot.availability}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Education */}
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-slate-800/80 text-cyan-400 shrink-0 border border-white/5">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">Education</p>
                <p className="text-sm font-semibold text-slate-100 mt-0.5">
                  {portfolioData.recruiterSnapshot.education}
                </p>
              </div>
            </div>

            {/* Core Tech Stack */}
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-slate-800/80 text-emerald-400 shrink-0 border border-white/5">
                <Code2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">Core Tech Stack</p>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {portfolioData.recruiterSnapshot.coreStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-800 text-slate-200 border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Specialization */}
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-slate-800/80 text-cyan-400 shrink-0 border border-white/5">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-mono">Specialization</p>
                <p className="text-xs font-medium text-slate-300 leading-relaxed mt-0.5">
                  {portfolioData.recruiterSnapshot.specialization}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}