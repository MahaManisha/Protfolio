import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section
      const sections = ['about', 'skills', 'architecture', 'projects', 'experience', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'My Journey', href: '#architecture', id: 'architecture' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Certificates', href: '#certifications', id: 'certifications' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 select-none border-b border-[rgba(255,255,255,0.08)] ${
        isScrolled 
          ? 'py-3 sm:py-3.5 shadow-[0_12px_35px_rgba(0,0,0,0.7)]' 
          : 'py-4 sm:py-4.5'
      }`}
      style={{
        backgroundColor: 'rgba(16, 21, 37, 0.78)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: isScrolled
          ? 'inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 18px 40px rgba(0, 0, 0, 0.75)'
          : 'inset 0 1px 0 rgba(255, 255, 255, 0.08)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-12 items-center">
        
        {/* LEFT: BRAND LOGO WITH ELECTRIC CORAL STATUS INDICATOR */}
        <div className="col-span-8 lg:col-span-3 flex items-center">
          <a 
            href="#hero" 
            className="group flex items-center gap-2.5 text-base sm:text-lg font-serif font-black tracking-[0.16em] uppercase transition-colors"
            data-cursor="link"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF634E] shadow-[0_0_10px_#FF634E,0_0_20px_rgba(255,99,78,0.5)] animate-pulse shrink-0" />
            <span className="text-[#F4F1EA] group-hover:text-[#FF9A80] transition-colors">
              MAHA MANISHA
            </span>
          </a>
        </div>

        {/* CENTER: DESKTOP NAVIGATION LINKS WITH LUMINOUS UNDERLINE */}
        <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 col-span-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative whitespace-nowrap text-xs font-mono tracking-widest uppercase transition-colors duration-200 py-1.5 ${
                  isActive 
                    ? 'text-[#F4F1EA] font-bold' 
                    : 'text-[#A8B0BF] hover:text-[#FF9A80]'
                }`}
                data-cursor="link"
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.span 
                    layoutId="activeNavUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#FF9A80] via-[#FF634E] to-[#FF9A80] shadow-[0_0_12px_#FF634E,0_0_20px_rgba(255,99,78,0.6)]" 
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: PREMIUM OUTLINED RESUME BUTTON WITH GLOSSY CORAL HIGHLIGHT */}
        <div className="hidden lg:flex items-center justify-end col-span-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download
            className="gloss-button group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#1A233A]/80 to-[#101525]/80 hover:from-[#FF634E] hover:to-[#FF755E] border border-[rgba(255,99,78,0.25)] hover:border-[#FF634E] text-[#F4F1EA] hover:text-[#101525] text-xs font-mono font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.14)] hover:shadow-[0_0_25px_rgba(255,99,78,0.5),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:-translate-y-0.5"
            data-cursor="link"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF634E] group-hover:text-[#101525] transition-colors" />
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex lg:hidden col-span-4 justify-end items-center">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-[#1A233A]/80 border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] hover:border-[#FF634E] hover:text-[#FF9A80] transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* MOBILE NAVIGATION DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[rgba(255,255,255,0.12)] px-6 py-5 space-y-4 shadow-2xl backdrop-blur-2xl"
            style={{
              backgroundColor: 'rgba(16, 21, 37, 0.96)',
            }}
          >
            <nav className="flex flex-col space-y-2.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-xs font-mono tracking-widest uppercase py-2 border-b border-[rgba(255,255,255,0.08)] flex items-center justify-between ${
                      isActive ? 'text-[#FF634E] font-bold' : 'text-[#A8B0BF] hover:text-[#F4F1EA]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FF634E] shadow-[0_0_8px_#FF634E]" />}
                  </a>
                );
              })}
            </nav>

            <div className="pt-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-[#FF634E] via-[#FF755E] to-[#FF634E] text-[#101525] text-xs font-mono font-bold tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(255,99,78,0.4)]"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;