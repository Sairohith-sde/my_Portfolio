import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2, Cpu, FileCode, FileCode2, Database, Layout, Sparkles, Bot, Server,
  ShieldCheck, Workflow, Layers, Zap, Network, Radio, Activity, Lock, Palette,
  GitBranch, Cloud, Terminal
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Code2, Cpu, FileCode, FileCode2, Database, Layout, Sparkles, Bot, Server,
  ShieldCheck, Workflow, Layers, Zap, Network, Radio, Activity, Lock, Palette,
  GitBranch, Cloud, Terminal
};

const MARQUEE_ROW_1 = [
  { name: 'Python', icon: Code2 },
  { name: 'C++', icon: Cpu },
  { name: 'FastAPI', icon: Zap },
  { name: 'Next.js 15', icon: Layers },
  { name: 'React 19', icon: Layout },
  { name: 'TypeScript', icon: FileCode2 },
  { name: 'Gemini SDK', icon: Sparkles },
];

const MARQUEE_ROW_2 = [
  { name: 'Ollama', icon: Bot },
  { name: 'Redis', icon: Database },
  { name: 'Socket.IO', icon: Activity },
  { name: 'MongoDB', icon: Database },
  { name: 'Pydantic', icon: ShieldCheck },
  { name: 'Vercel', icon: Cloud },
  { name: 'Node.js', icon: Server },
  { name: 'Tailwind CSS', icon: Palette },
];

function MarqueePill({ name, icon: Icon }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0e1422] border border-white/10 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 hover:border-cyan-400/40 hover:text-white transition-colors">
      <Icon className="w-3.5 h-3.5 text-[#22d3ee] shrink-0" />
      <span>{name}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="bg-[#05070d] py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#22d3ee] mb-3">
            CORE_STACK_&_TOOLING
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className="text-white">Skills & </span>
            <span className="font-serif italic font-normal text-[#22d3ee] text-[1.12em]">
              Technologies
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Production toolset across languages, autonomous AI/LLM pipelines, distributed APIs, and modern full-stack engineering.
          </p>
        </div>

        {/* Dual-Row Edge-Fade Infinite Tech Marquee */}
        <div className="marquee-container relative max-w-5xl mx-auto mb-16 rounded-2xl bg-[#0a0f1a]/90 border border-white/10 py-6 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div className="edge-fade-x space-y-3">
            <div className="marquee-track gap-3 px-2">
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, i) => (
                <MarqueePill key={`r1-${i}`} name={item.name} icon={item.icon} />
              ))}
            </div>
            <div className="marquee-track-reverse gap-3 px-2">
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, i) => (
                <MarqueePill key={`r2-${i}`} name={item.name} icon={item.icon} />
              ))}
            </div>
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-5xl mx-auto">
          {Object.entries(portfolioData.skills).map(([category, skillList], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              data-card="true"
              className="rounded-2xl bg-[#0a0f1a]/80 border border-white/10 p-6 flex flex-col justify-between hover:border-cyan-400/35 transition-colors backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/8 mb-4">
                  <h3 className="text-sm font-bold text-white tracking-wide font-mono">
                    {category}
                  </h3>
                  <span className="text-[11px] font-mono text-[#22d3ee] bg-cyan-400/10 px-2 py-0.5 rounded-full">
                    {skillList.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {skillList.map((skill) => {
                    const IconComponent = iconMap[skill.icon] || Code2;
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-cyan-400/30 transition-all group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="p-1.5 rounded-lg bg-[#05070d] text-[#22d3ee] border border-white/5 group-hover:scale-105 transition-transform shrink-0">
                            <IconComponent className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-xs font-medium text-slate-200 group-hover:text-white truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 bg-[#05070d]/90 px-2 py-0.5 rounded-md shrink-0">
                          {skill.level}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
