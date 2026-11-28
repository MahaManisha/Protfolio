import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  useInView, 
  useMotionValue, 
  useSpring, 
  useTransform, 
  useMotionTemplate 
} from 'framer-motion';
import { 
  GraduationCap, 
  Building2, 
  Award, 
  Briefcase, 
  FolderGit2, 
  Layers, 
  Brain, 
  ShieldCheck, 
  Terminal, 
  Zap, 
  Sparkles 
} from 'lucide-react';
import ParticleBackground from './ParticleBackground';

// Animated Counter Component with quartic ease-out for ultra-smooth deceleration
const AnimatedStat = ({ end, duration = 2.4, decimals = 0, suffix = "" }) => {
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
      
      // Quartic ease-out: rapid acceleration then graceful luxury deceleration
      const ease = 1 - Math.pow(1 - progress, 4);
      const current = ease * end;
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

// High-Performance 60FPS Hardware-Accelerated 3D Perspective Tilt Card
const Card3D = ({ 
  children, 
  className = "", 
  maxTilt = 5, 
  glow = true, 
  glowColor = "rgba(255, 99, 78, 0.18)" 
}) => {
  const cardRef = useRef(null);
  
  // Normalized cursor coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const isHovered = useMotionValue(0);

  // Physics-based spring config for weighted luxury motion
  const springConfig = { stiffness: 240, damping: 26, mass: 0.65 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(isHovered, springConfig);

  // 3D Perspective transforms
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const translateY = useTransform(smoothHover, [0, 1], [0, -6]);
  const scale = useTransform(smoothHover, [0, 1], [1, 1.01]);

  // Specular sheen coordinates (0% to 100%)
  const glarePercentX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const glarePercentY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const glareOpacity = useTransform(smoothHover, [0, 1], [0, 0.42]);

  // Dynamic moving radial reflections
  const glareBackground = useMotionTemplate`radial-gradient(circle 320px at ${glarePercentX}% ${glarePercentY}%, rgba(255, 255, 255, 0.30) 0%, rgba(255, 99, 78, 0.16) 35%, transparent 75%)`;
  const ambientBackground = useMotionTemplate`radial-gradient(circle 460px at ${glarePercentX}% ${glarePercentY}%, ${glowColor} 0%, rgba(20, 27, 45, 0.08) 55%, transparent 80%)`;
  const ambientOpacity = useTransform(smoothHover, [0, 1], [0.35, 0.90]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(relativeX);
    mouseY.set(relativeY);
  };

  const handleMouseEnter = () => {
    isHovered.set(1);
  };

  const handleMouseLeave = () => {
    isHovered.set(0);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          y: translateY,
          scale,
          transformStyle: "preserve-3d"
        }}
        className={`relative ${className}`}
      >
        {/* Soft Ambient Coral Lighting Behind Card in 3D Space */}
        {glow && (
          <motion.div
            className="absolute -inset-3 rounded-3xl blur-2xl pointer-events-none -z-10"
            style={{
              opacity: ambientOpacity,
              background: ambientBackground
            }}
          />
        )}

        {/* Dynamic Specular Glass Sheen across surface */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none z-30"
          style={{
            opacity: glareOpacity,
            background: glareBackground
          }}
        />

        {children}
      </motion.div>
    </div>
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
      label: "Certifications",
      value: 10,
      suffix: "+",
      decimals: 0,
      sub: "NPTEL Discipline Star & Cloud",
      icon: <Award className="w-5 h-5 text-[#FF9A80]" />
    }
  ];

  return (
    <section 
      id="about" 
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#141B2D] text-[#F4F1EA] overflow-hidden select-none"
    >
      {/* 1. Cinematic Volumetric Ambient Coral Illumination */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 -left-32 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(255, 99, 78, 0.24) 0%, rgba(20, 27, 45, 0.08) 60%, transparent 75%)' }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/4 -right-32 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(255, 154, 128, 0.20) 0%, rgba(16, 21, 37, 0.15) 50%, transparent 75%)' }}
      />

      {/* 2. Geometric Light Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      {/* 3. Constellation Atmospheric Particles Background */}
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Counter Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-gradient-to-r from-[#FF634E] to-[#FF9A80]"></span>
          <span className="text-xs font-mono tracking-widest text-[#FF634E] uppercase font-bold">
            01 / PERSONAL PROFILE
          </span>
        </motion.div>

        {/* HERO HEADING & RECRUITER-FRIENDLY INTRODUCTION */}
        <div className="mb-12 sm:mb-14 max-w-4xl">
          
          {/* Main Editorial Heading with Subtle Pearl & Coral Gradient */}
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-[1.08]"
          >
            ENGINEERING <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#FF634E] via-[#FF8268] to-[#FF9A80] bg-clip-text text-transparent">
              INTELLIGENCE.
            </span> <br />
            BUILDING IMPACT.
            <span className="inline-block w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 rounded-full bg-[#FF634E] shadow-[0_0_12px_#FF634E] ml-2.5 align-middle animate-pulse" />
          </motion.h2>

          {/* Professional Introduction with Coral Accents */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-[#A8B0BF] font-normal leading-relaxed sm:leading-loose max-w-3xl"
          >
            I'm <span className="text-[#F4F1EA] font-bold">Maha Manisha M</span>, a Computer Science and Engineering student passionate about <span className="text-[#FF634E] font-semibold">Full Stack Development</span> and <span className="text-[#FF9A80] font-semibold">Artificial Intelligence</span>. I enjoy designing <span className="text-[#F4F1EA] font-medium">scalable software applications</span>, developing <span className="text-[#F4F1EA] font-medium">intelligent systems</span> and solving real-world engineering problems through technology.
          </motion.p>
        </div>

        {/* BALANCED 2-COLUMN SPLIT: 3D PROFILE PANEL vs PHILOSOPHY FEATURES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-16 sm:mb-20">
          
          {/* LEFT COLUMN: 3D SMOKED-GLASS PROFILE PANEL (col-span-5) */}
          <motion.div 
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col h-full"
          >
            <Card3D 
              maxTilt={5} 
              glow={true} 
              glowColor="rgba(255, 99, 78, 0.22)" 
              className="h-full"
            >
              <div className="relative group p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-[#1C2639]/92 via-[#101525]/96 to-[#161F33]/90 backdrop-blur-2xl border border-[rgba(255,99,78,0.25)] hover:border-[#FF634E]/65 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),inset_0_-1px_2px_rgba(0,0,0,0.45),0_20px_45px_-10px_rgba(0,0,0,0.7),0_0_20px_rgba(255,99,78,0.06)] flex flex-col justify-between h-full overflow-hidden gloss-coral-reflection">
                
                {/* Fine Chamfered Specular Highlight Line on Top Edge */}
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.4)] to-transparent pointer-events-none" />
                
                {/* Subtle Reflected Chamfer Line on Bottom Edge */}
                <div className="absolute bottom-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,99,78,0.22)] to-transparent pointer-events-none" />

                {/* Illuminated Coral Corner Brackets in 3D Space */}
                <div 
                  style={{ transform: "translateZ(16px)" }}
                  className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#FF634E] shadow-[0_0_8px_#FF634E] pointer-events-none" 
                />
                <div 
                  style={{ transform: "translateZ(16px)" }}
                  className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#FF634E] shadow-[0_0_8px_#FF634E] pointer-events-none" 
                />
                <div 
                  style={{ transform: "translateZ(16px)" }}
                  className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#FF634E] shadow-[0_0_8px_#FF634E] pointer-events-none" 
                />
                <div 
                  style={{ transform: "translateZ(16px)" }}
                  className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#FF634E] shadow-[0_0_8px_#FF634E] pointer-events-none" 
                />

                {/* Top Panel Banner */}
                <div 
                  style={{ transform: "translateZ(18px)" }}
                  className="pb-6 border-b border-[rgba(255,255,255,0.10)] mb-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#101525] to-[#1C2639] border border-[rgba(255,99,78,0.35)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_0_15px_rgba(255,99,78,0.18)] text-[#FF634E]">
                        <Terminal className="w-4 h-4 text-[#FF634E]" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] block font-semibold">
                          THE ENGINEERING IDENTITY
                        </span>
                        <span className="text-sm font-serif font-black text-[#F4F1EA] uppercase tracking-wide block">
                          MAHA MANISHA M
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-gradient-to-r from-[#FF634E]/22 to-[#FF9A80]/16 border border-[#FF634E]/45 text-[#FF8268] font-bold shadow-[0_0_14px_rgba(255,99,78,0.25)]">
                      CSE '27
                    </span>
                  </div>
                </div>

                {/* Information Rows */}
                <div 
                  style={{ transform: "translateZ(12px)" }}
                  className="space-y-4 sm:space-y-5 flex-grow"
                >
                  
                  {/* EDUCATION */}
                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#101525]/60 border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,99,78,0.35)] transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
                    <div className="p-2.5 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF634E] shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.10)]">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block">
                        EDUCATION
                      </span>
                      <h5 className="text-sm sm:text-base font-serif font-bold text-[#F4F1EA] uppercase mt-0.5">
                        B.E. Computer Science &amp; Engineering
                      </h5>
                    </div>
                  </div>

                  {/* INSTITUTION */}
                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#101525]/60 border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,99,78,0.35)] transition-colors shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]">
                    <div className="p-2.5 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF9A80] shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.10)]">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block">
                        INSTITUTION
                      </span>
                      <h5 className="text-sm font-sans text-[#F4F1EA] font-medium mt-0.5">
                        National Engineering College, Kovilpatti
                      </h5>
                    </div>
                  </div>

                  {/* VISUALLY PROMINENT CUMULATIVE CGPA IN 3D SPACE */}
                  <div 
                    style={{ transform: "translateZ(22px)" }}
                    className="relative p-4 rounded-xl bg-gradient-to-r from-[#101525]/95 via-[#1C2639]/90 to-[#101525]/95 border border-[rgba(255,99,78,0.40)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.20),0_12px_28px_rgba(0,0,0,0.5),0_0_22px_rgba(255,99,78,0.15)] overflow-hidden group/cgpa"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF634E]/14 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-[#141B2D] border border-[#FF634E]/40 text-[#FF634E] shadow-[0_0_14px_rgba(255,99,78,0.35)]">
                          <Award className="w-5 h-5 text-[#FF634E]" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono tracking-widest uppercase text-[#FF9A80] font-bold block">
                            CUMULATIVE CGPA
                          </span>
                          <div className="flex items-baseline gap-2 mt-0.5">
                            <span className="text-3xl sm:text-4xl font-serif font-black bg-gradient-to-r from-[#F4F1EA] via-[#FFF3EE] to-[#FF9A80] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(255,99,78,0.28)]">
                              8.36
                            </span>
                            <span className="text-xs font-mono text-[#FF634E] font-bold">
                              / 10.0 CGPA
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#FF634E]/18 border border-[#FF634E]/40 text-[#FF8268] font-bold shadow-[0_0_10px_rgba(255,99,78,0.2)]">
                        <Sparkles className="w-3 h-3 text-[#FF634E]" />
                        Verified
                      </span>
                    </div>
                  </div>

                </div>

                {/* PROFESSIONAL IDENTITY PILLS */}
                <div 
                  style={{ transform: "translateZ(14px)" }}
                  className="pt-6 border-t border-[rgba(255,255,255,0.10)] mt-6"
                >
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block mb-3">
                    PROFESSIONAL IDENTITY
                  </span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/50 hover:bg-[#141B2D] transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                      <span className="w-2 h-2 rounded-full bg-[#FF634E] shadow-[0_0_8px_#FF634E]" />
                      <span className="text-xs font-serif font-bold text-[#F4F1EA] tracking-wider uppercase">
                        Full Stack Developer
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF9A80]/50 hover:bg-[#141B2D] transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                      <span className="w-2 h-2 rounded-full bg-[#FF9A80] shadow-[0_0_8px_#FF9A80]" />
                      <span className="text-xs font-serif font-bold text-[#F4F1EA] tracking-wider uppercase">
                        AI / ML Engineer
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.25)] hover:bg-[#141B2D] transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                      <span className="w-2 h-2 rounded-full bg-[#A8B0BF]" />
                      <span className="text-xs font-serif font-bold text-[#F4F1EA] tracking-wider uppercase">
                        Software Engineer
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </Card3D>
          </motion.div>

          {/* RIGHT COLUMN: ENGINEERING PHILOSOPHY (col-span-7: 3 Feature Blocks) */}
          <motion.div 
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-between space-y-4 sm:space-y-5 h-full"
          >
            {philosophyFeatures.map((feat, idx) => (
              <motion.div
                key={feat.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="h-full"
              >
                <Card3D 
                  maxTilt={4} 
                  glow={true} 
                  glowColor="rgba(255, 99, 78, 0.16)" 
                  className="h-full"
                >
                  <div className="group relative p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#1C2639]/88 via-[#101525]/92 to-[#161F33]/85 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/75 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.20),inset_0_-1px_2px_rgba(0,0,0,0.40),0_15px_35px_-8px_rgba(0,0,0,0.65)] overflow-hidden gloss-coral-reflection h-full flex flex-col justify-center">
                    
                    {/* Fine Top Edge Highlight */}
                    <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.30)] to-transparent pointer-events-none" />

                    {/* Left Coral Accent Strip on Hover with Glow */}
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-[#FF634E] to-[#FF9A80] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-2xl shadow-[0_0_16px_#FF634E]" />

                    <div className="flex items-start gap-5">
                      
                      {/* Large Elegant Coral Gradient Number */}
                      <div 
                        style={{ transform: "translateZ(18px)" }}
                        className="shrink-0 pt-0.5"
                      >
                        <span className="font-serif text-2xl sm:text-3xl font-black bg-gradient-to-br from-[#FF634E] to-[#FF9A80] bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(255,99,78,0.35)]">
                          {feat.num}
                        </span>
                      </div>

                      {/* Content & Icon */}
                      <div 
                        style={{ transform: "translateZ(14px)" }}
                        className="flex-grow min-w-0"
                      >
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <h4 className="text-base sm:text-lg font-serif font-bold uppercase tracking-tight text-[#F4F1EA] group-hover:text-[#FF8268] transition-colors">
                            {feat.title}
                          </h4>
                          <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.14)] group-hover:border-[#FF634E]/50 group-hover:scale-105 group-hover:shadow-[0_0_12px_rgba(255,99,78,0.25)] transition-all shrink-0 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                            {feat.icon}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-[#A8B0BF] leading-relaxed font-normal">
                          {feat.description}
                        </p>
                      </div>

                    </div>
                  </div>
                </Card3D>
              </motion.div>
            ))}

            {/* Quick Architectural Statement Note */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#1C2639]/80 via-[#101525]/90 to-[#161F33]/80 backdrop-blur-xl border border-[rgba(255,99,78,0.28)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.16),0_12px_28px_rgba(0,0,0,0.40)] flex items-center gap-3.5 gloss-coral-reflection">
              <div className="p-2 rounded-lg bg-[#101525] border border-[#FF634E]/40 text-[#FF634E] shrink-0 shadow-[0_0_12px_rgba(255,99,78,0.3)]">
                <Zap className="w-4 h-4 text-[#FF634E]" />
              </div>
              <p className="text-xs sm:text-sm font-mono text-[#A8B0BF] leading-relaxed">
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
          className="relative pt-8 border-t border-[rgba(255,255,255,0.12)]"
        >
          {/* Ambient Coral Floor Bloom Behind Statistics */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-gradient-to-r from-transparent via-[#FF634E]/10 to-transparent blur-3xl pointer-events-none -z-10" />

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
                className="h-full"
              >
                <Card3D 
                  maxTilt={4} 
                  glow={true} 
                  glowColor="rgba(255, 99, 78, 0.14)" 
                  className="h-full"
                >
                  <div className="relative rounded-2xl p-6 bg-gradient-to-br from-[#1C2639]/88 via-[#101525]/92 to-[#161F33]/85 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/65 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),inset_0_-1px_2px_rgba(0,0,0,0.38),0_15px_35px_-8px_rgba(0,0,0,0.65)] overflow-hidden group gloss-coral-reflection h-full flex flex-col justify-between">
                    
                    {/* Top Subtle Coral Accent Line with Glow */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF634E] to-[#FF9A80] opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_12px_#FF634E]" />

                    {/* Fine Top Chamfer Highlight */}
                    <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.28)] to-transparent pointer-events-none" />

                    <div 
                      style={{ transform: "translateZ(12px)" }}
                      className="flex items-center justify-between mb-3"
                    >
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold">
                        {stat.label}
                      </span>
                      <div className="p-2 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] group-hover:scale-105 group-hover:border-[#FF634E]/40 group-hover:shadow-[0_0_10px_rgba(255,99,78,0.2)] transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.10)]">
                        {stat.icon}
                      </div>
                    </div>

                    <div 
                      style={{ transform: "translateZ(18px)" }}
                      className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight my-1 flex items-baseline"
                    >
                      <span className="bg-gradient-to-r from-[#F4F1EA] via-[#FFF3EE] to-[#FF9A80] bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(255,99,78,0.25)]">
                        <AnimatedStat 
                          end={stat.value} 
                          decimals={stat.decimals} 
                          suffix="" 
                        />
                      </span>
                      {stat.suffix && (
                        <span className="text-[#FF634E] ml-0.5 text-2xl sm:text-3xl lg:text-4xl font-serif font-black drop-shadow-[0_0_10px_rgba(255,99,78,0.55)]">
                          {stat.suffix}
                        </span>
                      )}
                    </div>

                    <p 
                      style={{ transform: "translateZ(10px)" }}
                      className="text-xs text-[#A8B0BF] font-normal mt-1.5 line-clamp-1"
                    >
                      {stat.sub}
                    </p>
                  </div>
                </Card3D>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
