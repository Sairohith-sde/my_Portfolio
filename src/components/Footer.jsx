import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3 text-left">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 font-mono text-xs flex items-center justify-center font-black shadow-sm">
            SR
          </span>
          <div>
            <p className="text-sm font-bold text-white">Sai Rohith</p>
            <p className="text-xs text-slate-500 font-mono">
              © {new Date().getFullYear()} · Software Engineer & Applied AI Developer
            </p>
          </div>
        </div>

        {/* Center: Tech note */}
        <p className="text-xs text-slate-400 font-mono text-center">
          Crafted with <span className="text-cyan-400 font-semibold">React 19</span>, <span className="text-teal-400 font-semibold">Tailwind CSS</span> & <span className="text-emerald-400 font-semibold">Vite</span>
        </p>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 active:scale-95 transition-all cursor-pointer"
          title="Scroll to top"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
