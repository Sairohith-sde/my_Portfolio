import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="band-navy border-t border-white/5 py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-left mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#e8ff19] mb-3">
            ABOUT_ME
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className="text-white">Meet the </span>
            <span className="font-serif italic font-normal text-[#e8ff19] text-[1.12em]">
              Builder
            </span>
          </h2>
        </div>

        {/* Profile Card with Portrait + Academic Foundation */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          data-card="true"
          className="rounded-2xl bg-[#0b0b0b]/85 border border-white/10 hover:border-[#e8ff19]/35 transition-colors p-6 sm:p-10 text-left backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Portrait Column */}
            <div className="md:col-span-3 flex justify-center md:justify-start">
              <div className="relative w-44 sm:w-48 aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-[#050505] shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
                <img
                  src="/sai-rohith-portrait.jpg"
                  alt="Sai Rohith"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Bio & Academic Details */}
            <div className="md:col-span-9 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {portfolioData.personal.fullName}
                  </h3>
                  <p className="text-xs font-mono text-[#e8ff19] mt-0.5 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>{portfolioData.education.degree}</span>
                  </p>
                </div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-[#e8ff19]/10 text-[#f4ff80] border border-[#e8ff19]/20">
                  {portfolioData.education.duration}
                </span>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                {portfolioData.personal.bio}
              </p>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                <MapPin className="w-3.5 h-3.5 text-[#e8ff19]" />
                <span>{portfolioData.education.institution} · {portfolioData.education.location}</span>
              </div>

              <div className="pt-4 border-t border-white/8">
                <p className="text-[11px] font-mono text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-[#e8ff19]" />
                  <span>Core Coursework</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {portfolioData.education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/[0.04] text-slate-200 border border-white/10"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
