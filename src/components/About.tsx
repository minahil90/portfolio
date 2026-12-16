import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, GraduationCap, Code, Sparkles } from 'lucide-react';

interface AboutProps {
  onNavigateToSkills: () => void;
}

export const About: React.FC<AboutProps> = ({ onNavigateToSkills }) => (
  <section id="about" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/10 bg-[#0C0812]">
    <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[#B568E8]/10 rounded-full blur-[140px] pointer-events-none" />
    <div className="max-w-6xl mx-auto relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div className="lg:col-span-5">
        <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#B568E8] mb-3">About</p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#F7F2FC] mb-6">
          ABOUT <span className="italic text-[#B568E8]">ME</span>
        </h2>
        <p className="text-[#C4B7D1] text-sm sm:text-base leading-relaxed mb-8">
          I am Minahil Tariq, currently pursuing an Associate Degree in Information Technology (ADP IT) at Virtual University of Pakistan. I completed ICS with Physics and have a foundation in Python programming. I am currently learning Machine Learning, Deep Learning, Generative AI, and Large Language Models (LLMs).
        </p>
        <button
          onClick={onNavigateToSkills}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-[#B568E8] hover:text-[#D8B4FE] transition-colors group cursor-pointer"
        >
          <span>View Skills</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { icon: GraduationCap, label: 'Currently Studying', detail: 'ADP Information Technology', place: 'Virtual University of Pakistan' },
          { icon: Code, label: 'Previous Education', detail: 'ICS with Physics', place: 'Completed' },
          { icon: Sparkles, label: 'Programming', detail: 'Python', place: 'Building skills' },
          { icon: Sparkles, label: 'Current Learning', detail: 'Machine Learning · Deep Learning', place: 'Generative AI · LLMs' },
        ].map(({ icon: Icon, label, detail, place }, index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="rounded-2xl border border-white/10 bg-[#17111F]/90 p-6"
          >
            <Icon className="w-5 h-5 text-[#B568E8] mb-5" />
            <p className="text-[10px] uppercase tracking-wider text-[#A897B8] mb-2">{label}</p>
            <h3 className="text-lg font-semibold text-[#F7F2FC] mb-1">{detail}</h3>
            <p className="text-xs text-[#C4B7D1]">{place}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);