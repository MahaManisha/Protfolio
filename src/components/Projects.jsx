import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Layers, 
  Cpu, 
  Brain, 
  ShieldCheck, 
  Smartphone, 
  GraduationCap, 
  Receipt,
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
    image: "/images/projects/smart-incident-tracker.jpg",
    icon: <Layers className="w-5 h-5 text-[#FF5A45]" />,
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
    title: "DriveWise AI Safety Monitor",
    category: "Artificial Intelligence / Computer Vision",
    types: ["all", "ai"],
    specialLabel: "EDGE AI & COMPUTER VISION",
    badgeType: "ai",
    image: "/images/projects/drivewise-ai-safety-monitor.jpg",
    icon: <Cpu className="w-5 h-5 text-[#FF5A45]" />,
    description: "Real-time edge driver safety monitor detecting dangerous driver fatigue, eye closure, and distraction using Python, OpenCV facial landmarks (EAR calculations), YOLOv8 object detection, and state-aware voice alerts.",
    detailedDescription: "DriveWise AI Safety Monitor is an edge-first computer vision and audio safety platform. It continuously processes video streams to compute Eye Aspect Ratio (EAR) across consecutive frames to detect micro-sleeps, uses 3D head pose estimation (solvePnP) for driver inattention tracking, runs DeepFace for facial fatigue classification, and executes a lightweight YOLOv8 model to detect cellphone usage while driving, reinforced by a React + Vite live telemetry dashboard.",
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
    types: ["all", "ai"],
    specialLabel: "VISION ANALYTICS & MONITORING",
    badgeType: "ai",
    image: "/images/projects/student-drowsiness-detection.jpg",
    icon: <Brain className="w-5 h-5 text-[#FF5A45]" />,
    description: "Computer vision monitoring system engineered for academic lecture halls to detect student fatigue, micro-sleep patterns, and head nodding using MediaPipe Face Mesh and real-time audio-visual alerts.",
    detailedDescription: "Built specifically for academic and lecture hall environments, this system processes video streams in real time using MediaPipe Face Mesh (extracting 468 3D facial landmarks). It computes the Eye Aspect Ratio (EAR) over consecutive frame windows to detect prolonged eye closure and micro-sleep intervals, providing educators with real-time feedback on student engagement and attentiveness.",
    features: [
      "Real-time drowsiness and inattention detection tailored for classroom and lecture environments.",
      "High-density 468-point 3D facial landmark localization utilizing MediaPipe Face Mesh.",
      "Precision Eye Aspect Ratio (EAR) calculation across rolling frame windows.",
      "Automated detection of prolonged eye closure and micro-sleep patterns.",
      "Immediate real-time audio-visual drowsiness alert signals."
    ],
    tech: ["Python", "MediaPipe", "OpenCV", "NumPy", "Face Mesh", "EAR Analysis"],
    github: "https://github.com/MahaManisha/Student-Drowsiness-Detection-System.git",
    live: null,
    hasLive: false
  },
  {
    id: "04",
    title: "Government Subsidy & Grant Tracking",
    category: "Enterprise Full Stack / Infosys Springboard",
    types: ["all", "fullstack"],
    specialLabel: "INFOSYS SPRINGBOARD INTERNSHIP",
    badgeType: "infosys",
    image: "/images/projects/government-subsidy-tracking.jpg",
    icon: <ShieldCheck className="w-5 h-5 text-[#FF5A45]" />,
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
    tech: ["Spring Boot", "Java 21", "PostgreSQL", "React.js", "Spring Security", "JWT", "Spring Data JPA", "Hibernate"],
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
    image: "/images/projects/gamified-habit-tracker.jpg",
    icon: <Smartphone className="w-5 h-5 text-[#FF5A45]" />,
    description: "A cross-platform mobile application built to foster daily discipline through gamification mechanics including dynamic streak meters, achievement badge rewards, and level progression backed by Firebase Firestore.",
    detailedDescription: "Gamified Habit Tracker (Habit Quest) combines behavioral psychology with mobile game mechanics. Developed using Flutter and Dart, the app motivates users to build consistent daily routines through real-time streak calculations, dynamic level XP progression, and unlockable achievement badges. All user data synchronizes seamlessly across devices using Firebase Authentication and Cloud Firestore.",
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
    title: "Uyaruvu Payanam",
    category: "Software Development / Career Guidance",
    types: ["all", "fullstack"],
    specialLabel: "COMMUNITY IMPACT & GUIDANCE",
    badgeType: "guidance",
    image: "/images/projects/uyarvu-payanam-guidance.jpg",
    icon: <GraduationCap className="w-5 h-5 text-[#FF5A45]" />,
    description: "A comprehensive data-driven career guidance platform designed for Tamil Nadu students (Classes 5–12), featuring milestone roadmaps, dynamic college discovery, scholarship alerts, and TNEA cutoff analytics.",
    detailedDescription: "Uyaruvu Payanam ('Ascending Journey') is a data-driven educational guidance platform created to bridge the critical information gap for students across Tamil Nadu (Classes 5–12). It provides structured milestone guidance for 4 critical transitions (After 5th, 8th, 10th, and 12th standards), a verified directory of Tamil Nadu colleges with course mapping, real-time government and private scholarship matching, and TNEA cutoff analysis for engineering admissions.",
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
    title: "AI-Enhanced Reimbursements Management System",
    category: "Full Stack Development / Artificial Intelligence / Finance Automation",
    types: ["all", "fullstack", "ai"],
    specialLabel: "FINTECH & MACHINE LEARNING",
    badgeType: "fintech",
    image: "/images/projects/ai-reimbursements-system.jpg",
    icon: <Receipt className="w-5 h-5 text-[#FF5A45]" />,
    description: "An AI-powered reimbursement management platform that uses Random Forest to predict claim risks and Google Gemini to analyze expenses, identify missing documents, and assist finance teams in reviewing claims.",
    detailedDescription: "Developed between November 3–17, 2026, the AI-Enhanced Reimbursements Management System delivers end-to-end automation for corporate expense verification. Engineered with a responsive frontend and robust Flask REST backend connected to MongoDB Atlas, it incorporates a trained Random Forest model (Scikit-learn) for proactive claim fraud and risk prediction, integrates the Google Gemini API for automated expense categorization and missing document auditing, and enforces stateless JWT authentication across multi-tier administrative approval workflows.",
    features: [
      "Complete frontend and Flask REST backend development connected to MongoDB Atlas.",
      "Machine Learning-based reimbursement risk scoring and anomaly prediction using Random Forest.",
      "Google Gemini API integration for automated receipt expense analysis and missing document detection.",
      "Stateless JWT authentication and secure role-based access control (Admin & Employee).",
      "Comprehensive reimbursement workflows and interactive administrative dashboards with Chart.js.",
      "Production-grade continuous deployment hosted live on Render with automated CI/CD."
    ],
    tech: ["Python", "Flask", "MongoDB", "Random Forest", "Google Gemini API", "Machine Learning", "Scikit-learn", "JWT", "REST APIs", "Chart.js", "JavaScript", "HTML/CSS"],
    github: "https://github.com/MahaManisha/AI-Enhanced-Reimbursements-Management-System.git",
    live: "https://ai-reimbursements-frontend.onrender.com/",
    hasLive: true,
    period: "November 3–17, 2026"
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md select-none"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#141B2D]/95 backdrop-blur-2xl border border-[rgba(255,255,255,0.15)] p-6 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.85)] text-[#F4F1EA]"
      >
        {/* Top Specular Line & Accent */}
        <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF5A45] via-[#FF8268] to-[#FF9A80]" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#1C2639]/80 hover:bg-[#FF5A45] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] hover:text-[#101525] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-10 mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#FF5A45]/15 border border-[#FF5A45]/35 text-[#FF5A45] uppercase tracking-wider">
              {project.specialLabel}
            </span>
            <span className="text-xs font-mono text-[#A8B0BF]">
              PROJECT {project.id}
            </span>
            {project.period && (
              <span className="text-[10px] font-mono text-[#A8B0BF] px-2.5 py-0.5 rounded-full bg-[#1C2639] border border-[rgba(255,255,255,0.12)]">
                {project.period}
              </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-tight">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm font-mono text-[#FF5A45] mt-1.5 font-semibold">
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
          <span className="text-[11px] font-mono tracking-widest uppercase text-[#FF5A45] font-bold block mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#FF5A45]" />
            <span>KEY ARCHITECTURAL FEATURES</span>
          </span>

          <div className="space-y-2.5">
            {project.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A45] mt-2 shrink-0" />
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
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF5A45] hover:bg-[#FF8268] text-[#101525] font-serif font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(255,90,69,0.4)]"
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
              <GithubIcon size={16} className="text-[#FF5A45]" />
              <span>Inspect Source Code</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5A45]" />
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

  // Exact filter categories: All (7), Full Stack (4), AI / ML (3), Mobile Applications (1)
  const filterTabs = [
    { id: 'all', label: 'All Projects', count: 7 },
    { id: 'fullstack', label: 'Full Stack', count: 4 },
    { id: 'ai', label: 'AI / ML', count: 3 },
    { id: 'mobile', label: 'Mobile Applications', count: 1 }
  ];

  const filteredProjects = filter === 'all'
    ? projectsData
    : projectsData.filter((p) => p.types.includes(filter));

  return (
    <section 
      id="projects" 
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#101525] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
      {/* Subtle Cinematic Ambient Radial Glows */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 right-5 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 90, 69, 0.25) 0%, transparent 70%)' }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/4 left-5 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 154, 128, 0.20) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Counter Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-gradient-to-r from-[#FF5A45] to-[#FF9A80]" />
          <span className="text-xs font-mono tracking-widest text-[#FF5A45] uppercase font-bold">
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
              FEATURED <span className="bg-gradient-to-r from-[#FF5A45] via-[#FF8268] to-[#FF9A80] bg-clip-text text-transparent">SYSTEMS</span>
            </h3>
            <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
              Real-time incident architectures, edge driver vision systems, enterprise spring backends, fintech AI workflows, and community guidance platforms.
            </p>
          </div>

          <a 
            href="https://github.com/MahaManisha" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 text-xs font-mono text-[#A8B0BF] hover:text-[#FF5A45] transition-colors border-b border-[rgba(255,255,255,0.15)] pb-1 self-start md:self-auto"
            data-cursor="link"
          >
            <span>VIEW FULL GITHUB ARCHIVE</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5A45]" />
          </a>
        </motion.div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10" role="tablist" aria-label="Project category filters">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all duration-300 uppercase cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#FF5A45] text-[#101525] font-bold shadow-[0_0_18px_rgba(255,90,69,0.40)]'
                  : 'bg-[#1C2639]/75 text-[#A8B0BF] border border-[rgba(255,255,255,0.12)] hover:bg-[#1C2639] hover:text-[#F4F1EA] hover:border-[rgba(255,255,255,0.25)]'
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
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
                className="group relative rounded-3xl bg-[#141B2D]/85 backdrop-blur-2xl border border-[rgba(255,255,255,0.12)] hover:border-[#FF5A45]/70 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_45px_rgba(0,0,0,0.45)] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_25px_55px_rgba(255,90,69,0.18)] hover:-translate-y-2 h-full"
              >
                {/* Top Chamfer Specular Highlight */}
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none z-20" />

                {/* Top Coral Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#FF5A45] via-[#FF8268] to-[#FF9A80] opacity-80 group-hover:opacity-100 transition-opacity z-20 shadow-[0_0_12px_#FF5A45]" />

                {/* Soft ambient coral light source behind card on hover */}
                <div className="absolute -inset-1 rounded-3xl bg-radial from-[#FF5A45]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />

                {/* Project Visual Preview Container */}
                <div 
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#101525] border-b border-[rgba(255,255,255,0.10)] cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle Dark Vignette & Bottom Gradient Blend */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141B2D] via-[#141B2D]/20 to-[#101525]/45 opacity-85 group-hover:opacity-70 transition-opacity duration-500 z-10 pointer-events-none" />

                  {/* Top Corner Metadata Chips */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20 pointer-events-none">
                    <span className="font-mono text-[10px] font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-[#101525]/85 border border-[rgba(255,255,255,0.18)] text-[#F4F1EA] group-hover:border-[#FF5A45]/60 transition-colors backdrop-blur-md shadow-sm">
                      {project.id}
                    </span>
                    
                    {/* Special Label Badge */}
                    <span className="text-[9px] font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#101525]/85 text-[#FF5A45] border border-[#FF5A45]/45 uppercase truncate max-w-[180px] backdrop-blur-md shadow-sm">
                      {project.specialLabel}
                    </span>
                  </div>

                  {/* Interactive Quick View Trigger Pill */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A45] text-[#101525] text-[10px] font-serif font-bold tracking-widest uppercase shadow-[0_0_14px_rgba(255,90,69,0.55)] cursor-pointer hover:bg-[#FF8268]"
                  >
                    <span>VIEW DETAILS</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[10px] font-mono text-[#FF5A45] block mb-1 font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>

                    <h4 
                      onClick={() => setSelectedProject(project)}
                      className="text-lg sm:text-xl font-serif font-bold uppercase tracking-tight text-[#F4F1EA] group-hover:text-[#FF8268] transition-colors mb-2.5 line-clamp-2 cursor-pointer"
                    >
                      {project.title}
                    </h4>

                    <p className="text-xs text-[#A8B0BF] leading-relaxed mb-5 font-normal line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags & Bottom Action Links */}
                  <div className="space-y-4 pt-4 border-t border-[rgba(255,255,255,0.10)]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono tracking-wider px-2.5 py-0.5 rounded-md bg-[#101525]/90 border border-[rgba(255,255,255,0.10)] text-[#F4F1EA] group-hover:border-[rgba(255,255,255,0.18)] transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#FF5A45]/10 border border-[#FF5A45]/20 text-[#FF5A45] font-semibold">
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
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FF5A45] hover:bg-[#FF8268] text-[#101525] font-bold text-[11px] tracking-wider transition-colors shadow-[0_0_12px_rgba(255,90,69,0.3)]"
                          data-cursor="link"
                        >
                          <span>LIVE DEMO</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-[#A8B0BF] hover:text-[#FF5A45] transition-colors text-[11px] font-mono cursor-pointer font-semibold flex items-center gap-1"
                        >
                          <span>EXPLORE SYSTEM</span>
                          <span className="text-[#FF5A45]">&rarr;</span>
                        </button>
                      )}

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-[#A8B0BF] hover:text-[#FF5A45] transition-colors px-2 py-1 rounded-lg hover:bg-[#1C2639]"
                          data-cursor="link"
                          title="GitHub Source Code"
                        >
                          <GithubIcon className="w-3.5 h-3.5 text-[#FF5A45]" />
                          <span className="font-semibold">CODE</span>
                          <ArrowUpRight className="w-3 h-3 text-[#A8B0BF] group-hover:text-[#FF5A45]" />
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
