import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, GraduationCap, Compass, Lightbulb, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutProps {
  onNavigateToSkills: () => void;
}

export const About: React.FC<AboutProps> = ({ onNavigateToSkills }) => {
  return (
    <section id="about" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-black/10 bg-[#FBFAFF]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#A78BFA]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Split Screen Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Sticky Heading & Key Metrics */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Section Sub-label */}
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-[#6D5AE6] mb-3">
                <span className="w-6 h-[1px] bg-[#6D5AE6]"></span>
                <span>The Story & Mindset</span>
              </div>

              {/* Editorial Large Heading */}
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-[#1A1A1A] mb-6 leading-none">
                ABOUT <span className="italic text-[#6D5AE6]">ME</span>
              </h2>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-8 max-w-md font-sans">
                I’m Minahil Tariq, an ADP IT student building a strong foundation in programming and artificial intelligence.
              </p>

              {/* Quick Profile Meta Grid */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <div className="bg-white/80 p-4 rounded-xl border border-black/10 shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold block mb-1">Full Name</span>
                  <span className="text-sm font-semibold text-[#1A1A1A]">Minahil Tariq</span>
                </div>
                <div className="bg-white/80 p-4 rounded-xl border border-black/10 shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold block mb-1">Age</span>
                  <span className="text-sm font-semibold text-[#1A1A1A]">20</span>
                </div>
                <div className="bg-white/80 p-4 rounded-xl border border-black/10 shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold block mb-1">City</span>
                  <span className="text-sm font-semibold text-[#1A1A1A]">Lahore</span>
                </div>
                <div className="bg-white/80 p-4 rounded-xl border border-black/10 shadow-xs">
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold block mb-1">Country</span>
                  <span className="text-sm font-semibold text-[#1A1A1A]">Pakistan</span>
                </div>
                <div className="bg-white/80 p-4 rounded-xl border border-black/10 shadow-xs col-span-2">
                  <span className="text-[10px] uppercase tracking-wider text-stone-500 font-semibold block mb-1">Education</span>
                  <span className="text-sm font-semibold text-[#1A1A1A]">ADP IT, Virtual University of Pakistan · ICS with Physics</span>
                </div>
              </div>
            </div>

            {/* Dark Contrast Philosophy Quote Box */}
            <div className="p-6 rounded-2xl bg-[#1A1A1A] text-white border border-black/10 shadow-md">
              <div className="flex items-center gap-2 text-[#A78BFA] mb-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest font-bold">Core Philosophy</span>
              </div>
              <p className="text-xs text-stone-300 italic font-serif leading-relaxed">
                "Every project is a chance to learn, practice, and turn curiosity into practical skills."
              </p>
            </div>
          </div>

          {/* Right Column: Refined Introduction & Persona Cards */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Main Narrative Introduction */}
            <div className="bg-white/90 p-8 sm:p-10 rounded-2xl border border-black/10 relative overflow-hidden shadow-xs">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#A78BFA]/10 rounded-bl-full pointer-events-none" />

              <h3 className="text-2xl sm:text-3xl font-serif text-[#1A1A1A] mb-4 leading-snug">
                Learning technology with curiosity and <span className="italic text-[#6D5AE6]">purpose</span>.
              </h3>

              <p className="text-stone-700 text-sm sm:text-base leading-relaxed mb-4">
                I’m pursuing an Associate Degree in Information Technology (ADP IT) at Virtual University of Pakistan. After completing ICS with Physics, I developed a strong interest in how software and intelligent systems can solve real-world problems. I have knowledge of Python and am building my programming skills through consistent practice.
              </p>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
                I’m especially interested in Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, and Large Language Models (LLMs). I enjoy exploring AI technologies and strengthening my technical knowledge through practical projects. I’m continuously learning and working toward my goal of becoming a Machine Learning Engineer.
              </p>

              {/* Core Strengths Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-black/10">
                <div className="flex items-center gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#6D5AE6] shrink-0" />
                  <span>Python Foundations</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#6D5AE6] shrink-0" />
                  <span>Machine Learning</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#6D5AE6] shrink-0" />
                  <span>Generative AI & LLMs</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-[#6D5AE6] shrink-0" />
                  <span>Learning Through Projects</span>
                </div>
              </div>
            </div>

            {/* Three Distinct Pillars: Student • Creative Learner • Future Professional */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Card 1: Student */}
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white/90 p-6 rounded-2xl border border-black/10 glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif italic text-2xl text-[#6D5AE6]">01</span>
                    <div className="w-8 h-8 rounded-lg bg-[#F2EFFF] flex items-center justify-center text-[#6D5AE6]">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-[#1A1A1A] font-serif mb-1">Student</h4>
                  <span className="text-[10px] uppercase tracking-wider text-[#6D5AE6] block mb-2 font-semibold">
                    Virtual University of Pakistan
                  </span>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Pursuing an ADP in Information Technology and developing a practical foundation in computing.
                  </p>
                </div>
              </motion.div>

              {/* Card 2: Creative Learner */}
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white/90 p-6 rounded-2xl border border-black/10 glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif italic text-2xl text-[#6D5AE6]">02</span>
                    <div className="w-8 h-8 rounded-lg bg-[#F2EFFF] flex items-center justify-center text-[#6D5AE6]">
                      <Lightbulb className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-[#1A1A1A] font-serif mb-1">AI Explorer</h4>
                  <span className="text-[10px] uppercase tracking-wider text-[#6D5AE6] block mb-2 font-semibold">
                    Machine Learning & Deep Learning
                  </span>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Exploring how AI, Generative AI, and Large Language Models can be applied to practical challenges.
                  </p>
                </div>
              </motion.div>

              {/* Card 3: Future Professional */}
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white/90 p-6 rounded-2xl border border-black/10 glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-serif italic text-2xl text-[#6D5AE6]">03</span>
                    <div className="w-8 h-8 rounded-lg bg-[#F2EFFF] flex items-center justify-center text-[#6D5AE6]">
                      <Compass className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-[#1A1A1A] font-serif mb-1">Growing Programmer</h4>
                  <span className="text-[10px] uppercase tracking-wider text-[#6D5AE6] block mb-2 font-semibold">
                    Python & Practical Projects
                  </span>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Continuously learning new technologies and improving my programming skills through hands-on practice.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Quick Link to Skills */}
            <div className="flex items-center justify-end">
              <button
                onClick={onNavigateToSkills}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#6D5AE6] hover:text-black transition-colors group cursor-pointer"
              >
                <span>View Skills & Competencies</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
