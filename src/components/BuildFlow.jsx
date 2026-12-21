import React from 'react';
import { motion } from 'framer-motion';
import { Workflow, Mic, ShieldCheck, Rocket, FileCode2 } from 'lucide-react';

// Exact vertical centers for 3 h-[74px] cards inside a h-[280px] container with flex-col justify-between:
// Card 1 center: 37 | Card 2 center: 140 | Card 3 center: 243
const TRACKS = [
  {
    id: 'agents',
    label: 'Multi-Agent Workflows',
    project: 'Agentflow AI',
    icon: Workflow,
    yEnd: 37,
    leftPath: 'M 0 140 C 78 140, 82 37, 160 37',
    rightPath: 'M 0 37 C 78 37, 82 140, 160 140',
    delayLeft: '0s',
    delayRight: '1.1s',
  },
  {
    id: 'voice',
    label: 'Voice & RAG Systems',
    project: 'VocalRohith AI · Sahayak AI',
    icon: Mic,
    yEnd: 140,
    leftPath: 'M 0 140 L 160 140',
    rightPath: 'M 0 140 L 160 140',
    delayLeft: '0.45s',
    delayRight: '1.55s',
  },
  {
    id: 'tooling',
    label: 'Static Analysis & Tooling',
    project: 'GreenOps · StudentPaste',
    icon: ShieldCheck,
    yEnd: 243,
    leftPath: 'M 0 140 C 78 140, 82 243, 160 243',
    rightPath: 'M 0 243 C 78 243, 82 140, 160 140',
    delayLeft: '0.9s',
    delayRight: '2.0s',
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
              <span className="font-serif italic font-normal text-[#e8ff19] text-[1.15em]">
                Production
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-xl mx-auto">
              Every project follows a deterministic pipeline from clean architecture specs to live, observable deployments.
            </p>
          </motion.div>
        </div>

        {/* Desktop Pixel-Locked 5-Column Flowchart */}
        <div className="hidden lg:grid grid-cols-[184px_1fr_256px_1fr_184px] items-center max-w-5xl mx-auto h-[280px]">
          {/* Col 1: Left Node (Problem / Spec) */}
          <div className="relative px-5 py-5 rounded-2xl bg-[#101010]/95 border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.65)] text-center z-10">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-slate-200 flex items-center justify-center mx-auto mb-2.5">
              <FileCode2 className="w-4 h-4 text-[#e8ff19]" />
            </div>
            <p className="text-sm font-bold text-white">Problem / Spec</p>
            <p className="text-[11px] font-mono text-slate-400 mt-0.5">Architecture first</p>
            {/* Right port dot */}
            <span
              aria-hidden="true"
              className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#e8ff19] shadow-[0_0_8px_#e8ff19]"
            />
          </div>

          {/* Col 2: Left SVG Connector Beams (edge-to-edge) */}
          <svg
            viewBox="0 0 160 280"
            preserveAspectRatio="none"
            className="w-full h-[280px] overflow-visible pointer-events-none"
            aria-hidden="true"
          >
            {TRACKS.map((track) => (
              <g key={`left-${track.id}`}>
                {/* Solid crisp base rail */}
                <path
                  d={track.leftPath}
                  fill="none"
                  stroke="rgba(232,255,25,0.28)"
                  strokeWidth="1.75"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Soft outer glow trail */}
                <path
                  d={track.leftPath}
                  fill="none"
                  stroke="rgba(232,255,25,0.55)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  pathLength="100"
                  strokeDasharray="18 120"
                  className="flow-beam-path"
                  style={{
                    animationDelay: track.delayLeft,
                    filter: 'blur(2px)',
                  }}
                />
                {/* Sharp bright core streak */}
                <path
                  d={track.leftPath}
                  fill="none"
                  stroke="#f9ffb3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  pathLength="100"
                  strokeDasharray="16 120"
                  className="flow-beam-path"
                  style={{ animationDelay: track.delayLeft }}
                />
              </g>
            ))}
          </svg>

          {/* Col 3: Center 3 Track Cards (exact h-[74px] to align with SVG y=37, 140, 243) */}
          <div className="h-[280px] flex flex-col justify-between z-10">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.id}
                  data-card="true"
                  className="relative h-[74px] px-4 rounded-xl bg-[#0e0e0e]/95 border border-[#e8ff19]/30 hover:border-[#e8ff19]/70 shadow-[0_10px_30px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center text-center transition-colors"
                >
                  {/* Left port dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#f4ff80]/80"
                  />
                  <div className="flex items-center justify-center gap-2 text-xs font-semibold text-white">
                    <Icon className="w-3.5 h-3.5 text-[#e8ff19] shrink-0" />
                    <span>{track.label}</span>
                  </div>
                  <p className="text-[10px] font-mono text-slate-400 mt-1">{track.project}</p>
                  {/* Right port dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#f4ff80]/80"
                  />
                </div>
              );
            })}
          </div>

          {/* Col 4: Right SVG Connector Beams (edge-to-edge) */}
          <svg
            viewBox="0 0 160 280"
            preserveAspectRatio="none"
            className="w-full h-[280px] overflow-visible pointer-events-none"
            aria-hidden="true"
          >
            {TRACKS.map((track) => (
              <g key={`right-${track.id}`}>
                {/* Solid crisp base rail */}
                <path
                  d={track.rightPath}
                  fill="none"
                  stroke="rgba(232,255,25,0.28)"
                  strokeWidth="1.75"
                  vectorEffect="non-scaling-stroke"
                />
                {/* Soft outer glow trail */}
                <path
                  d={track.rightPath}
                  fill="none"
                  stroke="rgba(232,255,25,0.55)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  pathLength="100"
                  strokeDasharray="18 120"
                  className="flow-beam-path"
                  style={{
                    animationDelay: track.delayRight,
                    filter: 'blur(2px)',
                  }}
                />
                {/* Sharp bright core streak */}
                <path
                  d={track.rightPath}
                  fill="none"
                  stroke="#f9ffb3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  pathLength="100"
                  strokeDasharray="16 120"
                  className="flow-beam-path"
                  style={{ animationDelay: track.delayRight }}
                />
              </g>
            ))}
          </svg>

          {/* Col 5: Right Node (Production Deploy) */}
          <div className="relative px-5 py-5 rounded-2xl bg-[#11110a]/95 border border-[#e8ff19]/55 shadow-[0_0_40px_rgba(232,255,25,0.22)] text-center z-10">
            {/* Left port dot */}
            <span
              aria-hidden="true"
              className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#e8ff19] shadow-[0_0_8px_#e8ff19]"
            />
            <div className="w-8 h-8 rounded-lg bg-[#e8ff19]/15 border border-[#e8ff19]/35 text-[#e8ff19] flex items-center justify-center mx-auto mb-2.5">
              <Rocket className="w-4 h-4" />
            </div>
            <p className="text-sm font-bold text-white">Production Deploy</p>
            <p className="text-[11px] font-mono text-[#f4ff80]/85 mt-0.5">Live & scalable</p>
          </div>
        </div>

        {/* Mobile / Tablet Vertical Pipeline */}
        <div className="lg:hidden flex flex-col items-center gap-0 max-w-md mx-auto">
          <div className="w-full px-5 py-4 rounded-2xl bg-[#101010]/95 border border-white/15 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-white">
              <FileCode2 className="w-4 h-4 text-[#e8ff19]" />
              <span>Problem / Spec</span>
            </div>
            <p className="text-[11px] font-mono text-slate-400 mt-1">Architecture first</p>
          </div>

          <svg viewBox="0 0 2 36" className="w-[2px] h-9 overflow-visible" aria-hidden="true">
            <path d="M 1 0 L 1 36" stroke="rgba(232,255,25,0.3)" strokeWidth="2" />
            <path
              d="M 1 0 L 1 36"
              stroke="#f9ffb3"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="24 120"
              className="flow-beam-path"
            />
          </svg>

          <div className="w-full space-y-2.5">
            {TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.id}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0e0e0e]/95 border border-[#e8ff19]/25 flex items-center gap-3 text-left"
                >
                  <div className="p-2 rounded-lg bg-[#e8ff19]/10 text-[#e8ff19] shrink-0">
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

          <svg viewBox="0 0 2 36" className="w-[2px] h-9 overflow-visible" aria-hidden="true">
            <path d="M 1 0 L 1 36" stroke="rgba(232,255,25,0.3)" strokeWidth="2" />
            <path
              d="M 1 0 L 1 36"
              stroke="#f9ffb3"
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray="24 120"
              className="flow-beam-path"
              style={{ animationDelay: '0.8s' }}
            />
          </svg>

          <div className="w-full px-5 py-4 rounded-2xl bg-[#11110a]/95 border border-[#e8ff19]/55 shadow-[0_0_32px_rgba(232,255,25,0.18)] text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-white">
              <Rocket className="w-4 h-4 text-[#e8ff19]" />
              <span>Production Deploy</span>
            </div>
            <p className="text-[11px] font-mono text-[#f4ff80]/80 mt-1">Live & scalable</p>
          </div>
        </div>
      </div>
    </section>
  );
}
