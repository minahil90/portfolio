import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, FileText, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section
      const sections = ['hero', 'about', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3.5 bg-[#0C0812]/90 backdrop-blur-md border-b border-white/10 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Brand Logo - Artistic Flair Monogram */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            id="nav-brand-link"
          >
            <span className="font-serif italic text-2xl tracking-tighter text-[#F7F2FC] group-hover:text-[#8B43C7] transition-colors">
              M.T.
            </span>
            <div className="flex flex-col border-l border-white/10 pl-3">
              <span className="font-medium tracking-[0.18em] text-[11px] uppercase text-[#F7F2FC]">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[9px] tracking-[0.2em] text-[#8B43C7] font-semibold uppercase hidden sm:inline-block">
                ADP IT Student
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links - Artistic Flair style */}
          <nav className="hidden lg:flex items-center gap-6 bg-[#17111F]/70 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 shadow-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  id={`nav-link-${link.id}`}
                  className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-200 relative ${
                    isActive
                      ? 'text-[#F7F2FC] underline underline-offset-8 decoration-1 decoration-[#8B43C7]'
                      : 'text-[#8B43C7] hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              id="nav-resume-btn"
              className="group flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold px-4 py-2 border border-white/30 text-[#F7F2FC] hover:bg-[#B568E8] hover:text-[#0C0812] transition-all duration-300 cursor-pointer"
            >
              <FileText className="w-3 h-3 text-[#8B43C7] group-hover:text-white" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              id="nav-contact-cta"
              className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-bold px-5 py-2 bg-[#B568E8] text-white hover:bg-[#8B43C7] transition-all duration-300 cursor-pointer shadow-sm"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            id="nav-mobile-toggle"
            className="lg:hidden p-2.5 rounded-full bg-[#17111F] border border-white/10 text-[#F7F2FC] hover:bg-[#241831] transition-colors shadow-sm"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[72px] z-40 p-6 mx-4 rounded-2xl bg-[#0C0812]/95 backdrop-blur-xl border border-white/10 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-xs uppercase tracking-[0.15em] font-bold transition-colors ${
                      isActive
                        ? 'bg-[#241831] text-[#F7F2FC] border border-[#8B43C7]/30'
                        : 'text-[#D5C9E0] hover:bg-[#241831] hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <Sparkles className="w-3.5 h-3.5 text-[#8B43C7]" />}
                  </a>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 border border-white/30 text-[#F7F2FC] font-bold text-[10px] tracking-widest uppercase hover:bg-[#B568E8] hover:text-[#0C0812] transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#8B43C7]" />
                  <span>View & Download Resume</span>
                </button>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-[#B568E8] text-white font-bold text-[10px] tracking-widest uppercase hover:bg-[#8B43C7] transition-colors"
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
