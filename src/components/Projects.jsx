import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Sparkles, 
  Layers, 
  Cpu, 
  Terminal, 
  Brain, 
  ShieldCheck, 
  Smartphone, 
  BookOpen, 
  CheckCircle2, 
  X
} from 'lucide-react';
import { GithubIcon } from './Icons';

// ==========================================
// 1. VERIFIED COMPLETE 7-PROJECT REPOSITORY
// ==========================================
const projectsData = [
  {
    id: "01",
    title: "Smart Incident Tracker",
    category: "Full Stack Development / Real-Time Systems",
    types: ["all", "fullstack"],
    specialLabel: "PRODUCTION FLAGSHIP",
    badgeType: "flagship",
    icon: <Layers className="w-5 h-5 text-[#FF634E]" />,
    description: "A real-time Incident Management Platform designed with interactive service dependency topology maps using React Flow, live SLA countdown tracking, automated multi-tier escalation workflows, and instant Socket.io alerts to minimize MTTR.",
    detailedDescription: "Designed for high-reliability operational resilience, Smart Incident Tracker addresses critical cascading microservice outages by combining interactive React Flow topology maps with bi-directional WebSocket alerting. Operators can visually trace upstream/downstream service health, monitor countdown timers before SLA breaches, and trigger automated multi-tier escalation protocols to on-call engineering teams.",
    features: [
      "Incident management and complete lifecycle tracking from detection to root-cause postmortem.",
      "Live SLA countdown tracking with visual breach warnings to optimize MTTR.",
      "Automated multi-tier escalation workflows and team notification routing.",
      "Bi-directional real-time notifications via low-latency Socket.io pipelines.",
      "Incident analytics dashboards with interactive React Flow service dependency topologies."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "React Flow", "Tailwind CSS", "REST APIs"],
    github: "https://github.com/MahaManisha/smart-incident-tracker.git",
    live: "https://smart-incident-tracker.vercel.app/",
    hasLive: true
  },
  {
    id: "02",
    title: "DriveWise AI",
    category: "Artificial Intelligence / Computer Vision",
    types: ["all", "ai", "vision"],
    specialLabel: "EDGE AI & COMPUTER VISION",
    badgeType: "ai",
    icon: <Cpu className="w-5 h-5 text-[#FF9A80]" />,
    description: "Real-time edge driver safety monitor detecting dangerous driver fatigue, eye closure, and distraction using Python, OpenCV facial landmarks (EAR calculations), YOLOv8 object detection, and state-aware voice alerts.",
    detailedDescription: "DriveWise AI is an edge-first computer vision and audio safety platform. It continuously processes video streams to compute Eye Aspect Ratio (EAR) across consecutive frames to detect micro-sleeps, uses 3D head pose estimation (solvePnP) for driver inattention tracking, runs DeepFace for facial fatigue classification, and executes a lightweight YOLOv8 model to detect cellphone usage while driving, reinforced by a React + Vite live telemetry dashboard.",
    features: [
      "Real-time driver fatigue and drowsiness monitoring via geometric Eye Aspect Ratio (EAR) calculations.",
      "Head Yaw and 3D head pose estimation using solvePnP to monitor head nodding and driver distraction.",
      "Real-time facial emotion and fatigue state classification using DeepFace.",
      "YOLOv8 edge object detection identifying active cellphone usage (RISK_PHONE).",
      "Real-time audio telemetry analyzing continuous driver speech and passenger distraction.",
      "State-aware voice TTS alerting with tiered risk scoring and Vite React telemetry dashboard."
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "YOLOv8", "DeepFace", "NumPy", "Sounddevice", "React.js", "Vite"],
    github: "https://github.com/MahaManisha/DRIVEWISE-AI-Project.git",
    live: null,
    hasLive: false
  },
  {
    id: "03",
    title: "Student Drowsiness Detection System",
    category: "AI / Computer Vision",
    types: ["all", "ai", "vision"],
    specialLabel: "VISION ANALYTICS",
    badgeType: "ai",
    icon: <Brain className="w-5 h-5 text-[#FF634E]" />,
    description: "Computer vision monitoring system engineered for academic lecture halls to detect student fatigue, micro-sleep patterns, and head nodding using MediaPipe Face Mesh and real-time audio-visual alerts.",
    detailedDescription: "Built specifically for academic and lecture hall environments, this system processes video streams in real time using MediaPipe Face Mesh (extracting 468 3D facial landmarks). It computes the Eye Aspect Ratio (EAR) over consecutive frame windows to detect prolonged eye closure and micro-sleep intervals, providing educators with real-time feedback on student engagement and attentiveness.",
    features: [
      "Real-time drowsiness and inattention detection tailored for classroom and lecture environments.",
      "High-density 468-point 3D facial landmark localization utilizing MediaPipe Face Mesh.",
      "Precision Eye Aspect Ratio (EAR) calculation across rolling frame windows.",
      "Automated detection of prolonged eye closure and micro-sleep patterns.",
      "Immediate real-time audio-visual drowsiness alert signals."
    ],
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "Face Mesh", "EAR Analysis"],
    github: "https://github.com/MahaManisha/Student-Drowsiness-Detection-System.git",
    live: null,
    hasLive: false
  },
  {
    id: "04",
    title: "Government Subsidy & Grant Disbursement Tracking System",
    category: "Full Stack Development / Infosys Springboard Internship",
    types: ["all", "fullstack", "internship"],
    specialLabel: "INFOSYS SPRINGBOARD INTERNSHIP — 2026",
    badgeType: "infosys",
    icon: <ShieldCheck className="w-5 h-5 text-[#FF9A80]" />,
    description: "An enterprise-grade subsidy tracking portal engineered with Spring Boot, Java, PostgreSQL, and Spring Security. Features automated eligibility scoring, multi-stage approval workflows, and double-payment prevention.",
    detailedDescription: "Developed as part of the Infosys Springboard Internship program, this platform provides an auditable, transparent digital infrastructure for government subsidy distribution. Built with Spring Boot 3 and Java 21, it implements JWT authentication, Spring Data JPA with Hibernate, and role-based access control for Citizens, Verification Officers, and Finance Administrators, backed by immutable audit logging and anti-fraud double-payment prevention algorithms.",
    features: [
      "Automated eligibility scoring based on socio-economic verification rules.",
      "Multi-stage approval workflows with role-based routing (Citizen, Officer, Admin).",
      "Real-time application status tracking with visual timeline milestones.",
      "Role-based administrative dashboards for application review and batch processing.",
      "Comprehensive analytics dashboards and tamper-evident audit logs.",
      "Automated notifications and compliance tracking.",
      "Double-payment and fraudulent disbursement prevention checks."
    ],
    tech: ["React.js", "Spring Boot", "Java 21", "PostgreSQL", "Spring Security", "JWT", "Spring Data JPA", "Hibernate", "REST APIs"],
    github: "https://github.com/MahaManisha/Government-Subsidy-Grant-Disbursement-Tracking-System.git",
    live: null,
    hasLive: false
  },
  {
    id: "05",
    title: "Gamified Habit Tracker",
    category: "Mobile Application Development",
    types: ["all", "mobile"],
    specialLabel: "CROSS-PLATFORM MOBILE",
    badgeType: "mobile",
    icon: <Smartphone className="w-5 h-5 text-[#FF634E]" />,
    description: "A cross-platform mobile application built to foster daily discipline through gamification mechanics including dynamic streak meters, achievement badge rewards, and level progression backed by Firebase Firestore.",
    detailedDescription: "Habit Quest combines behavioral psychology with mobile game mechanics. Developed using Flutter and Dart, the app motivates users to build consistent daily routines through real-time streak calculations, dynamic level XP progression, and unlockable achievement badges. All user data synchronizes seamlessly across devices using Firebase Authentication and Cloud Firestore.",
    features: [
      "Dynamic habit streaks and consistency meters tracking daily completion.",
      "Gamified rewards, unlockable achievement badges, and level progression.",
      "Visual progress tracking with weekly and monthly habit completion metrics.",
      "Secure user authentication powered by Firebase Authentication.",
      "Real-time cloud data synchronization across multiple devices via Cloud Firestore."
    ],
    tech: ["Flutter", "Dart", "Firebase Firestore", "Firebase Authentication", "Cloud Sync", "Mobile UI"],
    github: "https://github.com/MahaManisha/Habit-Quest.git",
    live: null,
    hasLive: false
  },
  {
    id: "06",
    title: "Uyarvu Payanam",
    category: "Software Development / Career Guidance",
    types: ["all", "fullstack"],
    specialLabel: "COMMUNITY IMPACT & GUIDANCE",
    badgeType: "guidance",
    icon: <BookOpen className="w-5 h-5 text-[#FF9A80]" />,
    description: "A comprehensive data-driven career guidance platform designed for Tamil Nadu students (Class 5–12), featuring milestone roadmaps, dynamic college discovery, scholarship alerts, and TNEA cutoff analytics.",
    detailedDescription: "Uyarvu Payanam ('Ascending Journey') is a data-driven educational guidance ecosystem created to bridge the critical information gap for students across Tamil Nadu. It provides structured milestone guidance for 4 critical transitions (After 5th, 8th, 10th, and 12th standards), a verified directory of Tamil Nadu colleges with course mapping, real-time government and private scholarship matching, and TNEA cutoff analysis for engineering admissions.",
    features: [
      "Milestone-based guidance roadmaps for critical transitions (After 5th, 8th, 10th, and 12th standards).",
      "Dynamic College Finder with verified registry of Tamil Nadu institutions filterable by district and fees.",
      "Course Mapping Engine providing accurate institution-specific course listings.",
      "Real-time scholarship alerts and automated eligibility matching for government and private financial aid.",
      "TNEA Cutoff Analysis with data-driven admission trends and historical marks insights.",
      "Unified Admin Ecosystem for counselors to bulk-import college data and publish verified aid opportunities."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "REST APIs", "Vite", "Tailwind CSS"],
    github: "https://github.com/MahaManisha/Uyarvu-Payanam.git",
    live: null,
    hasLive: false
  },
  {
    id: "07",
    title: "Student Performance Clustering — Gradious Assignment 4",
    category: "Machine Learning",
    types: ["all", "ai", "internship"],
    specialLabel: "GRADIOUS MACHINE LEARNING PROJECT",
    badgeType: "gradious",
    icon: <Terminal className="w-5 h-5 text-[#FF634E]" />,
    description: "An unsupervised Machine Learning project applying K-Means clustering on a 3,000-record student performance dataset to segment students into actionable academic and behavioral cohorts.",
    detailedDescription: "Conducted as part of Gradious Machine Learning assignments, this project implements unsupervised clustering on student_performance_dataset.csv (3,000 student records across 10 academic and behavioral attribute columns). It involves rigorous data preprocessing including missing-value imputation, outlier treatment, and StandardScaler feature normalization, determining optimal cluster count using the Elbow Method and Silhouette Analysis to segment student cohorts for personalized academic interventions.",
    features: [
      "Unsupervised K-Means clustering applied to student academic and behavioral profiles.",
      "Exploratory Data Analysis (EDA) on student_performance_dataset.csv (3,000 records, 10 columns).",
      "Systematic data preprocessing: missing-value handling, outlier detection, and StandardScaler scaling.",
      "Optimal cluster selection evaluated via the Elbow Method (inertia minimization) and Silhouette Scores.",
      "Identification of distinct student cohorts (High Achievers, Consistent Performers, At-Risk Students).",
      "Visual cluster distribution analysis and multi-dimensional scatter plotting with Matplotlib and Seaborn."
    ],
    tech: ["Python", "Scikit-Learn", "K-Means Clustering", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    github: "https://github.com/MahaManisha",
    live: null,
    hasLive: false
  }
];

// ==========================================
// 2. PROJECT DETAIL MODAL SUBCOMPONENT
// ==========================================
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md select-none"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#141B2D] border border-[rgba(255,255,255,0.15)] p-6 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.8)] text-[#F4F1EA]"
      >
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#FF634E]" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#1C2639] hover:bg-[#FF634E] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] hover:text-[#141B2D] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-10 mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#FF634E]/15 border border-[#FF634E]/35 text-[#FF634E] uppercase tracking-wider">
              {project.specialLabel}
            </span>
            <span className="text-xs font-mono text-[#A8B0BF]">
              PROJECT {project.id}
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-tight">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm font-mono text-[#FF634E] mt-1.5 font-semibold">
            {project.category}
          </p>
        </div>

        {/* Detailed Description */}
        <div className="mb-6 p-5 rounded-2xl bg-[#1C2639]/60 border border-[rgba(255,255,255,0.10)]">
          <p className="text-xs sm:text-sm text-[#A8B0BF] font-normal leading-relaxed">
            {project.detailedDescription}
          </p>
        </div>

        {/* Key Features */}
        <div className="mb-6">
          <span className="text-[11px] font-mono tracking-widest uppercase text-[#FF634E] font-bold block mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#FF634E]" />
            <span>KEY ARCHITECTURAL FEATURES</span>
          </span>

          <div className="space-y-2.5">
            {project.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF634E] mt-2 shrink-0" />
                <span className="text-xs sm:text-sm text-[#F4F1EA] font-normal leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Chips */}
        <div className="mb-8 pt-4 border-t border-[rgba(255,255,255,0.12)]">
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#A8B0BF] font-semibold block mb-3">
            VERIFIED TECHNOLOGY STACK
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-lg bg-[#1C2639] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] text-xs font-mono font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[rgba(255,255,255,0.12)]">
          {project.hasLive && project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF634E] hover:bg-[#FF9A80] text-[#141B2D] font-serif font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(255,101,74,0.4)]"
            >
              <span>Live Application</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1C2639] hover:bg-[#1C2639]/80 border border-[rgba(255,255,255,0.15)] text-xs font-mono text-[#F4F1EA] transition-all"
            >
              <GithubIcon size={16} className="text-[#FF634E]" />
              <span>Inspect Source Code</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF634E]" />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// ==========================================
// 3. MAIN PROJECTS SECTION
// ==========================================
const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects', count: 7 },
    { id: 'fullstack', label: 'Full Stack', count: 3 },
    { id: 'ai', label: 'AI / Machine Learning', count: 3 },
    { id: 'vision', label: 'Computer Vision', count: 2 },
    { id: 'mobile', label: 'Mobile Development', count: 1 },
    { id: 'internship', label: 'Internship Projects', count: 2 }
  ];

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.types.includes(filter));

  return (
    <section 
      id="projects" 
      className="relative pt-16 sm:pt-20 pb-12 sm:pb-16 bg-[#101525] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
      {/* Subtle Cinematic Ambient Glows */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/3 right-10 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 99, 78, 0.25) 0%, transparent 70%)' }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/3 left-10 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 154, 128, 0.20) 0%, transparent 70%)' }}
      />

      {/* Colossal Watermark Outline */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden">
        <h2 
          className="text-[18vw] font-serif font-black uppercase text-[#F4F1EA]/[0.025] tracking-tighter select-none leading-none"
        >
          SHOWCASE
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
          <span className="w-8 h-[2px] bg-[#FF634E]" />
          <span className="text-xs font-mono tracking-widest text-[#FF634E] uppercase font-bold">
            04 / VERIFIED ENGINEERING DELIVERABLES
          </span>
        </motion.div>

        {/* Section Heading & Archive Link */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-4xl sm:text-6xl font-serif font-black uppercase tracking-tight text-[#F4F1EA]">
              FEATURED <span className="text-[#FF634E]">SYSTEMS</span>
            </h3>
            <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-xl font-normal">
              Real-time incident architectures, edge driver vision systems, enterprise spring backends, and machine learning pipelines.
            </p>
          </div>

          <a 
            href="https://github.com/MahaManisha" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 text-xs font-mono text-[#A8B0BF] hover:text-[#FF634E] transition-colors border-b border-[rgba(255,255,255,0.15)] pb-1 self-start md:self-auto"
            data-cursor="link"
          >
            <span>VIEW FULL GITHUB ARCHIVE</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF634E]" />
          </a>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Project category filters">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all uppercase cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#FF634E] text-[#141B2D] font-bold shadow-[0_0_15px_rgba(255,101,74,0.35)]'
                  : 'bg-[#1C2639]/70 text-[#A8B0BF] border border-[rgba(255,255,255,0.12)] hover:bg-[#1C2639] hover:text-[#F4F1EA]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="ml-1.5 text-[10px] opacity-80 font-bold">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Responsive Projects Grid: 3-col Desktop, 2-col Tablet, 1-col Mobile */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.4)] hover:-translate-y-1.5"
              >
                {/* Corner Accents */}
                <div className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#FF634E]/60 pointer-events-none group-hover:border-[#FF634E] transition-colors" />
                <div className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#FF634E]/60 pointer-events-none group-hover:border-[#FF634E] transition-colors" />

                {/* Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FF634E] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out z-20" />

                {/* Graphic Visual Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101525]/70 border-b border-[rgba(255,255,255,0.10)] flex items-center justify-center p-5">
                  <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C2639] via-transparent to-transparent opacity-90 z-10 pointer-events-none" />

                  {/* Watermark Number & Icon */}
                  <div className="relative z-0 flex flex-col items-center justify-center text-center opacity-30 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 pointer-events-none">
                    <span className="font-serif text-6xl font-black text-[#F4F1EA]/[0.08] tracking-tighter select-none">
                      {project.id}
                    </span>
                    <div className="flex items-center gap-2 mt-[-15px] text-[11px] font-mono text-[#F4F1EA]">
                      {project.icon}
                      <span>VERIFIED SYSTEM</span>
                    </div>
                  </div>

                  {/* Top Corner Metadata Chips */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20">
                    <span className="font-mono text-[10px] font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-[#1C2639] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] group-hover:border-[#FF634E]/50 transition-colors backdrop-blur-md">
                      0{project.id}
                    </span>
                    
                    {/* Special Label Badge */}
                    <span className="text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-[#FF634E]/15 text-[#FF634E] border border-[#FF634E]/30 uppercase truncate max-w-[170px]">
                      {project.specialLabel}
                    </span>
                  </div>

                  {/* Interactive Trigger Pill on Hover */}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF634E] text-[#141B2D] text-[10px] font-serif font-bold tracking-widest uppercase shadow-md cursor-pointer hover:bg-[#FF9A80]"
                  >
                    <span>VIEW DETAILS</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] font-mono text-[#FF634E] block mb-1 font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>

                    <h4 
                      onClick={() => setSelectedProject(project)}
                      className="text-lg sm:text-xl font-serif font-bold uppercase tracking-tight text-[#F4F1EA] group-hover:text-[#FF634E] transition-colors mb-2 line-clamp-2 cursor-pointer"
                    >
                      {project.title}
                    </h4>

                    <p className="text-xs text-[#A8B0BF] leading-relaxed mb-4 font-normal line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags & Bottom Action Links */}
                  <div className="space-y-3 pt-3 border-t border-[rgba(255,255,255,0.10)]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono tracking-wider px-2 py-0.5 rounded-md bg-[#101525] border border-[rgba(255,255,255,0.10)] text-[#F4F1EA]"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 text-[#FF634E] font-semibold">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-1 text-xs font-mono">
                      {project.hasLive && project.live ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-[#F4F1EA] hover:text-[#FF634E] font-bold"
                          data-cursor="link"
                        >
                          <span>LIVE APP</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#FF634E]" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-[#A8B0BF] hover:text-[#FF634E] transition-colors text-[11px] font-mono cursor-pointer font-medium"
                        >
                          EXPLORE SYSTEM &rarr;
                        </button>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-[#A8B0BF] hover:text-[#FF634E] transition-colors"
                          data-cursor="link"
                        >
                          <GithubIcon className="w-3.5 h-3.5 text-[#FF634E]" />
                          <span>CODE</span>
                        </a>
                      )}
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
