import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ArrowUpRight, X, Sparkles, Maximize2, ExternalLink } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === 'all'
    ? portfolioData.projects
    : portfolioData.projects.filter((p) => p.category === filter);

  const categories = [
    { id: 'all', label: `All (${portfolioData.projects.length})` },
    { id: 'ai', label: 'AI & Agents' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'tools', label: 'Dev Tooling' }
  ];

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="bg-[#050505] border-t border-white/5 py-24 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-left">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8ff19]/10 border border-[#e8ff19]/20 text-[#e8ff19] text-xs font-mono mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>FEATURED_WORK</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering{' '}
            <span className="font-serif italic font-normal text-[#e8ff19] text-[1.12em]">
              Projects
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2.5 max-w-xl">
            Production architectures, multi-agent frameworks, and developer utilities built end-to-end. Click any card for technical notes.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 bg-[#0b0b0b] p-1.5 rounded-xl border border-white/10 self-start">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                filter === cat.id
                  ? 'text-black font-semibold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.07]/70'
              }`}
            >
              {filter === cat.id && (
                <motion.span
                  layoutId="activeProjectFilter"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#e8ff19] shadow-sm"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Balanced Bento Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const isFlagship = filter === 'all' && idx === 0 && filteredProjects.length % 2 === 1;
            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.2) }}
                data-card="true"
                onClick={() => setSelectedProject(project)}
                className={`group relative overflow-hidden rounded-2xl bg-[#0c0c0c]/85 border border-white/10 hover:border-[#e8ff19]/45 p-7 flex flex-col justify-between transition-colors duration-300 hover:shadow-xl hover:shadow-black/50 backdrop-blur-sm cursor-pointer ${
                  isFlagship ? 'md:col-span-2 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90' : ''
                }`}
              >
                {/* Soft Top Accent Gradient */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${project.accent || 'from-[#e8ff19]/12 to-white/5'} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Top Row: Badge & Links */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#e8ff19]/10 text-[#f4ff80] border border-[#e8ff19]/20">
                      {isFlagship && <Sparkles className="w-3 h-3 text-[#f4ff80]" />}
                      <span>{project.badge}</span>
                    </span>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.14] text-slate-300 hover:text-white transition-colors border border-white/5"
                          title="View Source Code on GitHub"
                          aria-label={`${project.title} GitHub repository`}
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-[#e8ff19]/10 hover:bg-[#e8ff19]/20 text-[#f4ff80] hover:text-[#f9ffb3] transition-colors border border-[#e8ff19]/30"
                          title="Open Live Deployment"
                          aria-label={`Open ${project.title} live demo`}
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Content layout (horizontal split for flagship on desktop) */}
                  {!isFlagship && project.image && (
                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 bg-[#050505] mb-5">
                      <img
                        src={project.image}
                        alt={`${project.title} live preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )}

                  <div className={isFlagship ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center' : ''}>
                    <div className={isFlagship ? 'lg:col-span-6' : ''}>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#f4ff80] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#e8ff19]/85 font-mono mt-1 mb-3">
                        {project.subtitle}
                      </p>
                      {project.impact && (
                        <p className="text-sm font-semibold text-white leading-snug mb-2.5 pl-3 border-l-2 border-[#e8ff19]">
                          {project.impact}
                        </p>
                      )}
                      <p className="text-slate-400 text-sm leading-relaxed mb-5">
                        {project.description}
                      </p>

                      {isFlagship && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-xl bg-black/70 border border-white/10">
                          {project.metrics.map((m, mIdx) => (
                            <div key={mIdx} className="text-left">
                              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wide">{m.label}</p>
                              <p className="text-xs font-semibold text-slate-100 leading-snug mt-0.5">{m.value}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {isFlagship && project.image ? (
                      <div className="lg:col-span-6">
                        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/15 bg-[#050505] shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
                          <img
                            src={project.image}
                            alt={`${project.title} live preview`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 rounded-xl bg-black/70 border border-white/10 mb-6">
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="text-left">
                            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wide">{m.label}</p>
                            <p className="text-xs font-semibold text-slate-100 leading-snug mt-0.5">{m.value}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Row: Tech Stack Tags + Details Hint */}
                <div className="relative z-10 pt-4 mt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.06] text-slate-300 border border-white/12"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-400 group-hover:text-[#f4ff80] transition-colors shrink-0">
                    <Maximize2 className="w-3 h-3" />
                    <span>Details</span>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0c0c0c] border border-[#e8ff19]/30 p-6 sm:p-8 shadow-2xl shadow-black/70 text-left"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-[#e8ff19]/10 text-[#f4ff80] border border-[#e8ff19]/20 mb-4">
                {selectedProject.badge}
              </span>

              <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white pr-8">
                {selectedProject.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[#e8ff19]/90 mt-1 mb-4">
                {selectedProject.subtitle}
              </p>

              {selectedProject.image && (
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/12 bg-[#050505] mb-5">
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} live preview`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              {selectedProject.impact && (
                <p className="text-sm sm:text-base font-semibold text-white leading-snug mb-4 pl-3.5 border-l-2 border-[#e8ff19]">
                  {selectedProject.impact}
                </p>
              )}

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed mb-6">
                <p>{selectedProject.description}</p>
                {selectedProject.longDescription && (
                  <div className="p-4 rounded-xl bg-black/75 border border-white/10">
                    <p className="text-[11px] font-mono text-[#e8ff19] uppercase tracking-wider mb-1.5">
                      Architecture & Engineering Notes
                    </p>
                    <p className="text-slate-200">{selectedProject.longDescription}</p>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {selectedProject.metrics.map((m, i) => (
                  <div key={i} className="p-3 rounded-xl bg-black/65 border border-white/10">
                    <p className="text-[10px] font-mono text-slate-400 uppercase">{m.label}</p>
                    <p className="text-xs font-semibold text-white mt-1 leading-snug">{m.value}</p>
                  </div>
                ))}
              </div>

              <div className="mb-7">
                <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.07] text-slate-200 border border-white/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {selectedProject.liveDemo && (
                  <a
                    href={selectedProject.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#e8ff19] hover:bg-[#e8ff19] text-black transition-colors shadow-lg shadow-[#e8ff19]/20"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/[0.07] hover:bg-white/[0.14] text-slate-100 border border-white/15 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Source Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </section>
  );
}
