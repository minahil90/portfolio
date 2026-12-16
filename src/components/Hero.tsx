import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Send, BookOpen, Sparkles, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreJourney: () => void;
  onGetInTouch: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreJourney, onGetInTouch }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 px-6 sm:px-8 overflow-hidden mesh-bg"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#B568E8]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#8B43C7]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        {/* Left Column: Hero Text & Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-start text-left justify-between"
        >
          {/* Eyebrow & Status */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <p className="text-[10px] uppercase tracking-[0.3em] font-semibold text-[#8B43C7]">
              ADP IT STUDENT · AI LEARNER
            </p>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B43C7]"></span>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17111F]/80 border border-white/10 text-[10px] uppercase tracking-wider font-semibold text-[#F7F2FC] shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B43C7] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B43C7]"></span>
              </span>
              <span>{PERSONAL_INFO.status}</span>
            </div>
          </div>

          {/* Main Name Heading */}
          <h1 className="font-display-title text-5xl sm:text-7xl lg:text-[5.5rem] font-bold text-[#F7F2FC] leading-[0.94] tracking-tight mb-6">
            Hi, I am<br />
            <span className="text-[#B568E8]">Minahil Tariq</span>
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-medium text-[#F7F2FC] tracking-wide mb-4">
            <span className="font-semibold text-lg sm:text-xl text-[#B568E8]">IT Student</span>
            <span className="text-[#A897B8]">·</span>
            <span className="font-semibold text-lg sm:text-xl text-[#B568E8]">AI & Machine Learning Learner</span>
          </div>

          <p className="text-sm sm:text-base text-[#C4B7D1] max-w-md leading-relaxed mb-8">
            I am pursuing ADP IT at Virtual University of Pakistan, building my Python skills, and learning the foundations of artificial intelligence.
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto">
            <button
              onClick={onExploreJourney}
              id="hero-explore-btn"
              className="px-7 py-3.5 border border-white/30 text-[10px] uppercase tracking-widest font-bold hover:bg-[#B568E8] hover:text-[#0C0812] transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Explore Journey</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onGetInTouch}
              id="hero-contact-btn"
              className="px-7 py-3.5 bg-[#8B43C7] text-white text-[10px] uppercase tracking-widest font-bold hover:bg-[#B568E8] transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Get In Touch</span>
              <Send className="w-3 h-3" />
            </button>
          </div>

          {/* Numbered Persona Markers (01, 02, 03) */}
          <div className="w-full pt-6 border-t border-white/10">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xl sm:text-2xl font-display-title font-bold text-[#B568E8]">01</p>
                <p className="text-[9px] uppercase tracking-widest text-[#A897B8] font-semibold">ADP IT</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-display-title font-bold text-[#B568E8]">02</p>
                <p className="text-[9px] uppercase tracking-widest text-[#A897B8] font-semibold">Python</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-display-title font-bold text-[#B568E8]">03</p>
                <p className="text-[9px] uppercase tracking-widest text-[#A897B8] font-semibold">AI Learner</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Abstract AI visual: no profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative flex items-center justify-center min-h-[430px]"
          aria-label="Abstract illustration representing artificial intelligence and learning"
        >
          <div className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#B568E8]/20" />
          <div className="absolute w-[275px] h-[275px] sm:w-[360px] sm:h-[360px] rounded-full border border-dashed border-[#B568E8]/30 animate-[spin_70s_linear_infinite]" />
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[2.5rem] border border-[#B568E8]/40 bg-gradient-to-br from-[#301B42] via-[#1C1228] to-[#110B18] shadow-[0_0_100px_-25px_rgba(181,104,232,0.55)] flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_50%_45%,rgba(181,104,232,0.45),transparent_58%)]" />
            <div className="absolute top-8 left-8 text-[#B568E8]"><Sparkles className="w-5 h-5" /></div>
            <div className="absolute bottom-10 right-8 text-[#8B43C7]"><Cpu className="w-6 h-6" /></div>
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-[#C084FC]/50 bg-[#0C0812]/80 flex items-center justify-center shadow-[0_0_50px_-8px_rgba(192,132,252,0.6)]">
              <span className="font-display-title text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-br from-white via-[#D8B4FE] to-[#8B43C7] bg-clip-text text-transparent">AI</span>
              <span className="absolute -top-2 -right-1 w-4 h-4 rounded-full bg-[#D8B4FE] shadow-[0_0_18px_5px_rgba(216,180,254,0.6)]" />
            </div>
            <div className="relative mt-7 text-center">
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#C4B7D1]">Curiosity in progress</p>
              <p className="mt-2 text-sm font-semibold text-white">Learning · Building · Growing</p>
            </div>
          </div>
          <div className="absolute top-8 right-[8%] hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-[#17111F]/90 px-4 py-2 text-[10px] uppercase tracking-wider text-[#D5C9E0] shadow-lg">
            <span className="w-2 h-2 rounded-full bg-[#B568E8] animate-pulse" /> Python & AI
          </div>
          <div className="absolute bottom-8 left-[3%] hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-[#17111F]/90 px-4 py-2 text-[10px] uppercase tracking-wider text-[#D5C9E0] shadow-lg">
            <BookOpen className="w-3.5 h-3.5 text-[#B568E8]" /> ADP IT · VU Pakistan
          </div>
        </motion.div>

      {/* Floating Scroll Down Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[9px] uppercase tracking-[0.25em] text-[#A897B8] font-medium">
          Scroll
        </span>
        <div className="w-3.5 h-6 rounded-full border border-white/20 flex items-start justify-center p-0.5">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-[#8B43C7]"
          />
        </div>
      </div>
    </section>
  );
};
