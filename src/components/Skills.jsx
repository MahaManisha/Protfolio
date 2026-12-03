import { useRef } from 'react';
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

  const springConfig = { stiffness: 220, damping: 24, mass: 0.7 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(isHovered, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const translateY = useTransform(smoothHover, [0, 1], [0, -8]);
  const scale = useTransform(smoothHover, [0, 1], [1, 1.012]);

  const glarePercentX = useTransform(smoothX, [-0.5, 0.5], [10, 90]);
  const glarePercentY = useTransform(smoothY, [-0.5, 0.5], [10, 90]);
  const glareOpacity = useTransform(smoothHover, [0, 1], [0, 0.35]);

  const glareBackground = useMotionTemplate`radial-gradient(circle 350px at ${glarePercentX}% ${glarePercentY}%, rgba(232, 220, 224, 0.16) 0%, rgba(143, 53, 85, 0.18) 35%, transparent 75%)`;
  const ambientBackground = useMotionTemplate`radial-gradient(circle 500px at ${glarePercentX}% ${glarePercentY}%, ${glowColor} 0%, rgba(17, 13, 16, 0.10) 55%, transparent 80%)`;
  const ambientOpacity = useTransform(smoothHover, [0, 1], [0.35, 0.92]);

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
            className="absolute -inset-3.5 rounded-3xl blur-2xl pointer-events-none -z-10"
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

const Skills = () => {
  const specializations = [
    {
      id: "01",
      badge: "CORE SPECIALIZATION",
      subBadge: "SYSTEMS & ARCHITECTURE",
      title: "FULL STACK ENGINEERING",
      icon: <Layers className="w-6 h-6 text-[#B76E79]" />,
      glowColor: "rgba(112, 36, 63, 0.28)",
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
      icon: <Brain className="w-6 h-6 text-[#E8DCE0]" />,
      glowColor: "rgba(143, 53, 85, 0.28)",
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

  const domains = [
    {
      id: "01",
      title: "FULL STACK ARCHITECTURE",
      icon: <Layout className="w-5 h-5 text-[#B76E79]" />,
      description: "Responsive front-end interfaces, server-side microservices, stateless security, and real-time event-driven data flow.",
      skills: ["React.js", "Node.js", "Express.js", "Spring Boot", "REST APIs", "Tailwind CSS", "JWT", "Socket.io"],
      spanClass: "lg:col-span-2 md:col-span-1"
    },
    {
      id: "02",
      title: "AI & COMPUTER VISION",
      icon: <Brain className="w-5 h-5 text-[#E8DCE0]" />,
      description: "Edge vision pipelines, deep convolutional networks, biometric landmark tracking, and telemetry analysis.",
      skills: ["Python", "OpenCV", "MediaPipe", "YOLOv8", "Machine Learning", "Deep Learning", "NumPy", "Scikit-learn"],
      spanClass: "lg:col-span-2 md:col-span-1"
    },
    {
      id: "03",
      title: "PROGRAMMING LANGUAGES",
      icon: <Code2 className="w-5 h-5 text-[#B76E79]" />,
      description: "Proficiency in object-oriented, functional, and scripting paradigms with strong algorithmic foundations.",
      skills: ["Java", "Python", "JavaScript (ES6+)", "C/C++", "SQL", "Dart", "HTML5", "CSS3"],
      spanClass: "lg:col-span-2 md:col-span-1"
    },
    {
      id: "04",
      title: "DATABASES & STORAGE",
      icon: <Database className="w-5 h-5 text-[#E8DCE0]" />,
      description: "Relational schema normalization, ACID guarantees, indexed document collections, and cloud synchronization.",
      skills: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "Firebase Firestore"],
      spanClass: "lg:col-span-2 lg:col-start-2 md:col-span-1"
    },
    {
      id: "05",
      title: "DEV TOOLS & DEPLOYMENT",
      icon: <Wrench className="w-5 h-5 text-[#B76E79]" />,
      description: "Version control hygiene, containerized environments, API automated testing suites, and continuous delivery.",
      skills: ["Git", "GitHub", "Docker", "Postman", "Linux", "Vite", "VS Code", "Jenkins"],
      spanClass: "lg:col-span-2 md:col-span-2 md:w-1/2 md:mx-auto lg:w-full"
    }
  ];

  return (
    <section
      id="skills"
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#080808] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      {/* Volumetric Radial Glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-36 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(112, 36, 63, 0.28) 0%, transparent 75%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/4 -right-36 w-[650px] h-[650px] rounded-full blur-[220px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(183, 110, 121, 0.16) 0%, transparent 75%)' }}
      />

      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">

        {/* Section Counter Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-gradient-to-r from-[#70243F] to-[#B76E79]"></span>
          <span className="text-xs font-mono tracking-widest text-[#B76E79] uppercase font-bold">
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
            <h3 className="text-4xl sm:text-6xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[1.08]">
              TECHNICAL <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">SKILLS</span>
            </h3>
            <p className="mt-3 text-[#A99DA2] text-sm sm:text-base max-w-xl font-normal leading-relaxed">
              Engineering expertise organized across Full Stack Architecture, Edge AI, Core Languages, Databases, and DevOps Tooling.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#E8DCE0] bg-gradient-to-r from-[#21151B]/90 to-[#110D10]/95 backdrop-blur-2xl border border-[#392630] px-4 py-2 self-start md:self-auto rounded-full shadow-[inset_0_1px_1px_rgba(232,220,224,0.14),0_0_18px_rgba(112,36,63,0.18)]">
            <Sparkles className="w-3.5 h-3.5 text-[#B76E79]" />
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
              <Card3D maxTilt={5} glow={true} glowColor={spec.glowColor} className="h-full">
                <div className="relative group p-7 sm:p-9 rounded-2xl translucent-3d-glass overflow-hidden flex flex-col justify-between h-full gloss-coral-reflection">
                  
                  <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/28 to-transparent pointer-events-none" />

                  <div style={{ transform: "translateZ(18px)" }} className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#8F3555] pointer-events-none" />
                  <div style={{ transform: "translateZ(18px)" }} className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#8F3555] pointer-events-none" />
                  <div style={{ transform: "translateZ(18px)" }} className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#8F3555] pointer-events-none" />
                  <div style={{ transform: "translateZ(18px)" }} className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#8F3555] pointer-events-none" />

                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#70243F] to-[#B76E79] opacity-65 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    <div style={{ transform: "translateZ(20px)" }} className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3.5">
                        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#080808] to-[#21151B] border border-[#392630] shadow-[inset_0_1px_1px_rgba(232,220,224,0.14),0_8px_20px_rgba(0,0,0,0.55)] group-hover:scale-105 group-hover:border-[#8F3555] transition-all">
                          {spec.icon}
                        </div>
                        <div>
                          <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] font-bold block">
                            {spec.badge}
                          </span>
                          <span className="text-xs font-mono text-[#B76E79] font-bold tracking-wide">
                            {spec.subBadge}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-xs px-3 py-1 bg-[#110D10] border border-[#392630] text-[#B76E79] font-bold rounded-full">
                        SPEC // {spec.id}
                      </span>
                    </div>

                    <h4 style={{ transform: "translateZ(16px)" }} className="text-2xl sm:text-3xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] mb-3 group-hover:text-[#B76E79] transition-colors">
                      {spec.title}
                    </h4>
                    <p style={{ transform: "translateZ(12px)" }} className="text-xs sm:text-sm text-[#A99DA2] leading-relaxed mb-6 font-normal">
                      {spec.description}
                    </p>

                    <div style={{ transform: "translateZ(14px)" }} className="space-y-2.5 mb-6 pb-6 border-b border-[#392630]">
                      {spec.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2.5 text-xs text-[#E8DCE0] font-mono p-2 rounded-lg bg-[#080808]/60 border border-[#392630]/60">
                          <CheckCircle2 className="w-4 h-4 text-[#8F3555] shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ transform: "translateZ(16px)" }}>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] font-semibold block mb-3">
                      PRIMARY TECHNOLOGY STACK
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {spec.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-[#21151B]/80 border border-[#392630] text-[#E8DCE0] hover:border-[#B76E79] hover:bg-[#381322]/80 hover:text-[#F5F1F2] transition-all duration-300"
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
          className="mb-8 flex items-center justify-between pb-4 border-b border-[#392630]"
        >
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#171217] border border-[#70243F] text-[#B76E79]">
              <Code2 className="w-4 h-4 text-[#B76E79]" />
            </div>
            <h4 className="text-lg sm:text-xl font-serif font-bold uppercase tracking-tight text-[#F5F1F2]">
              TECHNICAL DOMAIN BREAKDOWN
            </h4>
          </div>
          <span className="text-xs font-mono text-[#A99DA2]">
            5 ENGINEERING DOMAINS
          </span>
        </motion.div>

        {/* 3. BENTO GRID */}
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
              <Card3D maxTilt={4} glow={true} glowColor="rgba(112, 36, 63, 0.22)" className="h-full">
                <div className="relative group p-7 sm:p-8 rounded-2xl translucent-3d-glass overflow-hidden flex flex-col justify-between h-full gloss-coral-reflection">
                  
                  <div style={{ transform: "translateZ(8px)" }} className="absolute top-2 right-4 text-8xl font-serif font-extrabold text-[#E8DCE0]/[0.03] group-hover:text-[#8F3555]/[0.14] transition-colors pointer-events-none select-none tracking-tighter">
                    {domain.id}
                  </div>

                  <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/22 to-transparent pointer-events-none" />
                  <div className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-[#70243F] to-[#B76E79] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-l-2xl shadow-[0_0_12px_#8F3555]" />

                  <div>
                    <div style={{ transform: "translateZ(18px)" }} className="flex items-center justify-between mb-5">
                      <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#080808] to-[#21151B] border border-[#392630] shadow-[inset_0_1px_1px_rgba(232,220,224,0.12),0_6px_14px_rgba(0,0,0,0.45)] group-hover:border-[#B76E79]/60 group-hover:scale-105 transition-all">
                        {domain.icon}
                      </div>
                      <span className="font-mono text-xs tracking-widest text-[#A99DA2] group-hover:text-[#E8DCE0] transition-colors font-bold">
                        DOMAIN // {domain.id}
                      </span>
                    </div>

                    <h4 style={{ transform: "translateZ(14px)" }} className="text-base sm:text-lg font-serif font-bold uppercase tracking-tight text-[#F5F1F2] mb-2.5 group-hover:text-[#B76E79] transition-colors">
                      {domain.title}
                    </h4>
                    <p style={{ transform: "translateZ(10px)" }} className="text-xs sm:text-sm text-[#A99DA2] leading-relaxed mb-6 font-normal">
                      {domain.description}
                    </p>
                  </div>

                  <div style={{ transform: "translateZ(14px)" }} className="flex flex-wrap gap-2 pt-4 border-t border-[#392630]">
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono tracking-wider px-2.5 py-1.5 rounded-lg bg-[#110D10]/90 border border-[#392630] text-[#E8DCE0] group-hover:border-[#8F3555]/50 hover:!border-[#B76E79] hover:!bg-[#381322]/70 transition-all"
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
