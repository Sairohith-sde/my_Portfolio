import React from 'react';
import { motion } from 'framer-motion';
import { Workflow, Mic, ShieldCheck, Rocket, FileCode2 } from 'lucide-react';

const TRACKS = [
  {
    id: 'agents',
    label: 'Multi-Agent Workflows',
    project: 'Agentflow AI',
    icon: Workflow,
    pathLeft: 'M 170 140 C 260 140, 290 48, 390 48',
    pathRight: 'M 610 48 C 710 48, 740 140, 830 140',
    dur: '3.4s',
    begin: '0s',
    beginRight: '1.7s',
  },
  {
    id: 'voice',
    label: 'Voice & RAG Systems',
    project: 'VocalRohith AI · Sahayak AI',
    icon: Mic,
    pathLeft: 'M 170 140 L 390 140',
    pathRight: 'M 610 140 L 830 140',
    dur: '2.9s',
    begin: '0.6s',
    beginRight: '2.05s',
  },
  {
    id: 'tooling',
    label: 'Static Analysis & Tooling',
    project: 'GreenOps · StudentPaste',
    icon: ShieldCheck,
    pathLeft: 'M 170 140 C 260 140, 290 232, 390 232',
    pathRight: 'M 610 232 C 710 232, 740 140, 830 140',
    dur: '3.8s',
    begin: '1.1s',
    beginRight: '3.0s',
  },
];

export default function BuildFlow() {
  return (
    <section
      id="flow"
      className="relative overflow-hidden band-navy border-y border-white/5 py-24 sm:py-28"
    >
      {/* Subtle Dot-Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,black,transparent)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Watermark + Foreground Editorial Heading */}
        <div className="relative text-center mb-16 sm:mb-20 select-none">
          <p
            aria-hidden="true"
            className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight uppercase text-white/[0.04] leading-none"
          >
            HOW I BUILD
          </p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="-mt-7 sm:-mt-10 lg:-mt-12"
          >
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              From Spec to{' '}
              <span className="font-serif italic font-normal text-[#22d3ee] text-[1.15em]">
                Production
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-xl mx-auto">
              Every project follows a deterministic pipeline from clean architecture specs to live, observable deployments.
            </p>
          </motion.div>
        </div>

        {/* Desktop Animated SVG Node-and-Path Flowchart */}
        <div className="hidden lg:block relative max-w-5xl mx-auto">
          <div className="relative h-[280px]">
            <svg
              viewBox="0 0 1000 280"
              className="absolute inset-0 w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <filter id="cyanGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(34,211,238,0.22)" />
                  <stop offset="50%" stopColor="rgba(34,211,238,0.65)" />
                  <stop offset="100%" stopColor="rgba(34,211,238,0.22)" />
                </linearGradient>
              </defs>

              {TRACKS.map((track) => (
                <g key={track.id}>
                  {/* Base curved rails */}
                  <path
                    d={track.pathLeft}
                    fill="none"
                    stroke="url(#pathGrad)"
                    strokeWidth="2"
                  />
                  <path
                    d={track.pathRight}
                    fill="none"
                    stroke="url(#pathGrad)"
                    strokeWidth="2"
                  />

                  {/* Animated glowing pulse (Left -> Center) */}
                  <circle r="4.5" fill="#67e8f9" filter="url(#cyanGlow)">
                    <animateMotion
                      dur={track.dur}
                      begin={track.begin}
                      repeatCount="indefinite"
                      path={track.pathLeft}
                    />
                  </circle>

                  {/* Animated glowing pulse (Center -> Right) */}
                  <circle r="4.5" fill="#67e8f9" filter="url(#cyanGlow)">
                    <animateMotion
                      dur={track.dur}
                      begin={track.beginRight}
                      repeatCount="indefinite"
                      path={track.pathRight}
                    />
                  </circle>
                </g>
              ))}
            </svg>

            {/* Left Node: Problem / Spec */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[176px]">
              <div className="px-5 py-4 rounded-2xl bg-[#0c1220]/95 border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.6)] text-center">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-slate-200 flex items-center justify-center mx-auto mb-2">
                  <FileCode2 className="w-4 h-4 text-[#22d3ee]" />
                </div>
                <p className="text-sm font-bold text-white">Problem / Spec</p>
                <p className="text-[11px] font-mono text-slate-400 mt-0.5">Architecture first</p>
              </div>
            </div>

            {/* Center 3 Track Pill Nodes */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-[240px] flex flex-col justify-between py-2">
              {TRACKS.map((track) => {
                const Icon = track.icon;
                return (
                  <div
                    key={track.id}
                    data-card="true"
                    className="px-4 py-3 rounded-xl bg-[#0a1324]/95 border border-cyan-400/25 hover:border-cyan-400/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)] text-center transition-colors"
                  >
                    <div className="flex items-center justify-center gap-2 text-xs font-semibold text-white">
                      <Icon className="w-3.5 h-3.5 text-[#22d3ee] shrink-0" />
                      <span>{track.label}</span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5">{track.project}</p>
                  </div>
                );
              })}
            </div>

            {/* Right Node: Production Deploy */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[176px]">
              <div className="px-5 py-4 rounded-2xl bg-[#081a2c]/95 border border-cyan-400/55 shadow-[0_0_40px_rgba(34,211,238,0.22)] text-center">
                <div className="w-8 h-8 rounded-lg bg-cyan-400/15 border border-cyan-400/35 text-[#22d3ee] flex items-center justify-center mx-auto mb-2">
                  <Rocket className="w-4 h-4" />
                </div>
                <p className="text-sm font-bold text-white">Production Deploy</p>
                <p className="text-[11px] font-mono text-cyan-300/80 mt-0.5">Live & scalable</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Pipeline */}
        <div className="lg:hidden flex flex-col items-center gap-3 max-w-md mx-auto">
          <div className="w-full px-5 py-4 rounded-2xl bg-[#0c1220]/95 border border-white/15 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-white">
              <FileCode2 className="w-4 h-4 text-[#22d3ee]" />
              <span>Problem / Spec</span>
            </div>
            <p className="text-[11px] font-mono text-slate-400 mt-1">Architecture first</p>
          </div>

          <div className="w-[2px] h-8 bg-gradient-to-b from-cyan-400/60 to-cyan-400/20 relative">
            <span className="w-2 h-2 rounded-full bg-[#22d3ee] shadow-[0_0_10px_#22d3ee] absolute -left-[3px] top-1/2 animate-ping" />
          </div>

          <div className="w-full space-y-2.5">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.id}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0a1324]/95 border border-cyan-400/25 flex items-center gap-3 text-left"
                >
                  <div className="p-2 rounded-lg bg-cyan-400/10 text-[#22d3ee] shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{track.label}</p>
                    <p className="text-[11px] font-mono text-slate-400">{track.project}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="w-[2px] h-8 bg-gradient-to-b from-cyan-400/20 to-cyan-400/70" />

          <div className="w-full px-5 py-4 rounded-2xl bg-[#081a2c]/95 border border-cyan-400/55 shadow-[0_0_32px_rgba(34,211,238,0.18)] text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-white">
              <Rocket className="w-4 h-4 text-[#22d3ee]" />
              <span>Production Deploy</span>
            </div>
            <p className="text-[11px] font-mono text-cyan-300/80 mt-1">Live & scalable</p>
          </div>
        </div>
      </div>
    </section>
  );
}
