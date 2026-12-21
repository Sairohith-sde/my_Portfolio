import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="band-navy border-t border-white/5 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-left mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#22d3ee] mb-3">
            ABOUT_ME
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className="text-white">Academic & Engineering </span>
            <span className="text-slate-500">Background</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-xl">
            Computer Science Engineering student at VIT-AP University committed to scalable system engineering and applied AI workflows.
          </p>
        </div>

        {/* Academic Background Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          data-card="true"
          className="rounded-2xl bg-[#0a0f1a]/85 border border-white/10 hover:border-cyan-400/35 transition-colors p-8 sm:p-10 text-left backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="flex items-center gap-2.5 text-[#22d3ee]">
                <GraduationCap className="w-6 h-6" />
                <h3 className="text-xl font-bold text-white">Academic Foundation</h3>
              </div>

              <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">
                {portfolioData.education.duration}
              </span>

              <div className="pt-2">
                <h4 className="text-lg font-bold text-slate-100">
                  {portfolioData.education.institution}
                </h4>
                <p className="text-sm text-[#22d3ee] font-mono mt-1">
                  {portfolioData.education.degree}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-2">
                  <MapPin className="w-4 h-4 text-slate-500" />
                  <span>{portfolioData.education.location}</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 md:border-l md:border-white/10 md:pl-8">
              <p className="text-xs font-mono text-slate-400 mb-4 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-[#22d3ee]" />
                <span>Core Computer Science Coursework</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.education.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-white/[0.04] text-slate-200 border border-white/10 hover:border-cyan-400/35 transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
