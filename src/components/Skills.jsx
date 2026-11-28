import React, { useRef } from 'react';
import { 
  motion, 
  useMotionValue, 
  useSpring, 
  useTransform, 
  useMotionTemplate 
} from 'framer-motion';
import {
  Sparkles,
  Layout,
  Database,
  Wrench,
  Layers,
  Brain,
  CheckCircle2,
  Code2
} from 'lucide-react';
import ParticleBackground from './ParticleBackground';

// High-Performance 60FPS Hardware-Accelerated 3D Perspective Tilt Card
const Card3D = ({ 
  children, 
  className = "", 
  maxTilt = 5, 
  glow = true, 
  glowColor = "rgba(255, 90, 69, 0.22)" 
}) => {
  const cardRef = useRef(null);
  
  // Normalized cursor coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const isHovered = useMotionValue(0);

  // Weighted luxury spring physics
  const springConfig = { stiffness: 220, damping: 24, mass: 0.7 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(isHovered, springConfig);

  // 3D Perspective transforms
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const translateY = useTransform(smoothHover, [0, 1], [0, -8]);
  const scale = useTransform(smoothHover, [0, 1], [1, 1.012]);

  // Specular sheen coordinates (0% to 100%)
  const glarePercentX = useTransform(smoothX, [-0.5, 0.5], [10, 90]);
  const glarePercentY = useTransform(smoothY, [-0.5, 0.5], [10, 90]);
  const glareOpacity = useTransform(smoothHover, [0, 1], [0, 0.45]);

  // Dynamic moving radial reflections
  const glareBackground = useMotionTemplate`radial-gradient(circle 350px at ${glarePercentX}% ${glarePercentY}%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 90, 69, 0.18) 35%, transparent 75%)`;
  const ambientBackground = useMotionTemplate`radial-gradient(circle 500px at ${glarePercentX}% ${glarePercentY}%, ${glowColor} 0%, rgba(20, 27, 45, 0.08) 55%, transparent 80%)`;
  const ambientOpacity = useTransform(smoothHover, [0, 1], [0.35, 0.95]);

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
            className="absolute -inset-3.5 rounded-3xl blur-2xl pointer-events-none -z-10"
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

const Skills = () => {
  // Two Primary Core Specializations with distinct visual identities
  const specializations = [
    {
      id: "01",
      badge: "CORE SPECIALIZATION",
      subBadge: "SYSTEMS & ARCHITECTURE",
      title: "FULL STACK ENGINEERING",
      icon: <Layers className="w-6 h-6 text-[#FF5A45]" />,
      glowColor: "rgba(255, 90, 69, 0.25)",
      description: "Engineering end-to-end web applications with modular client architectures, high-performance REST APIs, stateless JWT authorization, and resilient relational and NoSQL databases.",
      skills: [
        "React.js",
        "Node.js",
        "Express.js",
        "Spring Boot",
        "REST APIs",
        "Tailwind CSS",
        "JWT",
        "Socket.io"
      ],
      highlights: [
        "Component state & reactive UI architecture with React.js",
        "Microservices & secure stateless token authorization",
        "Relational normalization & document-based data modeling"
      ]
    },
    {
      id: "02",
      badge: "CORE SPECIALIZATION",
      subBadge: "INTELLIGENCE & VISION",
      title: "AI & MACHINE LEARNING",
      icon: <Brain className="w-6 h-6 text-[#FF9A80]" />,
      glowColor: "rgba(255, 154, 128, 0.25)",
      description: "Developing intelligent computer vision pipelines, deep neural architectures, real-time facial landmark localization, and optimized edge inference workflows for practical engineering applications.",
      skills: [
        "Python",
        "OpenCV",
        "MediaPipe",
        "YOLOv8",
        "Machine Learning",
        "Deep Learning",
        "NumPy",
        "Scikit-learn"
      ],
      highlights: [
        "Facial landmark & eye aspect ratio (EAR) fatigue telemetry",
        "Real-time object detection pipelines with YOLOv8 & OpenCV",
        "Production model deployment and edge inference integration"
      ]
    }
  ];

  // 5 Detailed Technical Domain Breakdowns with standardized technologies
  const domains = [
    {
      id: "01",
      title: "FULL STACK ARCHITECTURE",
      icon: <Layout className="w-5 h-5 text-[#FF5A45]" />,
      description: "Responsive front-end interfaces, server-side microservices, stateless security, and real-time event-driven data flow.",
      skills: ["React.js", "Node.js", "Express.js", "Spring Boot", "REST APIs", "Tailwind CSS", "JWT", "Socket.io"],
      spanClass: "lg:col-span-2 md:col-span-1"
    },
    {
      id: "02",
      title: "AI & COMPUTER VISION",
      icon: <Brain className="w-5 h-5 text-[#FF9A80]" />,
      description: "Edge vision pipelines, deep convolutional networks, biometric landmark tracking, and telemetry analysis.",
      skills: ["Python", "OpenCV", "MediaPipe", "YOLOv8", "Machine Learning", "Deep Learning", "NumPy", "Scikit-learn"],
      spanClass: "lg:col-span-2 md:col-span-1"
    },
    {
      id: "03",
      title: "PROGRAMMING LANGUAGES",
      icon: <Code2 className="w-5 h-5 text-[#FF5A45]" />,
      description: "Proficiency in object-oriented, functional, and scripting paradigms with strong algorithmic foundations.",
      skills: ["Java", "Python", "JavaScript (ES6+)", "C/C++", "SQL", "Dart", "HTML5", "CSS3"],
      spanClass: "lg:col-span-2 md:col-span-1"
    },
    {
      id: "04",
      title: "DATABASES & STORAGE",
      icon: <Database className="w-5 h-5 text-[#FF9A80]" />,
      description: "Relational schema normalization, ACID guarantees, indexed document collections, and cloud synchronization.",
      skills: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "Firebase Firestore"],
      spanClass: "lg:col-span-2 lg:col-start-2 md:col-span-1"
    },
    {
      id: "05",
      title: "DEV TOOLS & DEPLOYMENT",
      icon: <Wrench className="w-5 h-5 text-[#FF5A45]" />,
      description: "Version control hygiene, containerized environments, API automated testing suites, and continuous delivery.",
      skills: ["Git", "GitHub", "Docker", "Postman", "Linux", "Vite", "VS Code", "Jenkins"],
      spanClass: "lg:col-span-2 md:col-span-2 md:w-1/2 md:mx-auto lg:w-full"
    }
  ];

  return (
    <section
      id="skills"
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#101525] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
      {/* 1. Cinematic Volumetric Radial Glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-36 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(255, 90, 69, 0.24) 0%, transparent 75%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-36 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(255, 154, 128, 0.20) 0%, transparent 75%)' }}
      />

      {/* 2. Geometric Light Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      {/* 3. Constellation Atmospheric Dust Particles */}
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">

        {/* Section Counter Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-gradient-to-r from-[#FF5A45] to-[#FF9A80]"></span>
          <span className="text-xs font-mono tracking-widest text-[#FF5A45] uppercase font-bold">
            02 / CORE CAPABILITIES &amp; SPECIALIZATIONS
          </span>
        </motion.div>

        {/* Section Heading & Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-4xl sm:text-6xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-[1.08]">
              TECHNICAL <span className="bg-gradient-to-r from-[#FF5A45] via-[#FF8268] to-[#FF9A80] bg-clip-text text-transparent">SKILLS</span>
            </h3>
            <p className="mt-3 text-[#A8B0BF] text-sm sm:text-base max-w-xl font-normal leading-relaxed">
              Engineering expertise organized across Full Stack Architecture, Edge AI, Core Languages, Databases, and DevOps Tooling.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#F4F1EA] bg-gradient-to-r from-[#1C2639]/80 to-[#101525]/90 backdrop-blur-2xl border border-[rgba(255,90,69,0.3)] px-4 py-2 self-start md:self-auto rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.20),0_0_18px_rgba(255,90,69,0.14)]">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5A45]" />
            <span className="font-semibold tracking-wider">2 SPECIALIZATIONS &bull; 5 DOMAINS</span>
          </div>
        </motion.div>

        {/* 1. TWO PROMINENT 3D SPECIALIZATION CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-16 sm:mb-20">
          {specializations.map((spec, sIdx) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sIdx * 0.15, duration: 0.7 }}
              className="h-full"
            >
              <Card3D 
                maxTilt={5} 
                glow={true} 
                glowColor={spec.glowColor} 
                className="h-full"
              >
                <div className="relative group p-7 sm:p-9 rounded-2xl translucent-3d-glass overflow-hidden flex flex-col justify-between h-full gloss-coral-reflection">
                  
                  {/* Fine Chamfered Specular Highlight Line on Top Edge */}
                  <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none" />

                  {/* Illuminated Optic Fiber Corner Brackets */}
                  <div 
                    style={{ transform: "translateZ(18px)" }}
                    className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#FF5A45] shadow-[0_0_8px_#FF5A45] pointer-events-none" 
                  />
                  <div 
                    style={{ transform: "translateZ(18px)" }}
                    className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#FF5A45] shadow-[0_0_8px_#FF5A45] pointer-events-none" 
                  />
                  <div 
                    style={{ transform: "translateZ(18px)" }}
                    className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#FF5A45] shadow-[0_0_8px_#FF5A45] pointer-events-none" 
                  />
                  <div 
                    style={{ transform: "translateZ(18px)" }}
                    className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#FF5A45] shadow-[0_0_8px_#FF5A45] pointer-events-none" 
                  />

                  {/* Top Subtle Coral Accent Line */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF5A45] to-[#FF9A80] opacity-60 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_12px_#FF5A45]" />

                  <div>
                    {/* Header: Dimensional Floating Icon + Badge + Index */}
                    <div 
                      style={{ transform: "translateZ(20px)" }}
                      className="flex items-center justify-between mb-6"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#101525]/90 to-[#1C2639]/90 border border-white/[0.15] shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_8px_20px_rgba(0,0,0,0.45),0_0_18px_rgba(255,90,69,0.22)] group-hover:scale-105 group-hover:border-[#FF5A45]/60 transition-transform">
                          {spec.icon}
                        </div>
                        <div>
                          <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                            {spec.badge}
                          </span>
                          <span className="text-xs font-mono text-[#FF8268] font-bold tracking-wide">
                            {spec.subBadge}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-xs px-3 py-1 bg-[#101525]/90 border border-[#FF5A45]/35 text-[#FF5A45] font-bold rounded-full shadow-[0_0_10px_rgba(255,90,69,0.18)]">
                        SPEC // {spec.id}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h4 
                      style={{ transform: "translateZ(16px)" }}
                      className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] mb-3 group-hover:text-[#FF8268] transition-colors"
                    >
                      {spec.title}
                    </h4>
                    <p 
                      style={{ transform: "translateZ(12px)" }}
                      className="text-xs sm:text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal"
                    >
                      {spec.description}
                    </p>

                    {/* Architecture Highlights */}
                    <div 
                      style={{ transform: "translateZ(14px)" }}
                      className="space-y-2.5 mb-6 pb-6 border-b border-white/[0.10]"
                    >
                      {spec.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2.5 text-xs text-[#F4F1EA] font-mono p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                          <CheckCircle2 className="w-4 h-4 text-[#FF5A45] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified Technology Badges */}
                  <div style={{ transform: "translateZ(16px)" }}>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block mb-3">
                      PRIMARY TECHNOLOGY STACK
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {spec.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-white/[0.04] backdrop-blur-md border border-white/[0.10] text-[#F4F1EA] hover:border-[#FF5A45]/60 hover:bg-[#FF5A45]/15 hover:text-white transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

        {/* 2. TECHNICAL SKILLS DOMAIN BREAKDOWN HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-center justify-between pb-4 border-b border-white/[0.10]"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#101525] border border-[#FF5A45]/35 text-[#FF5A45] shadow-[0_0_10px_rgba(255,90,69,0.2)]">
              <Code2 className="w-4 h-4 text-[#FF5A45]" />
            </div>
            <h4 className="text-lg sm:text-xl font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
              TECHNICAL DOMAIN BREAKDOWN
            </h4>
          </div>
          <span className="text-xs font-mono text-[#A8B0BF]">
            5 ENGINEERING DOMAINS
          </span>
        </motion.div>

        {/* 3. BALANCED 3-COLUMN & CENTERED SECOND ROW BENTO GRID */}
        {/* Row 1: 3 cards. Row 2: 2 cards centered with exact identical width */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 sm:gap-8 items-stretch">
          {domains.map((domain, idx) => (
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              className={`h-full ${domain.spanClass}`}
            >
              <Card3D 
                maxTilt={4} 
                glow={true} 
                glowColor="rgba(255, 90, 69, 0.16)" 
                className="h-full"
              >
                <div className="relative group p-7 sm:p-8 rounded-2xl translucent-3d-glass overflow-hidden flex flex-col justify-between h-full gloss-coral-reflection">
                  
                  {/* Oversized Stylized Domain Watermark Number */}
                  <div 
                    style={{ transform: "translateZ(8px)" }}
                    className="absolute top-2 right-4 text-8xl font-serif font-black text-white/[0.035] group-hover:text-[#FF5A45]/[0.10] transition-colors pointer-events-none select-none tracking-tighter"
                  >
                    {domain.id}
                  </div>

                  {/* Fine Top Chamfer Highlight */}
                  <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/45 to-transparent pointer-events-none" />

                  {/* Left Subtle Coral Accent Strip on Hover */}
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-[#FF5A45] to-[#FF9A80] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-2xl shadow-[0_0_12px_#FF5A45]" />

                  <div>
                    {/* Header: Icon + Domain Index */}
                    <div 
                      style={{ transform: "translateZ(18px)" }}
                      className="flex items-center justify-between mb-5"
                    >
                      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#101525]/90 to-[#161F33]/90 border border-white/[0.14] shadow-[inset_0_1px_1px_rgba(255,255,255,0.20),0_6px_14px_rgba(0,0,0,0.35)] group-hover:border-[#FF5A45]/45 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(255,90,69,0.25)] transition-all">
                        {domain.icon}
                      </div>
                      <span className="font-mono text-xs tracking-widest text-[#A8B0BF] group-hover:text-[#F4F1EA] transition-colors font-bold">
                        DOMAIN // {domain.id}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h4 
                      style={{ transform: "translateZ(14px)" }}
                      className="text-base sm:text-lg font-serif font-bold uppercase tracking-tight text-[#F4F1EA] mb-2.5 group-hover:text-[#FF8268] transition-colors"
                    >
                      {domain.title}
                    </h4>
                    <p 
                      style={{ transform: "translateZ(10px)" }}
                      className="text-xs sm:text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal"
                    >
                      {domain.description}
                    </p>
                  </div>

                  {/* Skills Tags */}
                  <div 
                    style={{ transform: "translateZ(14px)" }}
                    className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.10]"
                  >
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono tracking-wider px-2.5 py-1.5 rounded-lg bg-white/[0.035] backdrop-blur-md border border-white/[0.08] text-[#F4F1EA] group-hover:border-[#FF5A45]/35 hover:!border-[#FF5A45] hover:!bg-[#FF5A45]/15 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
