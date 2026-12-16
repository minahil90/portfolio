import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, Mail, MapPin, GraduationCap, Code, Compass, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA, SKILLS_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#07080c]/85 backdrop-blur-md cursor-pointer print:hidden"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0C0812] text-[#F7F2FC] border border-white/15 rounded-3xl shadow-2xl z-10 p-6 sm:p-10 print:bg-[#17111F] print:text-black print:border-none print:shadow-none print:max-h-none print:overflow-visible"
        >
          {/* Header Action Bar */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10 print:hidden">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#8B43C7] font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Resume</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#241831] hover:bg-[#8B43C7] hover:text-white border border-white/10 text-[#F7F2FC] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / PDF</span>
              </button>
              <button
                onClick={onClose}
                aria-label="Close CV Modal"
                className="p-2 rounded-full bg-[#241831] hover:bg-white/10 text-[#D5C9E0] hover:text-[#F7F2FC] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Content */}
          <div className="space-y-8">
            {/* Header / Identity */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10 print:border-gray-300">
              <div>
                <h1 className="text-3xl sm:text-4xl font-serif text-[#F7F2FC] print:text-black uppercase tracking-wide">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-xs font-semibold text-[#8B43C7] tracking-widest uppercase mt-1">
                  {PERSONAL_INFO.title}
                </p>
              </div>
              <div className="flex flex-col text-xs text-[#C4B7D1] print:text-gray-700 space-y-1">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#8B43C7]" />
                  {PERSONAL_INFO.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8B43C7]" />
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            {/* Executive Statement */}
            <div>
              <h2 className="text-[10px] uppercase tracking-widest font-bold text-[#8B43C7] mb-2">
                Executive Profile & Objective
              </h2>
              <p className="text-xs sm:text-sm text-[#D5C9E0] print:text-gray-800 leading-relaxed font-sans">
                {PERSONAL_INFO.aboutIntro}
              </p>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-[10px] uppercase tracking-widest font-bold text-[#8B43C7] mb-4 flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>Education</span>
              </h2>
              <div className="space-y-4">
                {EDUCATION_DATA.map((edu) => (
                  <div key={edu.id} className="p-4 rounded-xl bg-[#17111F] border border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h3 className="font-serif font-bold text-sm text-[#F7F2FC]">
                        {edu.degree} | {edu.field}
                      </h3>
                      <span className="text-xs text-[#8B43C7] font-mono font-medium">
                        {edu.period}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#A897B8] mb-2">
                      <span>{edu.institution}</span>
                      <span className="font-semibold text-[#E9DFF2]">{edu.status}</span>
                    </div>
                </div>
                ))}
              </div>
            </div>

            {/* Core Competencies & Skills */}
            <div>
              <h2 className="text-[10px] uppercase tracking-widest font-bold text-[#8B43C7] mb-3 flex items-center gap-2">
                <Code className="w-4 h-4" />
                <span>Core Competencies & Toolkits</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SKILLS_DATA.map((s) => (
                  <div key={s.id} className="p-3 rounded-xl bg-[#17111F] border border-white/10">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-xs text-[#F7F2FC]">{s.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#241831] text-[#8B43C7] font-medium">
                        {s.level}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#A897B8]">
                      {s.tools.join(' • ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
