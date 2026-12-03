import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'architecture', 'projects', 'experience', 'education', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 220;

      let matched = '';
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            matched = section === 'hero' ? '' : section;
            break;
          }
        }
      }
      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 select-none border-b border-[#392630]/80 ${
        isScrolled 
          ? 'py-3 sm:py-3.5 shadow-[0_12px_35px_rgba(0,0,0,0.85)]' 
          : 'py-4 sm:py-4.5'
      }`}
      style={{
        backgroundColor: 'rgba(8, 8, 8, 0.84)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: isScrolled
          ? 'inset 0 1px 0 rgba(232, 220, 224, 0.08), 0 18px 40px rgba(0, 0, 0, 0.85)'
          : 'inset 0 1px 0 rgba(232, 220, 224, 0.06)'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-12 items-center">
        
        {/* LEFT: BRAND LOGO WITH BURGUNDY STATUS INDICATOR */}
        <div className="col-span-8 lg:col-span-3 flex items-center">
          <a 
            href="#hero" 
            className="group flex items-center gap-2.5 text-base sm:text-lg font-serif font-extrabold tracking-[0.16em] uppercase transition-colors"
            data-cursor="link"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#8F3555] shadow-[0_0_10px_#8F3555,0_0_20px_rgba(143,53,85,0.65)] animate-pulse shrink-0" />
            <span className="text-[#F5F1F2] group-hover:text-[#E8DCE0] transition-colors">
              MAHA MANISHA
            </span>
          </a>
        </div>

        {/* CENTER: DESKTOP NAVIGATION LINKS WITH BURGUNDY ACTIVE UNDERLINE */}
        <nav className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 col-span-6">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative whitespace-nowrap text-xs font-mono tracking-widest uppercase transition-colors duration-200 py-1.5 ${
                  isActive 
                    ? 'text-[#E8DCE0] font-bold' 
                    : 'text-[#E8DCE0]/75 hover:text-[#B76E79]'
                }`}
                data-cursor="link"
              >
                <span>{link.name}</span>
                {isActive && (
                  <motion.span 
                    layoutId="activeNavUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#70243F] via-[#B76E79] to-[#70243F] shadow-[0_0_12px_rgba(143,53,85,0.85)]" 
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: PREMIUM BURGUNDY RESUME BUTTON */}
        <div className="hidden lg:flex items-center justify-end col-span-3">
          <a
            href="/resume.pdf"
            download="Maha_Manisha_Resume.pdf"
            className="gloss-button group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#381322] via-[#70243F] to-[#381322] hover:from-[#70243F] hover:via-[#8F3555] hover:to-[#70243F] border border-[#B76E79]/40 hover:border-[#B76E79] text-[#F5F1F2] text-xs font-mono font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(232,220,224,0.18)] hover:shadow-[0_0_24px_rgba(112,36,63,0.65),inset_0_1px_1px_rgba(232,220,224,0.3)] hover:-translate-y-0.5"
            data-cursor="link"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#E8DCE0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="flex lg:hidden col-span-4 justify-end items-center">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-[#171217]/90 border border-[#392630] text-[#E8DCE0] hover:border-[#8F3555] hover:text-[#B76E79] transition-colors"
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
            className="lg:hidden border-t border-[#392630] px-6 py-5 space-y-4 shadow-2xl backdrop-blur-2xl"
            style={{
              backgroundColor: 'rgba(8, 8, 8, 0.96)',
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
                    className={`text-xs font-mono tracking-widest uppercase py-2 border-b border-[#392630]/60 flex items-center justify-between ${
                      isActive ? 'text-[#B76E79] font-bold' : 'text-[#E8DCE0]/80 hover:text-[#F5F1F2]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#8F3555] shadow-[0_0_8px_#8F3555]" />}
                  </a>
                );
              })}
            </nav>

            <div className="pt-2">
              <a
                href="/resume.pdf"
                download="Maha_Manisha_Resume.pdf"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-[#381322] via-[#70243F] to-[#8F3555] border border-[#B76E79]/40 text-[#F5F1F2] text-xs font-mono font-bold tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(112,36,63,0.45)]"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hairline Burgundy Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#70243F] via-[#B76E79] to-[#E8DCE0] pointer-events-none"
      />
    </header>
  );
};

export default Navbar;
