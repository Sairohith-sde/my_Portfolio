import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2, Cpu, FileCode2, Database, Layout, Sparkles, Bot, Server,
  ShieldCheck, Layers, Zap, Activity, Cloud
} from 'lucide-react';

const MARQUEE_ROW_1 = [
  { name: 'Python', icon: Code2 },
  { name: 'C++', icon: Cpu },
  { name: 'TypeScript', icon: FileCode2 },
  { name: 'FastAPI', icon: Zap },
  { name: 'Next.js 15', icon: Layers },
  { name: 'React 19', icon: Layout },
];

const MARQUEE_ROW_2 = [
  { name: 'Gemini SDK', icon: Sparkles },
  { name: 'Ollama', icon: Bot },
  { name: 'Node.js', icon: Server },
  { name: 'MongoDB', icon: Database },
  { name: 'Redis', icon: Database },
  { name: 'Socket.IO', icon: Activity },
  { name: 'Pydantic', icon: ShieldCheck },
  { name: 'Vercel', icon: Cloud },
];

const CORE_PILLARS = [
  {
    title: 'Core Languages',
    icon: Code2,
    description: 'Daily drivers for systems, DSA, APIs, and frontend engineering.',
    items: ['Python', 'C++', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    title: 'AI & Agentic Systems',
    icon: Sparkles,
    description: 'Multi-agent loops, RAG retrieval, voice AI, and reliable LLM schemas.',
    items: ['Gemini SDK', 'Multi-Agent Loops', 'RAG / TF-IDF', 'Ollama', 'Pydantic'],
  },
  {
    title: 'Full-Stack Systems',
    icon: Server,
    description: 'End-to-end web apps with real-time streaming and cloud deployments.',
    items: ['FastAPI', 'Next.js 15', 'React 19', 'Node.js', 'MongoDB', 'Redis', 'Socket.IO'],
  },
];

function MarqueePill({ name, icon: Icon }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#121212] border border-white/10 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:border-[#e8ff19]/40 hover:text-white transition-colors">
      <Icon className="w-3.5 h-3.5 text-[#e8ff19] shrink-0" />
      <span>{name}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-[#050505] py-24 sm:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#e8ff19] mb-3">
            CORE_STACK
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className="text-white">Focused </span>
            <span className="font-serif italic font-normal text-[#e8ff19] text-[1.12em]">
              Tech Stack
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-lg mx-auto">
            The core tools I actually ship production systems with — no filler.
          </p>
        </div>

        {/* Compact Dual-Row Edge-Fade Infinite Marquee */}
        <div className="marquee-container relative mb-10 rounded-2xl bg-[#0b0b0b]/90 border border-white/10 py-5 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div className="edge-fade-x space-y-2.5">
            <div className="marquee-track gap-2.5 px-2">
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
                <MarqueePill key={`r1-${i}`} name={item.name} icon={item.icon} />
              ))}
            </div>
            <div className="marquee-track-reverse gap-2.5 px-2">
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
                <MarqueePill key={`r2-${i}`} name={item.name} icon={item.icon} />
              ))}
            </div>
          </div>
        </div>

        {/* Clean 3-Pillar Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          {CORE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                data-card="true"
                className="rounded-2xl bg-[#0b0b0b]/80 border border-white/10 hover:border-[#e8ff19]/35 p-6 transition-colors backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="p-2 rounded-lg bg-[#e8ff19]/10 text-[#e8ff19] border border-[#e8ff19]/20">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {pillar.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] text-slate-200 border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
