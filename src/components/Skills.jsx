import React from 'react';
import { Code2, Cpu, FileCode, FileCode2, Database, Layout, Sparkles, Bot, Server, ShieldCheck, Workflow, Layers, Zap, Network, Radio, Activity, Lock, Palette, GitBranch, Cloud, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const iconMap = {
  Code2, Cpu, FileCode, FileCode2, Database, Layout, Sparkles, Bot, Server, ShieldCheck, Workflow, Layers, Zap, Network, Radio, Activity, Lock, Palette, GitBranch, Cloud, Terminal
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-left mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
          <Cpu className="w-3.5 h-3.5" />
          <span>TECHNICAL_EXPERTISE</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Skills & Technologies
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
          Categorized technical toolset across languages, distributed AI/LLM development, backend architectures, and developer tooling.
        </p>
      </div>

      {/* Categorized Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {Object.entries(portfolioData.skills).map(([category, skillList]) => (
          <div
            key={category}
            className="rounded-2xl bg-slate-900/50 border border-slate-800/80 p-6 flex flex-col justify-between hover:border-slate-700 transition-all backdrop-blur-sm"
          >
            <div>
              {/* Category Title */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                <h3 className="text-sm font-bold text-white tracking-wide font-mono">
                  {category}
                </h3>
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">
                  {skillList.length} Tools
                </span>
              </div>

              {/* Skills List */}
              <div className="space-y-2.5">
                {skillList.map((skill) => {
                  const IconComponent = iconMap[skill.icon] || Code2;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/40 hover:bg-slate-800/80 border border-white/5 hover:border-cyan-500/30 transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-slate-900 text-cyan-400 border border-white/5 group-hover:scale-105 transition-transform">
                          <IconComponent className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-medium text-slate-200 group-hover:text-white">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2 py-0.5 rounded-md">
                        {skill.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}