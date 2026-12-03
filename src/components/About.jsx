import { useState, useEffect, useRef } from 'react';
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

const Card3D = ({ 
  children, 
  className = "", 
  maxTilt = 5, 
  glow = true, 
  glowColor = "rgba(112, 36, 63, 0.24)" 
}) => {
  const cardRef = useRef(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const isHovered = useMotionValue(0);

  const springConfig = { stiffness: 240, damping: 26, mass: 0.65 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(isHovered, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const translateY = useTransform(smoothHover, [0, 1], [0, -6]);
  const scale = useTransform(smoothHover, [0, 1], [1, 1.01]);

  const glarePercentX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const glarePercentY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const glareOpacity = useTransform(smoothHover, [0, 1], [0, 0.35]);

  const glareBackground = useMotionTemplate`radial-gradient(circle 320px at ${glarePercentX}% ${glarePercentY}%, rgba(232, 220, 224, 0.16) 0%, rgba(143, 53, 85, 0.16) 35%, transparent 75%)`;
  const ambientBackground = useMotionTemplate`radial-gradient(circle 460px at ${glarePercentX}% ${glarePercentY}%, ${glowColor} 0%, rgba(17, 13, 16, 0.10) 55%, transparent 80%)`;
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
        {glow && (
          <motion.div
            className="absolute -inset-3 rounded-3xl blur-2xl pointer-events-none -z-10"
            style={{
              opacity: ambientOpacity,
              background: ambientBackground
            }}
          />
        )}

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
  const philosophyFeatures = [
    {
      num: "01",
      title: "SCALABLE SOFTWARE ENGINEERING",
      description: "Building full-stack applications, robust backend systems, REST APIs and distributed software architectures.",
      icon: <Layers className="w-5 h-5 text-[#B76E79]" />
    },
    {
      num: "02",
      title: "INTELLIGENT TECHNOLOGY",
      description: "Exploring Machine Learning, Deep Learning, Computer Vision and AI-powered applications to solve practical problems.",
      icon: <Brain className="w-5 h-5 text-[#E8DCE0]" />
    },
    {
      num: "03",
      title: "ENGINEERING EXCELLENCE",
      description: "Focusing on clean code, system architecture, problem solving, maintainability and performance.",
      icon: <ShieldCheck className="w-5 h-5 text-[#B76E79]" />
    }
  ];

  const statistics = [
    {
      label: "Academic CGPA",
      value: 8.36,
      suffix: "",
      decimals: 2,
      sub: "B.E. Computer Science • NEC",
      icon: <GraduationCap className="w-5 h-5 text-[#B76E79]" />
    },
    {
      label: "Verified Projects",
      value: 6,
      suffix: "+",
      decimals: 0,
      sub: "Full-Stack & Edge AI Platforms",
      icon: <FolderGit2 className="w-5 h-5 text-[#E8DCE0]" />
    },
    {
      label: "Professional Roles",
      value: 3,
      suffix: "+",
      decimals: 0,
      sub: "Freelance Fiverr & IE Club Lead",
      icon: <Briefcase className="w-5 h-5 text-[#B76E79]" />
    },
    {
      label: "Certifications",
      value: 10,
      suffix: "+",
      decimals: 0,
      sub: "NPTEL Discipline Star & Cloud",
      icon: <Award className="w-5 h-5 text-[#E8DCE0]" />
    }
  ];

  return (
    <section 
      id="about" 
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#110D10] text-[#F5F1F2] overflow-hidden select-none"
    >
      {/* Volumetric Ambient Deep Burgundy & Dusty Rose Illumination */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 -left-32 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(112, 36, 63, 0.30) 0%, rgba(17, 13, 16, 0.08) 60%, transparent 75%)' }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/4 -right-32 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(183, 110, 121, 0.18) 0%, rgba(8, 8, 8, 0.15) 50%, transparent 75%)' }}
      />

      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Counter Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-gradient-to-r from-[#70243F] to-[#B76E79]"></span>
          <span className="text-xs font-mono tracking-widest text-[#B76E79] uppercase font-bold">
            01 / PERSONAL PROFILE
          </span>
        </motion.div>

        {/* Hero Heading & Introduction */}
        <div className="mb-12 sm:mb-14 max-w-4xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[1.08]"
          >
            ENGINEERING <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">
              INTELLIGENCE.
            </span> <br />
            BUILDING IMPACT.
            <span className="inline-block w-2.5 sm:w-3.5 h-2.5 sm:h-3.5 rounded-full bg-[#8F3555] shadow-[0_0_12px_#8F3555] ml-2.5 align-middle animate-pulse" />
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-[#A99DA2] font-normal leading-relaxed sm:leading-loose max-w-3xl"
          >
            I'm <span className="text-[#F5F1F2] font-bold">Maha Manisha M</span>, a Computer Science and Engineering student passionate about <span className="text-[#B76E79] font-semibold">Full Stack Development</span> and <span className="text-[#E8DCE0] font-semibold">Artificial Intelligence</span>. I enjoy designing <span className="text-[#F5F1F2] font-medium">scalable software applications</span>, developing <span className="text-[#F5F1F2] font-medium">intelligent systems</span> and solving real-world engineering problems through technology.
          </motion.p>
        </div>

        {/* 2-Column Split: 3D Profile Panel vs Philosophy Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-16 sm:mb-20">
          
          {/* Left Column: Smoked-Glass Profile Panel */}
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
              glowColor="rgba(112, 36, 63, 0.28)" 
              className="h-full"
            >
              <div className="relative group p-7 sm:p-9 rounded-2xl bg-gradient-to-br from-[#21151B]/92 via-[#171217]/96 to-[#110D10]/94 backdrop-blur-2xl border border-[#392630] hover:border-[#8F3555] transition-all duration-500 shadow-[inset_0_1px_1px_rgba(232,220,224,0.16),inset_0_-1px_2px_rgba(0,0,0,0.55),0_20px_45px_-10px_rgba(0,0,0,0.85),0_0_24px_rgba(56,19,34,0.18)] flex flex-col justify-between h-full overflow-hidden gloss-coral-reflection">
                
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/28 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[#8F3555]/35 to-transparent pointer-events-none" />

                {/* Corner Brackets */}
                <div style={{ transform: "translateZ(16px)" }} className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#8F3555] shadow-[0_0_8px_rgba(143,53,85,0.65)] pointer-events-none" />
                <div style={{ transform: "translateZ(16px)" }} className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#8F3555] shadow-[0_0_8px_rgba(143,53,85,0.65)] pointer-events-none" />
                <div style={{ transform: "translateZ(16px)" }} className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#8F3555] shadow-[0_0_8px_rgba(143,53,85,0.65)] pointer-events-none" />
                <div style={{ transform: "translateZ(16px)" }} className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#8F3555] shadow-[0_0_8px_rgba(143,53,85,0.65)] pointer-events-none" />

                {/* Top Banner */}
                <div style={{ transform: "translateZ(18px)" }} className="pb-6 border-b border-[#392630] mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#080808] to-[#21151B] border border-[#392630] shadow-[inset_0_1px_1px_rgba(232,220,224,0.14),0_0_15px_rgba(112,36,63,0.22)] text-[#B76E79]">
                        <Terminal className="w-4 h-4 text-[#B76E79]" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] block font-semibold">
                          THE ENGINEERING IDENTITY
                        </span>
                        <span className="text-sm font-serif font-extrabold text-[#F5F1F2] uppercase tracking-wide block">
                          MAHA MANISHA M
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-gradient-to-r from-[#381322] to-[#70243F] border border-[#8F3555]/60 text-[#E8DCE0] font-bold shadow-[0_0_14px_rgba(112,36,63,0.35)]">
                      CSE '27
                    </span>
                  </div>
                </div>

                {/* Information Rows */}
                <div style={{ transform: "translateZ(12px)" }} className="space-y-4 sm:space-y-5 flex-grow">
                  
                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#080808]/70 border border-[#392630] hover:border-[#8F3555] transition-colors shadow-[inset_0_1px_1px_rgba(232,220,224,0.06)]">
                    <div className="p-2.5 rounded-lg bg-[#171217] border border-[#392630] text-[#B76E79] shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] font-semibold block">
                        EDUCATION
                      </span>
                      <h5 className="text-sm sm:text-base font-serif font-bold text-[#F5F1F2] uppercase mt-0.5">
                        B.E. Computer Science &amp; Engineering
                      </h5>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-3 rounded-xl bg-[#080808]/70 border border-[#392630] hover:border-[#8F3555] transition-colors shadow-[inset_0_1px_1px_rgba(232,220,224,0.06)]">
                    <div className="p-2.5 rounded-lg bg-[#171217] border border-[#392630] text-[#E8DCE0] shrink-0">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] font-semibold block">
                        INSTITUTION
                      </span>
                      <h5 className="text-sm font-sans text-[#F5F1F2] font-medium mt-0.5">
                        National Engineering College, Kovilpatti
                      </h5>
                    </div>
                  </div>

                  {/* Cumulative CGPA */}
                  <div 
                    style={{ transform: "translateZ(22px)" }}
                    className="relative p-4 rounded-xl bg-gradient-to-r from-[#080808]/95 via-[#21151B]/95 to-[#080808]/95 border border-[#70243F]/65 shadow-[inset_0_1px_1px_rgba(232,220,224,0.14),0_12px_28px_rgba(0,0,0,0.65),0_0_22px_rgba(112,36,63,0.20)] overflow-hidden group/cgpa"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#70243F]/20 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-[#171217] border border-[#8F3555]/50 text-[#B76E79] shadow-[0_0_14px_rgba(112,36,63,0.4)]">
                          <Award className="w-5 h-5 text-[#B76E79]" />
                        </div>
                        <div>
                          <span className="text-[10px] font-mono tracking-widest uppercase text-[#B76E79] font-bold block">
                            CUMULATIVE CGPA
                          </span>
                          <div className="flex items-baseline gap-2 mt-0.5">
                            <span className="text-3xl sm:text-4xl font-serif font-extrabold bg-gradient-to-r from-[#F5F1F2] via-[#E8DCE0] to-[#B76E79] bg-clip-text text-transparent">
                              8.36
                            </span>
                            <span className="text-xs font-mono text-[#B76E79] font-bold">
                              / 10.0 CGPA
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#381322]/70 border border-[#70243F]/60 text-[#E8DCE0] font-bold">
                        <Sparkles className="w-3 h-3 text-[#B76E79]" />
                        Verified
                      </span>
                    </div>
                  </div>

                </div>

                {/* Professional Identity Pills */}
                <div style={{ transform: "translateZ(14px)" }} className="pt-6 border-t border-[#392630] mt-6">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] font-semibold block mb-3">
                    PROFESSIONAL IDENTITY
                  </span>
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#080808]/85 border border-[#392630] hover:border-[#8F3555] hover:bg-[#171217] transition-all">
                      <span className="w-2 h-2 rounded-full bg-[#8F3555] shadow-[0_0_8px_#8F3555]" />
                      <span className="text-xs font-serif font-bold text-[#F5F1F2] tracking-wider uppercase">
                        Full Stack Developer
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#080808]/85 border border-[#392630] hover:border-[#B76E79] hover:bg-[#171217] transition-all">
                      <span className="w-2 h-2 rounded-full bg-[#B76E79] shadow-[0_0_8px_#B76E79]" />
                      <span className="text-xs font-serif font-bold text-[#F5F1F2] tracking-wider uppercase">
                        AI / ML Engineer
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-[#080808]/85 border border-[#392630] hover:border-[#E8DCE0]/40 hover:bg-[#171217] transition-all">
                      <span className="w-2 h-2 rounded-full bg-[#E8DCE0]" />
                      <span className="text-xs font-serif font-bold text-[#F5F1F2] tracking-wider uppercase">
                        Software Engineer
                      </span>
                    </div>
                  </div>
                </div>

              </div>
            </Card3D>
          </motion.div>

          {/* Right Column: Engineering Philosophy */}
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
                  glowColor="rgba(112, 36, 63, 0.22)" 
                  className="h-full"
                >
                  <div className="group relative p-6 sm:p-7 rounded-2xl bg-gradient-to-br from-[#21151B]/88 via-[#171217]/94 to-[#110D10]/90 backdrop-blur-xl border border-[#392630] hover:border-[#8F3555] transition-all duration-300 shadow-[inset_0_1px_1px_rgba(232,220,224,0.14),inset_0_-1px_2px_rgba(0,0,0,0.50),0_15px_35px_-8px_rgba(0,0,0,0.75)] overflow-hidden gloss-coral-reflection h-full flex flex-col justify-center">
                    
                    <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/22 to-transparent pointer-events-none" />
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-[#70243F] to-[#B76E79] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-2xl shadow-[0_0_16px_#8F3555]" />

                    <div className="flex items-start gap-5">
                      <div style={{ transform: "translateZ(18px)" }} className="shrink-0 pt-0.5">
                        <span className="font-serif text-2xl sm:text-3xl font-extrabold bg-gradient-to-br from-[#8F3555] to-[#B76E79] bg-clip-text text-transparent">
                          {feat.num}
                        </span>
                      </div>

                      <div style={{ transform: "translateZ(14px)" }} className="flex-grow min-w-0">
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <h4 className="text-base sm:text-lg font-serif font-bold uppercase tracking-tight text-[#F5F1F2] group-hover:text-[#B76E79] transition-colors">
                            {feat.title}
                          </h4>
                          <div className="p-2 rounded-lg bg-[#080808] border border-[#392630] group-hover:border-[#8F3555] group-hover:scale-105 transition-all shrink-0">
                            {feat.icon}
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-[#A99DA2] leading-relaxed font-normal">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            ))}

            {/* Quick Architectural Statement Note */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#21151B]/85 via-[#171217]/92 to-[#110D10]/90 backdrop-blur-xl border border-[#392630] shadow-[inset_0_1px_1px_rgba(232,220,224,0.12),0_12px_28px_rgba(0,0,0,0.55)] flex items-center gap-3.5 gloss-coral-reflection">
              <div className="p-2 rounded-lg bg-[#080808] border border-[#70243F]/60 text-[#B76E79] shrink-0 shadow-[0_0_12px_rgba(112,36,63,0.35)]">
                <Zap className="w-4 h-4 text-[#B76E79]" />
              </div>
              <p className="text-xs sm:text-sm font-mono text-[#A99DA2] leading-relaxed">
                Dedicated to bridging deterministic backend engineering with modern client interactivity and edge deep learning.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Achievement Statistics Strip */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative pt-8 border-t border-[#392630]"
        >
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-28 bg-gradient-to-r from-transparent via-[#70243F]/15 to-transparent blur-3xl pointer-events-none -z-10" />

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#B76E79] font-bold block mb-1">
                AUTHENTICATED METRICS
              </span>
              <h4 className="text-xl sm:text-2xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2]">
                ACHIEVEMENT <span className="text-[#B76E79]">STATISTICS</span>
              </h4>
            </div>
            <span className="text-xs font-mono text-[#A99DA2]">
              VERIFIED PORTFOLIO DATA
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {statistics.map((stat) => (
              <div key={stat.label} className="h-full">
                <Card3D 
                  maxTilt={4} 
                  glow={true} 
                  glowColor="rgba(112, 36, 63, 0.22)" 
                  className="h-full"
                >
                  <div className="relative rounded-2xl p-6 bg-gradient-to-br from-[#21151B]/88 via-[#171217]/94 to-[#110D10]/90 backdrop-blur-xl border border-[#392630] hover:border-[#8F3555] transition-all duration-300 shadow-[inset_0_1px_1px_rgba(232,220,224,0.12),inset_0_-1px_2px_rgba(0,0,0,0.45),0_15px_35px_-8px_rgba(0,0,0,0.75)] overflow-hidden group gloss-coral-reflection h-full flex flex-col justify-between">
                    
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#70243F] to-[#B76E79] opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_12px_#8F3555]" />
                    <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/20 to-transparent pointer-events-none" />

                    <div style={{ transform: "translateZ(12px)" }} className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] font-semibold">
                        {stat.label}
                      </span>
                      <div className="p-2 rounded-lg bg-[#080808] border border-[#392630] group-hover:scale-105 group-hover:border-[#8F3555] transition-all">
                        {stat.icon}
                      </div>
                    </div>

                    <div style={{ transform: "translateZ(18px)" }} className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold tracking-tight my-1 flex items-baseline">
                      <span className="bg-gradient-to-r from-[#F5F1F2] via-[#E8DCE0] to-[#B76E79] bg-clip-text text-transparent">
                        <AnimatedStat 
                          end={stat.value} 
                          decimals={stat.decimals} 
                          suffix="" 
                        />
                      </span>
                      {stat.suffix && (
                        <span className="text-[#B76E79] ml-0.5 text-2xl sm:text-3xl lg:text-4xl font-serif font-extrabold">
                          {stat.suffix}
                        </span>
                      )}
                    </div>

                    <p style={{ transform: "translateZ(10px)" }} className="text-xs text-[#A99DA2] font-normal mt-1.5 line-clamp-1">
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
