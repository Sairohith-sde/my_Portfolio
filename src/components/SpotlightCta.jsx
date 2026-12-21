import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import CornerButton from './CornerButton';

export default function SpotlightCta() {
  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-[#05070d] border-t border-white/5 py-28 sm:py-36">
      {/* Overhead Volumetric Spotlight Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[380px] bg-[conic-gradient(from_180deg_at_50%_0%,transparent_138deg,rgba(34,211,238,0.16)_170deg,rgba(224,242,254,0.22)_180deg,rgba(34,211,238,0.16)_190deg,transparent_222deg)] blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[620px] h-[180px] bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,rgba(34,211,238,0.14),transparent_70%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8"
      >
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-[1.08]">
          <span className="text-white block">Have a Workflow to Automate?</span>
          <span className="text-[#22d3ee] block mt-1">Let's Build It.</span>
        </h2>

        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
          Partnering with founders, businesses, and engineering teams on autonomous agentic solutions and custom AI builds.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <CornerButton
            href="#contact"
            onClick={scrollToContact}
            variant="white"
            className="px-9 py-3.5 text-sm"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </CornerButton>
        </div>
      </motion.div>
    </section>
  );
}
