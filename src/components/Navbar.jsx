import React, { useState, useEffect } from 'react';
import { Download, Copy, Check, Menu, X, Mic } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ['hero', 'projects', 'flow', 'skills', 'about', 'faq', 'contact'];
      const scrollPos = window.scrollY + 240;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadResume = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.1 }
    });
    const link = document.createElement('a');
    link.href = portfolioData.personal.resumePath;
    link.download = 'Sai_Rohith_SWE_Resume1.docx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const navLinks = [
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Flow', href: '#flow', id: 'flow' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 pointer-events-none">
      <nav
        className={`pointer-events-auto flex items-center justify-between gap-4 md:gap-7 px-4 sm:px-5 py-2 rounded-full border transition-all duration-300 ${
          scrolled
            ? 'bg-[#05070d]/88 backdrop-blur-xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
            : 'bg-[#080c16]/75 backdrop-blur-lg border-white/10'
        }`}
      >
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-2.5 text-white font-bold tracking-tight group shrink-0">
          <span className="w-7 h-7 rounded-lg bg-[#22d3ee] flex items-center justify-center text-xs font-mono text-slate-950 font-black shadow-sm group-hover:scale-105 transition-transform">
            SR
          </span>
          <span className="hidden sm:inline text-sm font-semibold tracking-tight text-white">
            Sai Rohith
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === link.id
                  ? 'text-[#22d3ee] bg-cyan-400/10'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Quick CTAs */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyEmail}
            title="Copy Email"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all active:scale-95 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href="https://vocalrohithai.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/5 hover:bg-cyan-400/15 text-slate-200 hover:text-[#22d3ee] border border-white/10 hover:border-cyan-400/40 transition-all active:scale-95 cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5 text-[#22d3ee]" />
            <span className="hidden sm:inline">Voice AI</span>
          </a>

          <button
            onClick={handleDownloadResume}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-[#22d3ee] hover:bg-cyan-300 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.28)] active:scale-95 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Resume</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 bg-[#080c16]/96 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl flex flex-col gap-3 lg:hidden z-50">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeSection === link.id
                    ? 'bg-cyan-400/12 text-[#22d3ee] font-semibold border border-cyan-400/25'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-white py-1 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : portfolioData.personal.email}</span>
            </button>
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-slate-400 hover:text-white"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
