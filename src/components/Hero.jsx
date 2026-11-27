import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FiverrIcon } from './Icons';
import Profile3D from './Profile3D';
import RoleRotator from './RoleRotator';
import TechTicker from './TechTicker';

const Hero = () => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 lg:pt-[105px] pb-0 bg-[#141B2D] select-none"
    >
      {/* 1. Multi-Tier Layered Cinematic Radial Gradients for Deep Navy Volumetric Space */}
      <div 
        aria-hidden="true" 
        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full blur-[170px] pointer-events-none opacity-45 -z-10"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(26, 35, 58, 0.90) 0%, rgba(16, 21, 37, 0.55) 50%, transparent 75%)'
        }}
      />
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] rounded-full blur-[190px] pointer-events-none opacity-30 -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(255, 99, 78, 0.24) 0%, rgba(20, 27, 45, 0) 70%)'
        }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[550px] sm:w-[750px] h-[550px] sm:h-[750px] rounded-full blur-[190px] pointer-events-none opacity-25 -z-10"
        style={{
          background: 'radial-gradient(circle, rgba(255, 154, 128, 0.20) 0%, rgba(20, 27, 45, 0) 70%)'
        }}
      />

      {/* 2. Flowing Coral Light Ribbons (Cinematic Automotive & High-Tech Styling) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <svg 
          className="absolute w-full h-full min-w-[1200px] opacity-40 light-ribbon"
          viewBox="0 0 1440 900" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="ribbonGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF634E" stopOpacity="0" />
              <stop offset="35%" stopColor="#FF634E" stopOpacity="0.8" />
              <stop offset="55%" stopColor="#FF9A80" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#FF634E" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FF9A80" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="ribbonGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF9A80" stopOpacity="0" />
              <stop offset="30%" stopColor="#FF9A80" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#FF634E" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FF634E" stopOpacity="0" />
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

          {/* Ribbon 1: Sweeps from top-left, curves dynamically behind portrait */}
          <path 
            d="M -100,120 C 350,80 550,420 920,380 C 1200,350 1350,550 1600,520" 
            stroke="url(#ribbonGrad1)" 
            strokeWidth="14" 
            strokeLinecap="round" 
            filter="url(#ribbonGlow1)" 
          />

          {/* Ribbon 2: Secondary fine aerodynamic ribbon sweeping from bottom-center */}
          <path 
            d="M 100,850 C 450,780 700,560 1020,520 C 1250,490 1420,280 1580,220" 
            stroke="url(#ribbonGrad2)" 
            strokeWidth="8" 
            strokeLinecap="round" 
            filter="url(#ribbonGlow2)" 
          />
        </svg>
      </div>

      {/* 3. Outer Edge Volumetric Light Streaks */}
      <div 
        aria-hidden="true"
        className="light-streak absolute -top-12 -left-20 w-[440px] sm:w-[600px] h-[150px] pointer-events-none -z-10"
        style={{
          '--rot': '-25deg',
          background: 'radial-gradient(ellipse at center, rgba(255, 99, 78, 0.45) 0%, rgba(255, 154, 128, 0.20) 45%, transparent 75%)',
          filter: 'blur(35px)',
          transform: 'rotate(-25deg)',
        }}
      />
      <div 
        aria-hidden="true"
        className="light-streak absolute bottom-20 -right-24 w-[480px] sm:w-[640px] h-[160px] pointer-events-none -z-10"
        style={{
          '--rot': '-35deg',
          background: 'radial-gradient(ellipse at center, rgba(255, 99, 78, 0.38) 0%, rgba(255, 154, 128, 0.14) 50%, transparent 80%)',
          filter: 'blur(45px)',
          transform: 'rotate(-35deg)',
          animationDelay: '-5.2s'
        }}
      />

      {/* 4. Precision Subtle Architectural Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-35 pointer-events-none -z-10" />

      {/* 5. Main Hero Two-Column Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full flex-grow flex flex-col justify-center">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center pt-2 sm:pt-4 pb-8 sm:pb-12">
          
          {/* LEFT SIDE – PERSONAL INTRODUCTION */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col justify-center space-y-5 text-left"
          >
            {/* Small Academic Badge with Moving Glass Reflection */}
            <div className="gloss-reflection inline-flex items-center gap-2.5 px-4 py-1.5 bg-gradient-to-r from-[#1A233A]/85 to-[#101525]/85 border border-[rgba(255,99,78,0.28)] rounded-full self-start shadow-[0_4px_20px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.18)] backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF634E] shadow-[0_0_10px_#FF634E] animate-pulse shrink-0" />
              <span className="text-[11px] font-mono tracking-widest text-[#F4F1EA] uppercase font-bold">
                CSE '27 | NATIONAL ENGINEERING COLLEGE
              </span>
            </div>

            {/* Typography Header */}
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-mono text-[#A8B0BF] tracking-[0.28em] uppercase font-bold">
                PORTFOLIO OF
              </p>

              <h1 className="text-5xl sm:text-7xl xl:text-8xl font-serif font-black tracking-tight uppercase leading-[0.98] text-[#F4F1EA]">
                MAHA <br />
                <span className="text-[#FF634E] drop-shadow-[0_0_28px_rgba(255,99,78,0.40)]">
                  MANISHA M
                </span>
              </h1>

              {/* Animated Role Rotator with Complete Phrases */}
              <div className="pt-2">
                <RoleRotator />
              </div>
            </div>

            {/* Introduction with Coral Highlighted Terms */}
            <p className="text-sm sm:text-base text-[#A8B0BF] font-normal leading-relaxed max-w-xl">
              Building <span className="text-[#FF634E] font-semibold">scalable full-stack applications</span> and <span className="text-[#FF9A80] font-semibold">intelligent AI-powered solutions</span>. Passionate about developing <span className="text-[#F4F1EA] font-semibold">modern web applications</span>, <span className="text-[#FF634E] font-semibold">machine learning systems</span>, <span className="text-[#FF9A80] font-semibold">computer vision solutions</span> and <span className="text-[#F4F1EA] font-semibold">reliable software architectures</span>.
            </p>

            {/* CTA Buttons with Glossy Reflection & Soft Glow Shadows */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* 1. CONTACT ME - Glossy Electric Coral Gradient CTA */}
              <a
                href="#contact"
                className="gloss-button px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF634E] via-[#FF755E] to-[#FF523B] text-[#101525] text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 shadow-[0_0_25px_rgba(255,99,78,0.45),0_10px_25px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.45)] hover:shadow-[0_0_38px_rgba(255,99,78,0.7),0_15px_30px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.65)] hover:-translate-y-0.5 flex items-center gap-2 shrink-0 cursor-pointer"
                data-cursor="pointer"
              >
                <Mail className="w-4 h-4 text-[#101525]" />
                <span>CONTACT ME</span>
              </a>

              {/* 2. VIEW PROJECTS - Smoked Glass Secondary with Inset Bevel */}
              <a
                href="#projects"
                className="gloss-button px-6 py-3.5 rounded-xl bg-gradient-to-br from-[#1A233A]/75 to-[#101525]/85 backdrop-blur-md border border-[rgba(255,99,78,0.25)] hover:border-[#FF634E] text-[#F4F1EA] hover:text-[#FF9A80] text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.14)] hover:shadow-[0_0_22px_rgba(255,99,78,0.35),inset_0_1px_1px_rgba(255,255,255,0.28)] hover:-translate-y-0.5 flex items-center gap-2 shrink-0 cursor-pointer"
                data-cursor="pointer"
              >
                <span>VIEW PROJECTS</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#FF634E]" />
              </a>

              {/* 3. RESUME - Outlined Glass Secondary */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download
                className="gloss-button px-6 py-3.5 rounded-xl bg-gradient-to-br from-[#1A233A]/55 to-[#101525]/65 backdrop-blur-md border border-[rgba(255,255,255,0.14)] hover:border-[#FF634E] text-[#F4F1EA] hover:text-[#FF9A80] text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.10)] hover:shadow-[0_0_22px_rgba(255,99,78,0.35)] hover:-translate-y-0.5 flex items-center gap-2 shrink-0 cursor-pointer"
                data-cursor="pointer"
              >
                <FileText className="w-4 h-4 text-[#FF9A80]" />
                <span>RESUME</span>
              </a>
            </div>

            {/* Social Channels */}
            <div className="flex items-center gap-4 pt-3 text-xs font-mono text-[#A8B0BF]">
              <span className="uppercase tracking-widest text-[11px] font-bold text-[#F4F1EA]">PROFILES:</span>
              <a 
                href="https://github.com/MahaManisha" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-[#FF634E] transition-colors flex items-center gap-1.5"
                data-cursor="link"
              >
                <GithubIcon size={14} className="text-[#FF634E]" />
                <span>GitHub</span>
              </a>
              <span>&bull;</span>
              <a 
                href="https://www.fiverr.com/s/P2KwBXA" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-[#FF634E] transition-colors flex items-center gap-1.5"
                data-cursor="link"
              >
                <FiverrIcon size={14} className="text-[#FF9A80]" />
                <span>Fiverr</span>
              </a>
              <span>&bull;</span>
              <a 
                href="https://www.linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-[#FF634E] transition-colors flex items-center gap-1.5"
                data-cursor="link"
              >
                <LinkedinIcon size={14} className="text-[#FF634E]" />
                <span>LinkedIn</span>
              </a>
            </div>

          </motion.div>

          {/* RIGHT SIDE – 3D INTERACTIVE PORTRAIT & FLOATING CARDS */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="lg:col-span-6 flex items-center justify-center relative w-full"
          >
            <Profile3D />
          </motion.div>

        </div>

      </div>

      {/* 6. Continuous Technology Ticker at the Section Bottom */}
      <div className="relative z-10 w-full mt-auto">
        <TechTicker />
      </div>

    </section>
  );
};

export default Hero;