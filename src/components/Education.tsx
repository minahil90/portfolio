import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export const Education: React.FC = () => (
  <section id="education" className="py-24 sm:py-32 px-6 sm:px-8 relative bg-[#0C0812] border-t border-white/10">
    <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#B568E8]/10 rounded-full blur-[140px] pointer-events-none" />
    <div className="max-w-5xl mx-auto relative">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-[#B568E8] mb-3">
          <span className="w-6 h-px bg-[#B568E8]" /> Education
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#F7F2FC]">
          MY <span className="italic text-[#B568E8]">EDUCATION</span>
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EDUCATION_DATA.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className="rounded-2xl border border-white/10 bg-[#17111F]/90 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#241831] text-[#B568E8]">
                <GraduationCap className="w-6 h-6" />
              </span>
              <span className="rounded-full border border-white/10 bg-[#241831] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D5C9E0]">
                {item.period}
              </span>
            </div>
            <p className="text-sm text-[#B568E8] font-semibold mb-2">{item.field}</p>
            <h3 className="text-2xl font-serif text-[#F7F2FC] mb-2">{item.degree}</h3>
            <p className="text-sm text-[#D5C9E0] mb-4">{item.institution}</p>
            <p className="text-sm text-[#C4B7D1] leading-relaxed mb-5">{item.description}</p>
            <div className="flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-[#A897B8]">
              <MapPin className="w-3.5 h-3.5" /> {item.location}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);