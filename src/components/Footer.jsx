import React from 'react';
import { ArrowUp, Mail, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sectionLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'How I Build', href: '#flow' },
    { label: 'Skills', href: '#skills' },
    { label: 'Quick Answers', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#05070d]">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/8 text-left">
          {/* Brand & Direct Contact */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-[#22d3ee] text-slate-950 font-mono text-xs flex items-center justify-center font-black shadow-sm">
                SR
              </span>
              <span className="text-base font-bold text-white tracking-tight">
                {portfolioData.personal.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Independent AI engineer building autonomous agentic workflows, voice assistants, and custom full-stack solutions for founders & teams.
            </p>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="inline-flex items-center gap-2 text-xs font-mono text-cyan-300 hover:text-[#22d3ee] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{portfolioData.personal.email}</span>
            </a>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-[#22d3ee] hover:border-cyan-400/40 flex items-center justify-center transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-[#22d3ee] hover:border-cyan-400/40 flex items-center justify-center transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-[#22d3ee] hover:border-cyan-400/40 flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="md:col-span-7 grid grid-cols-2 gap-8 md:justify-items-end">
            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">
                Sections
              </p>
              <ul className="space-y-2">
                {sectionLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-[#22d3ee] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500">
                Live Projects
              </p>
              <ul className="space-y-2">
                {portfolioData.projects.map((p) => (
                  <li key={p.id}>
                    <a
                      href={p.liveDemo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-[#22d3ee] transition-colors"
                    >
                      <span>{p.title}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 font-mono">
            © {new Date().getFullYear()} {portfolioData.personal.fullName} · Built with React 19, Tailwind CSS & Vite
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-slate-400 hover:text-[#22d3ee] hover:border-cyan-400/40 active:scale-95 transition-all cursor-pointer"
            title="Scroll to top"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
