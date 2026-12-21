import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FAQ_ITEMS = [
  {
    lead: 'WHAT ROLES',
    trail: 'AM I OPEN TO?',
    answer:
      'I am actively open to Software Development Engineering (SDE) and Applied AI / LLM Engineering internships and full-time opportunities — remote, hybrid, or on-site in India.',
  },
  {
    lead: 'WHICH PROJECT',
    trail: 'SHOULD I INSPECT FIRST?',
    answer:
      'Start with VocalRohith AI for low-latency voice + RAG engineering (< 400ms streaming), or Agentflow AI to see an autonomous 5-agent cooperative loop with Socket.IO live streaming and an AES-256 credential vault.',
  },
  {
    lead: 'WHAT IS MY',
    trail: 'CORE ENGINEERING STACK?',
    answer:
      'Python, C++, TypeScript, FastAPI, Next.js 14/15, React 19, Node.js/Express, MongoDB, Redis, Socket.IO, Google GenAI (Gemini SDK), local Ollama fallback, and Pydantic validation.',
  },
  {
    lead: 'CAN I WORK',
    trail: 'ACROSS FULL-STACK & AI PIPELINES?',
    answer:
      'Yes. All 5 deployed apps in this portfolio were architected end-to-end — from API contracts, auth/RBAC, and LLM orchestration down to responsive UI and Vercel production deployment.',
  },
  {
    lead: 'WHERE CAN I',
    trail: 'DOWNLOAD YOUR RESUME?',
    answer: `You can download the latest resume anytime using the Resume button in the top navigation bar, or reach me directly at ${portfolioData.personal.email}.`,
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#05070d] bg-wireframe border-t border-white/5 py-24 sm:py-28"
    >
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-Tone Centered Header */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#22d3ee] mb-3">
            RECRUITER_FAQ
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className="text-white">Quick </span>
            <span className="text-slate-500">Answers</span>
          </h2>
        </div>

        {/* Accordion Pills */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.lead}
                data-card="true"
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'bg-[#0c111d] border-cyan-400/35'
                    : 'bg-[#0a0d16]/90 border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold tracking-wide uppercase">
                    <span className="text-white">{item.lead} </span>
                    <span className={isOpen ? 'text-slate-300' : 'text-slate-500'}>
                      {item.trail}
                    </span>
                  </span>
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors border ${
                      isOpen
                        ? 'bg-cyan-400/15 text-[#22d3ee] border-cyan-400/35'
                        : 'bg-white/5 text-slate-400 border-white/10'
                    }`}
                  >
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-slate-400 leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
