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
  Server 
} from 'lucide-react';
import { GithubIcon } from './Icons';

const Architecture = () => {
  return (
    <section 
      id="architecture" 
      className="relative pt-16 sm:pt-20 pb-12 sm:pb-16 bg-[#141B2D] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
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

      {/* Colossal Watermark Outline */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden">
        <h2 
          className="text-[17vw] font-serif font-black uppercase text-[#F4F1EA]/[0.025] tracking-tighter select-none leading-none"
        >
          SYSTEMS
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
              SYSTEMS &amp; <span className="text-[#FF634E]">INTELLIGENCE</span>
            </h3>
            <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-2xl font-normal">
              Practical software engineering methodologies and applied AI capabilities designed for real-world resilience, auditability, and edge execution.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#F4F1EA] bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] px-3.5 py-1.5 self-start md:self-auto rounded-full">
            <Activity className="w-3.5 h-3.5 text-[#FF634E]" />
            <span>2 SPECIALIZATION ARCHITECTURES</span>
          </div>
        </motion.div>

        {/* TWO ELEGANT SPECIALIZATION ARCHITECTURE CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
          
          {/* SPECIALIZATION CARD 1: FULL STACK & DISTRIBUTED SYSTEMS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative p-8 sm:p-10 rounded-3xl bg-[#1C2639]/75 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-500 shadow-[0_20px_45px_rgba(0,0,0,0.4)] flex flex-col justify-between hover:-translate-y-1"
          >
            {/* Top Coral Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#FF634E] opacity-80 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Header: Badge & Metric */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#101525] border border-[rgba(255,255,255,0.12)] group-hover:scale-105 transition-transform">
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
                <span className="text-xs font-mono px-3 py-1 bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF634E] font-bold rounded-full">
                  MERN &bull; SPRING BOOT
                </span>
              </div>

              {/* Title & Tagline */}
              <h4 className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] mb-3">
                Full Stack &amp; Distributed Systems Architecture
              </h4>
              <p className="text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal">
                Designing reactive frontend architectures paired with robust backend services, stateless JWT token authorization, event-driven WebSocket communication, and transactional database schemas.
              </p>

              {/* Core Engineering Disciplines */}
              <div className="space-y-3 mb-8 p-5 rounded-2xl bg-[#101525]/70 border border-[rgba(255,255,255,0.10)]">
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
                    <span className="font-semibold text-[#F4F1EA]">Visual Dependency Graphs:</span> <span className="text-[#A8B0BF]">React Flow dynamic node architectures to trace multi-service cascading microservice outages.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 text-xs text-[#F4F1EA]">
                  <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#F4F1EA]">Hybrid Data Persistence:</span> <span className="text-[#A8B0BF]">Schema normalization in MySQL/PostgreSQL combined with flexible document structures in MongoDB.</span>
                  </div>
                </div>
              </div>

              {/* Representative Projects Demonstration */}
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                  APPLIED SYSTEM DEMONSTRATIONS
                </span>

                <div className="p-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.10)] flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase">
                      Smart Incident Tracker
                    </h5>
                    <p className="text-[11px] text-[#A8B0BF] font-mono">
                      Real-time SLA countdowns &amp; React Flow service topologies
                    </p>
                  </div>
                  <a
                    href="https://smart-incident-tracker.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF634E] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                    title="Live App"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="p-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.10)] flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase">
                      Government Subsidy &amp; Grant Tracking
                    </h5>
                    <p className="text-[11px] text-[#A8B0BF] font-mono">
                      Infosys Springboard 2026 &bull; Spring Boot &amp; PostgreSQL
                    </p>
                  </div>
                  <a
                    href="https://github.com/MahaManisha/Government-Subsidy-Grant-Disbursement-Tracking-System.git"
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

            {/* Tech Chips */}
            <div className="pt-4 border-t border-[rgba(255,255,255,0.12)]">
              <div className="flex flex-wrap gap-1.5">
                {["React.js", "Node.js", "Express.js", "Spring Boot", "Java 21", "MongoDB", "PostgreSQL", "Socket.io", "React Flow"].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#101525] border border-[rgba(255,255,255,0.10)] text-[#F4F1EA]"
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
            className="group relative p-8 sm:p-10 rounded-3xl bg-[#1C2639]/75 backdrop-blur-xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-500 shadow-[0_20px_45px_rgba(0,0,0,0.4)] flex flex-col justify-between hover:-translate-y-1"
          >
            {/* Top Coral Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#FF9A80] opacity-80 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Header: Badge & Metric */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#101525] border border-[rgba(255,255,255,0.12)] group-hover:scale-105 transition-transform">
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
                <span className="text-xs font-mono px-3 py-1 bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF9A80] font-bold rounded-full">
                  PYTHON &bull; OPENCV &bull; YOLOV8
                </span>
              </div>

              {/* Title & Tagline */}
              <h4 className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] mb-3">
                AI &amp; Computer Vision Architecture
              </h4>
              <p className="text-sm text-[#A8B0BF] leading-relaxed mb-6 font-normal">
                Engineering real-time edge computer vision pipelines, high-density facial landmark geometric modeling (EAR), deep neural networks, and multi-modal audio telemetry.
              </p>

              {/* Core Engineering Disciplines */}
              <div className="space-y-3 mb-8 p-5 rounded-2xl bg-[#101525]/70 border border-[rgba(255,255,255,0.10)]">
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
                    <span className="font-semibold text-[#F4F1EA]">Unsupervised Cohort Clustering:</span> <span className="text-[#A8B0BF]">K-Means clustering with StandardScaler normalization and Silhouette optimization on academic datasets.</span>
                  </div>
                </div>
              </div>

              {/* Representative Projects Demonstration */}
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-bold block">
                  APPLIED SYSTEM DEMONSTRATIONS
                </span>

                <div className="p-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.10)] flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase">
                      DriveWise AI Safety Monitor
                    </h5>
                    <p className="text-[11px] text-[#A8B0BF] font-mono">
                      EAR Fatigue Detection, Head Pose &amp; YOLOv8 Cellphone Vision
                    </p>
                  </div>
                  <a
                    href="https://github.com/MahaManisha/DRIVEWISE-AI-Project.git"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg bg-[#1C2639] hover:bg-[#FF634E] text-[#FF9A80] hover:text-[#141B2D] border border-[rgba(255,255,255,0.12)] transition-colors"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="p-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.10)] flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-serif font-bold text-[#F4F1EA] uppercase">
                      Student Drowsiness Detection System
                    </h5>
                    <p className="text-[11px] text-[#A8B0BF] font-mono">
                      MediaPipe 468-point Face Mesh &bull; Lecture Analytics
                    </p>
                  </div>
                  <a
                    href="https://github.com/MahaManisha/Student-Drowsiness-Detection-System.git"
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

            {/* Tech Chips */}
            <div className="pt-4 border-t border-[rgba(255,255,255,0.12)]">
              <div className="flex flex-wrap gap-1.5">
                {["Python", "OpenCV", "MediaPipe", "YOLOv8", "DeepFace", "NumPy", "Scikit-Learn", "EAR Analysis"].map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#101525] border border-[rgba(255,255,255,0.10)] text-[#F4F1EA]"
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
