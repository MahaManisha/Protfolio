import React from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, 
  Brain, 
  CheckCircle2, 
  ArrowUpRight, 
  ExternalLink,
  ShieldCheck, 
  Cpu, 
  Database, 
  Terminal, 
  Activity, 
  Zap, 
  Network, 
  Eye, 
  Server,
  Smartphone,
  GraduationCap,
  Receipt
} from 'lucide-react';
import { GithubIcon } from './Icons';

const Architecture = () => {
  return (
    <section 
      id="architecture" 
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#141B2D] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
      {/* Subtle Cinematic Ambient Lighting */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 -right-24 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 99, 78, 0.25) 0%, transparent 75%)' }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/4 -left-24 w-[500px] h-[500px] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 154, 128, 0.20) 0%, transparent 75%)' }}
      />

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
            03 / ENGINEERING ARCHITECTURE &amp; DISCIPLINES
          </span>
        </motion.div>

        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-4xl sm:text-6xl font-serif font-black uppercase tracking-tight text-[#F4F1EA]">
              SYSTEMS &amp; <span className="bg-gradient-to-r from-[#FF634E] via-[#FF8268] to-[#FF9A80] bg-clip-text text-transparent">INTELLIGENCE</span>
            </h3>
            <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
              Practical software engineering methodologies and applied AI capabilities designed for real-world resilience, auditability, and edge execution.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#F4F1EA] bg-[#1C2639]/80 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] px-4 py-2 self-start md:self-auto rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),0_0_15px_rgba(255,99,78,0.10)]">
            <Activity className="w-3.5 h-3.5 text-[#FF634E]" />
            <span className="font-semibold tracking-wider">2 SPECIALIZATION ARCHITECTURES</span>
          </div>
        </motion.div>

        {/* TWO ELEGANT SPECIALIZATION ARCHITECTURE CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 items-stretch">
          
          {/* SPECIALIZATION CARD 1: FULL STACK & DISTRIBUTED SYSTEMS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative p-8 sm:p-10 rounded-3xl bg-[#1C2639]/80 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/70 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_20px_45px_rgba(0,0,0,0.4)] flex flex-col justify-between hover:-translate-y-1.5 gloss-coral-reflection h-full"
          >
            {/* Top Chamfer Specular Highlight */}
            <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />

            {/* Top Coral Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#FF634E] to-[#FF9A80] opacity-80 group-hover:opacity-100 transition-opacity shadow-[0_0_12px_#FF634E]" />

            <div>
              {/* Header: Badge & Metric */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-[#101525] to-[#1C2639] border border-[rgba(255,99,78,0.30)] group-hover:scale-105 group-hover:border-[#FF634E]/50 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                    <Server className="w-6 h-6 text-[#FF634E]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                      SPECIALIZATION 01
                    </span>
                    <span className="text-xs font-mono text-[#FF634E] font-semibold uppercase">
                      DISTRIBUTED PLATFORMS
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono px-3 py-1 bg-[#101525] border border-[rgba(255,99,78,0.35)] text-[#FF634E] font-bold rounded-full shadow-[0_0_10px_rgba(255,99,78,0.15)]">
                  MERN &bull; SPRING BOOT &bull; FLASK
                </span>
              </div>

              {/* Title & Tagline */}
              <h4 className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] mb-3 group-hover:text-[#FF8268] transition-colors">
                Full Stack &amp; Distributed Systems Architecture
              </h4>
              <p className="text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal">
                Designing reactive frontend architectures paired with robust backend services, stateless JWT token authorization, event-driven WebSocket communication, cross-platform mobile synchronization, and transactional database schemas.
              </p>

              {/* Core Engineering Disciplines */}
              <div className="space-y-3 mb-8 p-5 rounded-2xl bg-[#101525]/75 border border-[rgba(255,255,255,0.08)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block mb-2">
                  ARCHITECTURAL CAPABILITIES
                </span>
                
                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Event-Driven Bi-Directional Alerting:</span> <span className="text-[#A8B0BF]">Socket.io pipelines delivering real-time notification feeds with sub-30ms latencies.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Enterprise Java Microservices:</span> <span className="text-[#A8B0BF]">Spring Boot 3 REST APIs, Spring Security RBAC, and double-disbursement prevention algorithms.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Cross-Platform Cloud Sync:</span> <span className="text-[#A8B0BF]">Flutter/Dart mobile client integrated with Firebase Authentication and real-time Cloud Firestore synchronization.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Visual Dependency Graphs:</span> <span className="text-[#A8B0BF]">React Flow dynamic node architectures to trace multi-service cascading microservice outages.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Hybrid Data Persistence:</span> <span className="text-[#A8B0BF]">Schema normalization in MySQL/PostgreSQL combined with flexible document structures in MongoDB and Firestore.</span>
                  </div>
                </div>
              </div>

              {/* Representative Projects Demonstration */}
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                  APPLIED SYSTEM DEMONSTRATIONS
                </span>

                {/* Project 1: Smart Incident Tracker */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF634E] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <Zap className="w-4 h-4 text-[#FF634E]" />
                    </div>
                    <div>
                      <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                        Smart Incident Tracker
                      </h5>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        Real-time SLA countdowns &amp; React Flow service topologies
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://smart-incident-tracker.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors shrink-0 ml-3"
                    title="Live App"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Project 2: Government Subsidy & Grant Tracking */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF634E] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <ShieldCheck className="w-4 h-4 text-[#FF634E]" />
                    </div>
                    <div>
                      <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                        Government Subsidy &amp; Grant Tracking
                      </h5>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        Infosys Springboard 2026 &bull; Spring Boot &amp; PostgreSQL
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://github.com/MahaManisha/Government-Subsidy-Grant-Disbursement-Tracking-System.git"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors shrink-0 ml-3"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Project 3: Gamified Habit Tracker */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF634E] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <Smartphone className="w-4 h-4 text-[#FF634E]" />
                    </div>
                    <div>
                      <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                        Gamified Habit Tracker
                      </h5>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        Flutter, Dart &bull; Streaks, rewards &amp; cloud data sync
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://github.com/MahaManisha/Habit-Quest.git"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors shrink-0 ml-3"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Project 4: Uyaruvu Payanam */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF634E] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <GraduationCap className="w-4 h-4 text-[#FF634E]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                          Uyaruvu Payanam
                        </h5>
                      </div>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        Career guidance for Classes 5–12 &bull; Roadmaps &amp; dynamic college discovery
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-3">
                    <a
                      href="#projects"
                      className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                      title="Explore System"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://github.com/MahaManisha/Uyarvu-Payanam.git"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                      title="GitHub Code"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Project 5: AI-Enhanced Reimbursements Management System */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF634E] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <Receipt className="w-4 h-4 text-[#FF634E]" />
                    </div>
                    <div>
                      <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                        AI Reimbursements System
                      </h5>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        Flask &bull; MongoDB Atlas &bull; JWT Auth &bull; Render CI/CD
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-3">
                    <a
                      href="https://ai-reimbursements-frontend.onrender.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                      title="Live App"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://github.com/MahaManisha/AI-Enhanced-Reimbursements-Management-System.git"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Tech Chips */}
            <div className="pt-4 border-t border-[rgba(255,255,255,0.12)]">
              <div className="flex flex-wrap gap-1.5">
                {["React.js", "Node.js", "Express.js", "Flask", "MongoDB Atlas", "Spring Boot", "Flutter", "Dart", "Firebase", "PostgreSQL", "Socket.io", "React Flow"].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#101525] border border-[rgba(255,255,255,0.10)] text-[#F4F1EA] hover:border-[#FF634E]/40 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* SPECIALIZATION CARD 2: AI & APPLIED COMPUTER VISION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="group relative p-8 sm:p-10 rounded-3xl bg-[#1C2639]/80 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/70 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18),0_20px_45px_rgba(0,0,0,0.4)] flex flex-col justify-between hover:-translate-y-1.5 gloss-coral-reflection h-full"
          >
            {/* Top Chamfer Specular Highlight */}
            <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />

            {/* Top Coral Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#FF9A80] to-[#FF634E] opacity-80 group-hover:opacity-100 transition-opacity shadow-[0_0_12px_#FF9A80]" />

            <div>
              {/* Header: Badge & Metric */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-[#101525] to-[#1C2639] border border-[rgba(255,154,128,0.30)] group-hover:scale-105 group-hover:border-[#FF9A80]/50 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]">
                    <Eye className="w-6 h-6 text-[#FF9A80]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                      SPECIALIZATION 02
                    </span>
                    <span className="text-xs font-mono text-[#FF9A80] font-semibold uppercase">
                      INTELLIGENT SYSTEMS
                    </span>
                  </div>
                </div>
                <span className="text-xs font-mono px-3 py-1 bg-[#101525] border border-[rgba(255,154,128,0.35)] text-[#FF9A80] font-bold rounded-full shadow-[0_0_10px_rgba(255,154,128,0.15)]">
                  PYTHON &bull; GEMINI API &bull; OPENCV
                </span>
              </div>

              {/* Title & Tagline */}
              <h4 className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] mb-3 group-hover:text-[#FF8268] transition-colors">
                AI &amp; Computer Vision Architecture
              </h4>
              <p className="text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal">
                Engineering real-time edge computer vision pipelines, high-density facial landmark geometric modeling (EAR), machine learning claim risk models, and generative LLM audits.
              </p>

              {/* Core Engineering Disciplines */}
              <div className="space-y-3 mb-8 p-5 rounded-2xl bg-[#101525]/75 border border-[rgba(255,255,255,0.08)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block mb-2">
                  ARCHITECTURAL CAPABILITIES
                </span>
                
                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9A80] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Geometric Eye Aspect Ratio (EAR):</span> <span className="text-[#A8B0BF]">Real-time Euclidean distance landmark tracking over rolling frame windows to pinpoint micro-sleep events.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9A80] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">3D Head Pose &amp; solvePnP Estimation:</span> <span className="text-[#A8B0BF]">Continuous yaw, pitch, and roll calculation to identify distracted driving or student disengagement.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9A80] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Edge Object Detection (YOLOv8):</span> <span className="text-[#A8B0BF]">Lightweight inference detecting cellphone distractions (RISK_PHONE) without off-device cloud latency.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9A80] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Generative Expense Auditing (Google Gemini):</span> <span className="text-[#A8B0BF]">Multimodal OCR expense analysis detecting document anomalies and missing receipts with structured JSON.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF9A80] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Predictive Claim Risk Scoring:</span> <span className="text-[#A8B0BF]">Supervised Random Forest classifiers analyzing historical claim behaviors to compute fraud probability metrics.</span>
                  </div>
                </div>
              </div>

              {/* Representative Projects Demonstration */}
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                  APPLIED SYSTEM DEMONSTRATIONS
                </span>

                {/* Project 1: DriveWise AI Safety Monitor */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF9A80]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF9A80] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <Cpu className="w-4 h-4 text-[#FF9A80]" />
                    </div>
                    <div>
                      <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                        DriveWise AI Safety Monitor
                      </h5>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        EAR Fatigue Detection, Head Pose &amp; YOLOv8 Cellphone Vision
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://github.com/MahaManisha/DRIVEWISE-AI-Project.git"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF9A80] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors shrink-0 ml-3"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Project 2: Student Drowsiness Detection System */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF9A80]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF9A80] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <Brain className="w-4 h-4 text-[#FF9A80]" />
                    </div>
                    <div>
                      <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                        Student Drowsiness Detection System
                      </h5>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        MediaPipe 468-point Face Mesh &bull; Lecture Analytics
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://github.com/MahaManisha/Student-Drowsiness-Detection-System.git"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF9A80] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors shrink-0 ml-3"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Project 3: AI-Enhanced Reimbursements Management System */}
                <div className="p-3.5 rounded-xl bg-[#101525]/85 border border-[rgba(255,255,255,0.08)] hover:border-[#FF9A80]/50 flex items-center justify-between transition-all duration-300 group/proj hover:-translate-y-0.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#141B2D] border border-[rgba(255,255,255,0.10)] text-[#FF9A80] shrink-0 group-hover/proj:scale-105 transition-transform">
                      <Receipt className="w-4 h-4 text-[#FF9A80]" />
                    </div>
                    <div>
                      <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase group-hover/proj:text-[#FF8268] transition-colors">
                        AI Reimbursements Intelligence
                      </h5>
                      <p className="text-[11px] text-[#A8B0BF] font-mono">
                        Random Forest Risk Scoring &bull; Google Gemini Expense Auditing
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0 ml-3">
                    <a
                      href="https://ai-reimbursements-frontend.onrender.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF9A80] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                      title="Live App"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://github.com/MahaManisha/AI-Enhanced-Reimbursements-Management-System.git"
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF9A80] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                      title="GitHub Repository"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Tech Chips */}
            <div className="pt-4 border-t border-[rgba(255,255,255,0.12)]">
              <div className="flex flex-wrap gap-1.5">
                {["Python", "Google Gemini API", "Random Forest", "OpenCV", "MediaPipe", "YOLOv8", "DeepFace", "NumPy", "Scikit-Learn", "EAR Analysis"].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#101525] border border-[rgba(255,255,255,0.10)] text-[#F4F1EA] hover:border-[#FF9A80]/40 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>

        {/* 3 Foundational Architectural Tenets Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[rgba(255,255,255,0.12)]"
        >
          <div className="p-6 rounded-2xl bg-[#1C2639]/65 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/40 transition-colors">
            <span className="text-xs font-mono text-[#FF634E] font-bold block mb-1">01 / DETERMINISTIC ARCHITECTURE</span>
            <h5 className="text-base font-serif font-bold text-[#F4F1EA] uppercase mb-2">Clarity &amp; Clean Code</h5>
            <p className="text-xs text-[#A8B0BF] leading-relaxed font-normal">
              Modular components, typed interfaces, defensive error handling, and separation of concerns across service layers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#1C2639]/65 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/40 transition-colors">
            <span className="text-xs font-mono text-[#FF634E] font-bold block mb-1">02 / LOW-LATENCY INFERENCE</span>
            <h5 className="text-base font-serif font-bold text-[#F4F1EA] uppercase mb-2">Edge-First Execution</h5>
            <p className="text-xs text-[#A8B0BF] leading-relaxed font-normal">
              Running computer vision algorithms and landmark tracking locally to eliminate costly cloud latency and protect privacy.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#1C2639]/65 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E]/40 transition-colors">
            <span className="text-xs font-mono text-[#FF634E] font-bold block mb-1">03 / TRANSACTIONAL INTEGRITY</span>
            <h5 className="text-base font-serif font-bold text-[#F4F1EA] uppercase mb-2">Resilient Persistence</h5>
            <p className="text-xs text-[#A8B0BF] leading-relaxed font-normal">
              Normalized schemas, strict foreign key constraints, atomic state transactions, and auditable logging pipelines.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Architecture;
