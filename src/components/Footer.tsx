import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => (
  <footer className="bg-[#100B17] text-[#F7F2FC] border-t border-white/10 px-6 sm:px-8 py-8">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
      <div>
        <p className="font-semibold">{PERSONAL_INFO.name}</p>
        <p className="text-xs text-[#A897B8]">ADP IT Student · Python & AI Learner</p>
      </div>
      <div className="flex items-center gap-4">
        <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-flex items-center gap-2 text-xs text-[#D5C9E0] hover:text-[#B568E8] transition-colors">
          <Mail className="w-4 h-4" /> {PERSONAL_INFO.email}
        </a>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="p-2 rounded-full border border-white/10 text-[#B568E8] hover:bg-[#241831] cursor-pointer">
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  </footer>
);