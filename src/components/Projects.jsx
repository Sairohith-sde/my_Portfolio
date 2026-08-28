import React, { useState } from 'react';
import { ExternalLink, Sparkles, Layers, Terminal, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter((p) => p.category === filter);

  const categories = [
    { id: 'all', label: `All Projects (${portfolioData.projects.length})` },
    { id: 'ai', label: 'AI & Multi-Agent' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'tools', label: 'Dev Tooling' }
  ];

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>FEATURED_WORK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineering Projects & Systems
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
            Production architectures, multi-agent frameworks, and developer utilities built with end-to-end craftsmanship.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 self-start">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                filter === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            data-card="true"
            className="group relative rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-950/20 backdrop-blur-sm"
          >
            {/* Top Row: Badge & Links */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  {project.badge}
                </span>

                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-white/5"
                      title="View Source Code on GitHub"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  )}
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-cyan-200 transition-colors border border-cyan-500/30"
                      title="View Live / Project Repository"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center gap-2">
                {project.title}
              </h3>
              <p className="text-xs text-cyan-400/80 font-mono mt-0.5 mb-3">
                {project.subtitle}
              </p>

              {/* Description */}
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Architecture Metrics Grid */}
              <div className="grid grid-cols-3 gap-2 py-3 px-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-6">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="text-left">
                    <p className="text-[10px] text-slate-400 font-mono truncate">{m.label}</p>
                    <p className="text-xs font-semibold text-slate-200 truncate mt-0.5">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Row: Tech Stack Tags */}
            <div className="pt-4 border-t border-slate-800/60">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-800/80 text-slate-300 border border-slate-700/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}