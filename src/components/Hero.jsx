import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FiverrIcon } from './Icons';
import Profile3D from './Profile3D';
import RoleRotator from './RoleRotator';
import TechTicker from './TechTicker';

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 lg:pt-[104px] pb-0 bg-[#080808] select-none"
    >
      {/* 1. Multi-Tier Obsidian & Deep Burgundy Volumetric Lighting */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1200px] h-[580px] rounded-full blur-[180px] pointer-events-none opacity-45 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56, 19, 34, 0.78) 0%, rgba(17, 13, 16, 0.45) 55%, transparent 78%)'
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[560px] sm:w-[760px] h-[560px] sm:h-[760px] rounded-full blur-[190px] pointer-events-none opacity-30 -z-10"
        style={{
          background:
            'radial-gradient(circle, rgba(112, 36, 63, 0.30) 0%, rgba(8, 8, 8, 0) 70%)'
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[560px] sm:w-[760px] h-[560px] sm:h-[760px] rounded-full blur-[190px] pointer-events-none opacity-28 -z-10"
        style={{
          background:
            'radial-gradient(circle, rgba(143, 53, 85, 0.26) 0%, rgba(8, 8, 8, 0) 70%)'
        }}
      />

      {/* 2. Restrained Flowing Burgundy & Dusty Rose Architectural Light Ribbons */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <svg
          className="absolute w-full h-full min-w-[1200px] opacity-35 light-ribbon"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ribbonGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#70243F" stopOpacity="0" />
              <stop offset="35%" stopColor="#8F3555" stopOpacity="0.80" />
              <stop offset="55%" stopColor="#B76E79" stopOpacity="0.80" />
              <stop offset="75%" stopColor="#70243F" stopOpacity="0.40" />
              <stop offset="100%" stopColor="#B76E79" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ribbonGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#B76E79" stopOpacity="0" />
              <stop offset="30%" stopColor="#B76E79" stopOpacity="0.50" />
              <stop offset="60%" stopColor="#8F3555" stopOpacity="0.80" />
              <stop offset="100%" stopColor="#70243F" stopOpacity="0" />
            </linearGradient>
            <filter id="ribbonGlow1" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="28" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="ribbonGlow2" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="34" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          <path
            d="M -100,120 C 350,80 550,420 920,380 C 1200,350 1350,550 1600,520"
            stroke="url(#ribbonGrad1)"
            strokeWidth="12"
            strokeLinecap="round"
            filter="url(#ribbonGlow1)"
          />
          <path
            d="M 100,850 C 450,780 700,560 1020,520 C 1250,490 1420,280 1580,220"
            stroke="url(#ribbonGrad2)"
            strokeWidth="7"
            strokeLinecap="round"
            filter="url(#ribbonGlow2)"
          />
        </svg>
      </div>

      {/* 3. Subtle Subtlety Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none -z-10" />

      {/* 4. Main Hero Two-Column Composition */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 w-full flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center pt-2 sm:pt-4 pb-10 sm:pb-12">
          
          {/* LEFT COLUMN: DOMINANT EDITORIAL SERIF IDENTITY & ACTIONS */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center space-y-5 text-left"
          >
            {/* Refined Academic Pill */}
            <div className="gloss-reflection inline-flex items-center gap-2.5 px-4 py-1.5 bg-gradient-to-r from-[#21151B]/90 to-[#110D10]/90 border border-[#392630] rounded-full self-start shadow-[0_6px_22px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(232,220,224,0.14)] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#B76E79] shadow-[0_0_10px_#8F3555] animate-pulse shrink-0" />
              <span className="text-[11px] font-mono tracking-[0.18em] text-[#E8DCE0] uppercase font-bold">
                CSE &apos;27 | NATIONAL ENGINEERING COLLEGE
              </span>
            </div>

            {/* Dominant Editorial Serif Display Typography */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-mono text-[#A99DA2] tracking-[0.28em] uppercase font-semibold">
                PORTFOLIO OF
              </p>

              <h1 className="font-editorial font-black tracking-tight uppercase leading-[0.95]">
                <span className="block text-5xl sm:text-6xl xl:text-[5rem] text-[#F5F1F2] drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)]">
                  MAHA
                </span>
                <span className="block whitespace-nowrap text-[2.65rem] sm:text-6xl lg:text-[3.65rem] xl:text-[4.65rem] bg-gradient-to-r from-[#E8DCE0] via-[#D49BA4] to-[#B76E79] bg-clip-text text-transparent drop-shadow-[0_8px_28px_rgba(112,36,63,0.45)]">
                  MANISHA M
                </span>
              </h1>

              {/* Animated Role Rotator */}
              <div className="pt-2">
                <RoleRotator />
              </div>
            </div>

            {/* Refined Personal Introduction */}
            <p className="text-sm sm:text-base text-[#A99DA2] font-sans font-normal leading-relaxed max-w-lg">
              Building <span className="text-[#B76E79] font-semibold">scalable full-stack applications</span> and <span className="text-[#E8DCE0] font-semibold">intelligent AI-powered solutions</span>. Passionate about developing <span className="text-[#F5F1F2] font-medium">modern web applications</span>, <span className="text-[#B76E79] font-semibold">machine learning systems</span>, <span className="text-[#E8DCE0] font-semibold">computer vision solutions</span> and <span className="text-[#F5F1F2] font-medium">reliable software architectures</span>.
            </p>

            {/* 3D Lifted Luxury CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#contact"
                className="gloss-button btn-3d-primary px-6 py-3.5 rounded-xl text-[#F5F1F2] text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-2 shrink-0 cursor-pointer"
                data-cursor="pointer"
              >
                <Mail className="w-4 h-4 text-[#E8DCE0]" />
                <span>CONTACT ME</span>
              </a>

              <a
                href="#projects"
                className="gloss-button btn-3d-secondary px-6 py-3.5 rounded-xl text-[#E8DCE0] hover:text-[#B76E79] text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-2 shrink-0 cursor-pointer"
                data-cursor="pointer"
              >
                <span>VIEW PROJECTS</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B76E79]" />
              </a>

              <a
                href="/resume.pdf"
                download="Maha_Manisha_Resume.pdf"
                className="gloss-button btn-3d-secondary px-6 py-3.5 rounded-xl text-[#E8DCE0] hover:text-[#B76E79] text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-2 shrink-0 cursor-pointer"
                data-cursor="pointer"
              >
                <FileText className="w-4 h-4 text-[#B76E79]" />
                <span>RESUME</span>
              </a>
            </div>

            {/* Social Profiles */}
            <div className="flex items-center gap-4 pt-3 text-xs font-mono text-[#A99DA2]">
              <span className="uppercase tracking-widest text-[11px] font-bold text-[#E8DCE0]">PROFILES:</span>
              <a
                href="https://github.com/MahaManisha"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#B76E79] transition-colors flex items-center gap-1.5"
                data-cursor="link"
              >
                <GithubIcon size={14} className="text-[#B76E79]" />
                <span>GitHub</span>
              </a>
              <span>&bull;</span>
              <a
                href="https://www.fiverr.com/s/P2KwBXA"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#B76E79] transition-colors flex items-center gap-1.5"
                data-cursor="link"
              >
                <FiverrIcon size={14} className="text-[#E8DCE0]" />
                <span>Fiverr</span>
              </a>
              <span>&bull;</span>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#B76E79] transition-colors flex items-center gap-1.5"
                data-cursor="link"
              >
                <LinkedinIcon size={14} className="text-[#B76E79]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3D FLOATING PORTRAIT STAGE & GLASS PANELS */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-6 flex items-center justify-center relative w-full"
          >
            <Profile3D />
          </motion.div>

        </div>
      </div>

      {/* 5. Bottom Technology Ticker */}
      <div className="relative z-10 w-full mt-auto">
        <TechTicker />
      </div>
    </section>
  );
};

export default Hero;
