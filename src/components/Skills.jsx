import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Layout,
  Server,
  Database,
  Cpu,
  Wrench,
  Layers,
  Brain,
  CheckCircle2,
  Code2
} from 'lucide-react';

const Skills = () => {
  // Two Primary Core Specializations
  const specializations = [
    {
      id: "01",
      badge: "CORE SPECIALIZATION",
      title: "FULL STACK DEVELOPMENT",
      icon: <Layers className="w-6 h-6 text-[#FF634E]" />,
      description: "Engineering responsive web interfaces, robust backend microservices, stateless JWT authorization, and resilient relational & document databases.",
      skills: [
        "React.js",
        "Node.js",
        "Express.js",
        "Java",
        "Spring Boot",
        "MongoDB",
        "MySQL",
        "REST APIs"
      ],
      highlights: [
        "Component state & reactive UI architecture",
        "Microservices & secure JWT authentication",
        "Transactional normalization & NoSQL schemas"
      ]
    },
    {
      id: "02",
      badge: "CORE SPECIALIZATION",
      title: "AI / ML ENGINEERING",
      icon: <Brain className="w-6 h-6 text-[#FF9A80]" />,
      description: "Developing intelligent computer vision pipelines, deep neural architectures, facial landmark geometry tracking, and low-latency edge inference models.",
      skills: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "OpenCV",
        "YOLO",
        "AI-powered applications"
      ],
      highlights: [
        "Facial landmark & eye aspect ratio (EAR) tracking",
        "Object detection & convolutional vision pipelines",
        "Production AI model deployment & edge integration"
      ]
    }
  ];

  // 5 Detailed Technical Domain Breakdowns (Full Stack, AI/ML, Programming, Databases, Tools)
  const domains = [
    {
      id: "01",
      title: "FULL STACK ARCHITECTURE",
      icon: <Layout className="w-5 h-5 text-[#FF634E]" />,
      description: "Responsive web applications, microservices, stateless token security, and bi-directional real-time interfaces.",
      skills: ["React.js", "Node.js", "Express.js", "Spring Boot", "REST APIs", "Tailwind CSS", "JWT Security", "Socket.io"]
    },
    {
      id: "02",
      title: "AI & COMPUTER VISION",
      icon: <Brain className="w-5 h-5 text-[#FF9A80]" />,
      description: "Real-time edge computer vision pipelines, facial landmark localization, deep learning models, and telemetry.",
      skills: ["Python", "OpenCV", "MediaPipe", "YOLOv8", "Deep Learning", "NumPy", "Scikit-Learn", "Computer Vision"]
    },
    {
      id: "03",
      title: "PROGRAMMING LANGUAGES",
      icon: <Code2 className="w-5 h-5 text-[#FF634E]" />,
      description: "Proficiency in object-oriented, functional, and scripting languages with strong algorithmic foundations.",
      skills: ["Java", "Python", "JavaScript (ES6+)", "C / C++", "SQL", "Dart", "HTML5 & CSS3"]
    },
    {
      id: "04",
      title: "DATABASES & STORAGE",
      icon: <Database className="w-5 h-5 text-[#FF9A80]" />,
      description: "Relational normalization, NoSQL document collections, indexed querying, and cloud synchronization.",
      skills: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "Firebase Firestore", "Relational Modeling", "Database Indexing"]
    },
    {
      id: "05",
      title: "DEV TOOLS & DEPLOYMENT",
      icon: <Wrench className="w-5 h-5 text-[#FF634E]" />,
      description: "Version control hygiene, containerization, API testing suites, and continuous deployment workflows.",
      skills: ["Git & GitHub", "Docker", "Postman", "Linux", "Vite", "Vercel", "VS Code", "Jenkins"]
    }
  ];

  return (
    <section
      id="skills"
      className="relative pt-16 sm:pt-20 pb-12 sm:pb-16 bg-[#101525] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
      {/* 1. Subtle Cinematic Radial Glows */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/4 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[170px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 99, 78, 0.25) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-1/3 right-1/4 translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[170px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 154, 128, 0.20) 0%, transparent 70%)' }}
      />

      {/* 2. Colossal Watermark Outline */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden">
        <h2
          className="text-[18vw] font-serif font-black uppercase text-[#F4F1EA]/[0.025] tracking-tighter select-none leading-none"
        >
          SKILLS
        </h2>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">

        {/* Section Counter Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-[#FF634E]"></span>
          <span className="text-xs font-mono tracking-widest text-[#FF634E] uppercase font-bold">
            02 / CORE CAPABILITIES &amp; SPECIALIZATIONS
          </span>
        </motion.div>

        {/* Section Heading & Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-4xl sm:text-6xl font-serif font-black uppercase tracking-tight text-[#F4F1EA]">
              TECHNICAL <span className="text-[#FF634E]">SKILLS</span>
            </h3>
            <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-xl font-normal">
              Organized across Full Stack, AI &amp; Machine Learning, Programming, Databases, and Developer Tooling.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#F4F1EA] bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] px-3.5 py-1.5 self-start md:self-auto rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#FF634E]" />
            <span>2 SPECIALIZATIONS &bull; 5 DOMAINS</span>
          </div>
        </motion.div>

        {/* 1. TWO PROMINENT SPECIALIZATION CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {specializations.map((spec, sIdx) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: sIdx * 0.15, duration: 0.7 }}
              className="relative group p-7 sm:p-9 rounded-2xl bg-[#1C2639]/75 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-500 overflow-hidden flex flex-col justify-between shadow-[0_20px_45px_rgba(0,0,0,0.4)] hover:-translate-y-1"
            >
              {/* Corner Accents */}
              <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#FF634E]/60 pointer-events-none group-hover:border-[#FF634E] transition-colors" />
              <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#FF634E]/60 pointer-events-none group-hover:border-[#FF634E] transition-colors" />

              {/* Top Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF634E] opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                {/* Header: Icon + Badge + Index */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] group-hover:scale-105 transition-transform">
                      {spec.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                        {spec.badge}
                      </span>
                      <span className="text-xs font-mono text-[#FF634E] font-semibold">
                        SPECIALIZATION {spec.id}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xs px-3 py-1 bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF634E] font-bold rounded-full">
                    SPEC // {spec.id}
                  </span>
                </div>

                {/* Title & Description */}
                <h4 className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] mb-3">
                  {spec.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal">
                  {spec.description}
                </p>

                {/* Architecture Highlights */}
                <div className="space-y-2 mb-6 pb-6 border-b border-[rgba(255,255,255,0.12)]">
                  {spec.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2.5 text-xs text-[#F4F1EA] font-mono">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF634E] shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Technology Badges */}
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block mb-3">
                  PRIMARY TECHNOLOGY STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {spec.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] group-hover:border-[#FF634E]/40 hover:!bg-[#FF634E] hover:!text-[#141B2D] transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2. TECHNICAL SKILLS DOMAIN BREAKDOWN HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-center justify-between pb-4 border-b border-[rgba(255,255,255,0.12)]"
        >
          <div className="flex items-center gap-2.5">
            <Code2 className="w-4 h-4 text-[#FF634E]" />
            <h4 className="text-lg sm:text-xl font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
              TECHNICAL DOMAIN BREAKDOWN
            </h4>
          </div>
          <span className="text-xs font-mono text-[#A8B0BF]">
            5 ENGINEERING DOMAINS
          </span>
        </motion.div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain, idx) => (
            <motion.div
              key={domain.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              className="relative group p-7 sm:p-8 rounded-2xl bg-[#1C2639]/65 backdrop-blur-md border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] hover:bg-[#1C2639]/90 transition-all duration-500 overflow-hidden flex flex-col justify-between hover:-translate-y-1 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF634E] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div>
                {/* Header: Icon + Domain Index */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] group-hover:border-[#FF634E] transition-colors">
                    {domain.icon}
                  </div>
                  <span className="font-mono text-sm tracking-widest text-[#A8B0BF] group-hover:text-[#F4F1EA] transition-colors font-bold">
                    DOMAIN // {domain.id}
                  </span>
                </div>

                {/* Title & Description */}
                <h4 className="text-lg font-serif font-bold uppercase tracking-tight text-[#F4F1EA] mb-3">
                  {domain.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal">
                  {domain.description}
                </p>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[rgba(255,255,255,0.12)]">
                {domain.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] font-mono tracking-wider px-2.5 py-1 rounded bg-[#101525] border border-[rgba(255,255,255,0.10)] text-[#F4F1EA] group-hover:border-[#FF634E]/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
