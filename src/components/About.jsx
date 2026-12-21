import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, User, MapPin, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-left mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
          <User className="w-3.5 h-3.5" />
          <span>ABOUT_ME</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Academic & Engineering Background
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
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
        className="rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 transition-colors p-8 sm:p-10 text-left backdrop-blur-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 text-cyan-400">
                <GraduationCap className="w-6 h-6" />
                <h3 className="text-xl font-bold text-white">Academic Foundation</h3>
              </div>
            </div>

            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              {portfolioData.education.duration}
            </span>

            <div className="pt-2">
              <h4 className="text-lg font-bold text-slate-100">
                {portfolioData.education.institution}
              </h4>
              <p className="text-sm text-cyan-400 font-mono mt-1">
                {portfolioData.education.degree}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-2">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span>{portfolioData.education.location}</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 md:border-l md:border-slate-800 md:pl-8">
            <p className="text-xs font-mono text-slate-400 mb-4 uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              <span>Core Computer Science Coursework</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {portfolioData.education.coursework.map((course) => (
                <span
                  key={course}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-slate-800/80 text-slate-200 border border-slate-700/60 hover:border-cyan-500/30 transition-colors"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
