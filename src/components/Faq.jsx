import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const FAQ_ITEMS = [
  {
    lead: 'WHAT AGENTIC SOLUTIONS',
    trail: 'DO I BUILD?',
    answer:
      'I build autonomous multi-agent workflow automations (Gmail, Slack, Discord, Sheets & custom tools), low-latency voice AI assistants, RAG chatbots grounded in your business data, and end-to-end web MVPs.',
  },
  {
    lead: 'HOW DO WE',
    trail: 'START A PROJECT?',
    answer:
      'Send a quick email describing the workflow or product idea you want built. I reply with a clear scope, architecture plan, and delivery timeline before any work begins.',
  },
  {
    lead: 'WHICH PROJECT',
    trail: 'SHOULD I TRY FIRST?',
    answer:
      'Try VocalRohith AI for live voice + RAG interaction (< 400ms streaming), or Agentflow AI to see a 5-agent cooperative automation loop with visual workflow building and self-healing execution.',
  },
  {
    lead: 'AM I AVAILABLE FOR',
    trail: 'BOTH FREELANCE & ROLES?',
    answer:
      'Yes. I take on select freelance Agentic AI builds for founders and businesses, while remaining open to high-impact SDE and Applied AI engineering roles.',
  },
  {
    lead: 'WHERE CAN I',
    trail: 'REACH YOU OR GET YOUR RESUME?',
    answer: `Email me directly at ${portfolioData.personal.email}, or grab the latest resume anytime using the Resume button in the top navigation bar.`,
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
            FAQ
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
