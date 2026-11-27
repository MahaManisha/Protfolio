import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  GraduationCap, 
  Building2, 
  Award, 
  Briefcase, 
  FolderGit2, 
  Layers, 
  Brain, 
  CheckCircle2, 
  ShieldCheck, 
  Terminal,
  Zap
} from 'lucide-react';
import ParticleBackground from './ParticleBackground';

// Animated Counter Component for Statistics
const AnimatedStat = ({ end, duration = 2, decimals = 0, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      const current = progress * (2 - progress) * end;
      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
};

const About = () => {
  // Three Core Editorial Engineering Philosophy Features
  const philosophyFeatures = [
    {
      num: "01",
      title: "SCALABLE SOFTWARE ENGINEERING",
      description: "Building full-stack applications, robust backend systems, REST APIs and distributed software architectures.",
      icon: <Layers className="w-5 h-5 text-[#FF634E]" />
    },
    {
      num: "02",
      title: "INTELLIGENT TECHNOLOGY",
      description: "Exploring Machine Learning, Deep Learning, Computer Vision and AI-powered applications to solve practical problems.",
      icon: <Brain className="w-5 h-5 text-[#FF9A80]" />
    },
    {
      num: "03",
      title: "ENGINEERING EXCELLENCE",
      description: "Focusing on clean code, system architecture, problem solving, maintainability and performance.",
      icon: <ShieldCheck className="w-5 h-5 text-[#FF634E]" />
    }
  ];

  // Verified Portfolio Statistics (Single Source of Truth)
  const statistics = [
    {
      label: "Academic CGPA",
      value: 8.36,
      suffix: "",
      decimals: 2,
      sub: "B.E. Computer Science • NEC",
      icon: <GraduationCap className="w-5 h-5 text-[#FF634E]" />
    },
    {
      label: "Verified Projects",
      value: 6,
      suffix: "+",
      decimals: 0,
      sub: "Full-Stack & Edge AI Platforms",
      icon: <FolderGit2 className="w-5 h-5 text-[#FF9A80]" />
    },
    {
      label: "Professional Roles",
      value: 3,
      suffix: "+",
      decimals: 0,
      sub: "Freelance Fiverr & IE Club Lead",
      icon: <Briefcase className="w-5 h-5 text-[#FF634E]" />
    },
    {
      label: "Industry Credentials",
      value: 20,
      suffix: "+",
      decimals: 0,
      sub: "NPTEL Discipline Star & Cloud",
      icon: <Award className="w-5 h-5 text-[#FF9A80]" />
    }
  ];

  return (
    <section 
      id="about" 
      className="relative pt-12 sm:pt-[50px] pb-16 sm:pb-20 bg-[#141B2D] text-[#F4F1EA] overflow-hidden select-none"
    >
      {/* 1. Subtle Cinematic Ambient Glows */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 -left-32 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(255, 99, 78, 0.25) 0%, rgba(20, 27, 45, 0.1) 60%, transparent 75%)' }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/4 -right-32 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 154, 128, 0.2) 0%, rgba(28, 38, 57, 0.2) 50%, transparent 75%)' }}
      />

      {/* 2. Geometric Light Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      {/* 3. Constellation Particles Background */}
      <ParticleBackground />

      {/* 4. Colossal Watermark Outline */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden">
        <h2 
          className="text-[16vw] font-serif font-black uppercase text-[#F4F1EA]/[0.025] tracking-tighter select-none leading-none"
        >
          IDENTITY
        </h2>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Counter Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-[#FF634E]"></span>
          <span className="text-xs font-mono tracking-widest text-[#FF634E] uppercase font-bold">
            01 / PERSONAL PROFILE
          </span>
        </motion.div>

        {/* HERO HEADING & RECRUITER-FRIENDLY INTRODUCTION */}
        <div className="mb-10 sm:mb-12 max-w-4xl">
          
          {/* Main Editorial Heading */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-[1.08]"
          >
            ENGINEERING <br className="hidden sm:block" />
            <span className="text-[#FF634E]">
              INTELLIGENCE.
            </span> <br />
            BUILDING <span>IMPACT.</span>
            <span className="inline-block w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 rounded-full bg-[#FF634E] shadow-[0_0_12px_#FF634E] ml-2.5 align-middle animate-pulse" />
          </motion.h2>

          {/* Professional Introduction */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-[#A8B0BF] font-normal leading-relaxed max-w-3xl"
          >
            I'm <span className="text-[#F4F1EA] font-bold">Maha Manisha M</span>, a Computer Science and Engineering student passionate about <span className="text-[#F4F1EA] font-semibold">Full Stack Development</span> and <span className="text-[#F4F1EA] font-semibold">Artificial Intelligence</span>. I enjoy designing scalable software applications, developing intelligent systems and solving real-world engineering problems through technology.
          </motion.p>
        </div>

        {/* ASYMMETRICAL 2-COLUMN SPLIT: PROFILE PANEL vs PHILOSOPHY FEATURES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-16 sm:mb-20">
          
          {/* LEFT COLUMN: PROFESSIONAL PROFILE PANEL (col-span-5) */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative group p-8 sm:p-9 rounded-2xl bg-[#1C2639]/75 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/50 transition-all duration-500 shadow-[0_20px_45px_rgba(0,0,0,0.45)] flex flex-col justify-between h-full overflow-hidden">
              
              {/* Corner Accents in Coral */}
              <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#FF634E]/60 pointer-events-none" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#FF634E]/60 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#FF634E]/60 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#FF634E]/60 pointer-events-none" />

              {/* Top Panel Banner */}
              <div className="pb-6 border-b border-[rgba(255,255,255,0.12)] mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF634E]">
                      <Terminal className="w-4 h-4 text-[#FF634E]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] block">
                        THE ENGINEERING IDENTITY
                      </span>
                      <span className="text-xs font-serif font-bold text-[#F4F1EA] uppercase block">
                        MAHA MANISHA M
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#FF634E]/15 border border-[#FF634E]/30 text-[#FF634E] font-bold">
                    CSE '27
                  </span>
                </div>
              </div>

              {/* Information Rows */}
              <div className="space-y-5 flex-grow">
                
                {/* EDUCATION */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF634E] shrink-0 mt-0.5">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block">
                      EDUCATION
                    </span>
                    <h5 className="text-sm sm:text-base font-serif font-bold text-[#F4F1EA] uppercase">
                      B.E. Computer Science &amp; Engineering
                    </h5>
                  </div>
                </div>

                {/* INSTITUTION */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF9A80] shrink-0 mt-0.5">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block">
                      INSTITUTION
                    </span>
                    <h5 className="text-sm font-sans text-[#F4F1EA] font-medium">
                      National Engineering College, Kovilpatti
                    </h5>
                  </div>
                </div>

                {/* CGPA */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF634E] shrink-0 mt-0.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block">
                      CUMULATIVE CGPA
                    </span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-serif font-black text-[#F4F1EA]">
                        8.36
                      </span>
                      <span className="text-xs font-mono text-[#FF634E] font-bold">
                        / 10.0 CGPA
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              {/* PROFESSIONAL IDENTITY PILLS */}
              <div className="pt-6 border-t border-[rgba(255,255,255,0.12)] mt-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block mb-3">
                  PROFESSIONAL IDENTITY
                </span>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.10)]">
                    <span className="w-2 h-2 rounded-full bg-[#FF634E]" />
                    <span className="text-xs font-serif font-bold text-[#F4F1EA] tracking-wider uppercase">
                      Full Stack Developer
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.10)]">
                    <span className="w-2 h-2 rounded-full bg-[#FF9A80]" />
                    <span className="text-xs font-serif font-bold text-[#F4F1EA] tracking-wider uppercase">
                      AI / ML Engineer
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.10)]">
                    <span className="w-2 h-2 rounded-full bg-[#A8B0BF]" />
                    <span className="text-xs font-serif font-bold text-[#F4F1EA] tracking-wider uppercase">
                      Software Engineer
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* RIGHT COLUMN: ENGINEERING PHILOSOPHY (col-span-7: 3 Feature Blocks) */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-between space-y-4 sm:space-y-5"
          >
            {philosophyFeatures.map((feat, idx) => (
              <motion.div
                key={feat.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group relative p-6 sm:p-7 rounded-2xl bg-[#1C2639]/70 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] hover:bg-[#1C2639]/90 transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.35)] overflow-hidden hover:-translate-y-0.5"
              >
                {/* Left Subtle Coral Accent Strip on Hover */}
                <div className="absolute top-0 left-0 bottom-0 w-1 bg-[#FF634E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-start gap-5">
                  
                  {/* Large Elegant Number */}
                  <div className="shrink-0 pt-0.5">
                    <span className="font-serif text-2xl sm:text-3xl font-black text-[#FF634E]">
                      {feat.num}
                    </span>
                  </div>

                  {/* Content & Icon */}
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <h4 className="text-base sm:text-lg font-serif font-bold uppercase tracking-tight text-[#F4F1EA] group-hover:text-[#FF634E] transition-colors">
                        {feat.title}
                      </h4>
                      <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] shrink-0">
                        {feat.icon}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-[#A8B0BF] leading-relaxed font-normal">
                      {feat.description}
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}

            {/* Quick Architectural Statement Note */}
            <div className="p-5 rounded-xl bg-[#1C2639]/50 border border-[rgba(255,255,255,0.12)] flex items-center gap-3">
              <Zap className="w-4 h-4 text-[#FF634E] shrink-0" />
              <p className="text-xs font-mono text-[#A8B0BF] leading-relaxed">
                Dedicated to bridging deterministic backend engineering with modern client interactivity and edge deep learning.
              </p>
            </div>
          </motion.div>

        </div>

        {/* 6. ACHIEVEMENT STATISTICS STRIP AT BOTTOM */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pt-6 border-t border-[rgba(255,255,255,0.12)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#FF634E] font-bold block mb-1">
                AUTHENTICATED METRICS
              </span>
              <h4 className="text-xl sm:text-2xl font-serif font-black uppercase tracking-tight text-[#F4F1EA]">
                ACHIEVEMENT <span className="text-[#FF634E]">STATISTICS</span>
              </h4>
            </div>
            <span className="text-xs font-mono text-[#A8B0BF]">
              VERIFIED PORTFOLIO DATA
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {statistics.map((stat) => (
              <div
                key={stat.label}
                className="relative rounded-2xl p-6 bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-300 shadow-[0_15px_35px_rgba(0,0,0,0.35)] overflow-hidden group hover:-translate-y-1"
              >
                {/* Top Subtle Coral Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF634E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold">
                    {stat.label}
                  </span>
                  <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] group-hover:scale-105 transition-transform">
                    {stat.icon}
                  </div>
                </div>

                <div className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-[#F4F1EA] my-1">
                  <AnimatedStat 
                    end={stat.value} 
                    decimals={stat.decimals} 
                    suffix={stat.suffix} 
                  />
                </div>

                <p className="text-xs text-[#A8B0BF] font-normal mt-1.5 line-clamp-1">
                  {stat.sub}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
