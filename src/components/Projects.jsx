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
import Card3D from './Card3D';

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
    icon: <Layers className="w-5 h-5 text-[#B76E79]" />,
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
    githubUrl: "https://github.com/MahaManisha/smart-incident-tracker.git",
    liveDemoUrl: "https://smart-incident-tracker.vercel.app/"
  },
  {
    id: "02",
    title: "Uyaruvu Payanam",
    category: "Software Development / Career Guidance",
    types: ["all", "fullstack"],
    specialLabel: "COMMUNITY IMPACT & GUIDANCE",
    badgeType: "guidance",
    image: "/images/projects/uyarvu-payanam-guidance.jpg",
    icon: <GraduationCap className="w-5 h-5 text-[#B76E79]" />,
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
    githubUrl: "https://github.com/MahaManisha/Uyarvu-Payanam.git",
    liveDemoUrl: "https://uyarvu-payanam-phi.vercel.app/"
  },
  {
    id: "03",
    title: "Student Drowsiness Detection System",
    category: "AI / Computer Vision",
    types: ["all", "ai"],
    specialLabel: "VISION ANALYTICS & MONITORING",
    badgeType: "ai",
    image: "/images/projects/student-drowsiness-detection.jpg",
    icon: <Brain className="w-5 h-5 text-[#B76E79]" />,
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
    githubUrl: "https://github.com/MahaManisha/Student-Drowsiness-Detection-System.git",
    liveDemoUrl: null
  },
  {
    id: "04",
    title: "DriveWise AI Safety Monitor",
    category: "Artificial Intelligence / Computer Vision",
    types: ["all", "ai"],
    specialLabel: "EDGE AI & COMPUTER VISION",
    badgeType: "ai",
    image: "/images/projects/drivewise-ai-safety-monitor.jpg",
    icon: <Cpu className="w-5 h-5 text-[#B76E79]" />,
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
    githubUrl: "https://github.com/MahaManisha/DRIVEWISE-AI-Project.git",
    liveDemoUrl: null
  },
  {
    id: "05",
    title: "Government Subsidy & Grant Tracking",
    category: "Enterprise Full Stack / Infosys Springboard",
    types: ["all", "fullstack"],
    specialLabel: "INFOSYS SPRINGBOARD INTERNSHIP",
    badgeType: "infosys",
    image: "/images/projects/government-subsidy-tracking.jpg",
    icon: <ShieldCheck className="w-5 h-5 text-[#B76E79]" />,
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
    githubUrl: "https://github.com/MahaManisha/Government-Subsidy-Grant-Disbursement-Tracking-System.git",
    liveDemoUrl: null
  },
  {
    id: "06",
    title: "Gamified Habit Tracker",
    category: "Mobile Application Development",
    types: ["all", "mobile"],
    specialLabel: "CROSS-PLATFORM MOBILE",
    badgeType: "mobile",
    image: "/images/projects/gamified-habit-tracker.jpg",
    icon: <Smartphone className="w-5 h-5 text-[#B76E79]" />,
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
    githubUrl: "https://github.com/MahaManisha/Habit-Quest.git",
    liveDemoUrl: null
  },
  {
    id: "07",
    title: "AI-Enhanced Reimbursements Management System",
    category: "Full Stack Development / Artificial Intelligence / Finance Automation",
    types: ["all", "fullstack", "ai"],
    specialLabel: "FINTECH & MACHINE LEARNING",
    badgeType: "fintech",
    image: "/images/projects/ai-reimbursements-system.jpg",
    icon: <Receipt className="w-5 h-5 text-[#B76E79]" />,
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
    githubUrl: "https://github.com/MahaManisha/AI-Enhanced-Reimbursements-Management-System.git",
    liveDemoUrl: "https://ai-reimbursements-frontend.onrender.com/",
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md select-none"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#171217]/95 backdrop-blur-2xl border border-[#392630] p-6 sm:p-9 shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-[#F5F1F2]"
      >
        <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/25 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#381322] via-[#70243F] to-[#B76E79]" />

        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-[#21151B] hover:bg-[#70243F] border border-[#392630] text-[#E8DCE0] hover:text-[#F5F1F2] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-10 mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-[#381322] border border-[#70243F] text-[#E8DCE0] uppercase tracking-wider">
              {project.specialLabel}
            </span>
            <span className="text-xs font-mono text-[#A99DA2]">
              PROJECT {project.id}
            </span>
            {project.period && (
              <span className="text-[10px] font-mono text-[#B76E79] px-2.5 py-0.5 rounded-full bg-[#110D10] border border-[#392630]">
                {project.period}
              </span>
            )}
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-tight">
            {project.title}
          </h3>

          <p className="text-xs sm:text-sm font-mono text-[#B76E79] mt-1.5 font-semibold">
            {project.category}
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#392630] mb-6 bg-[#110D10] shadow-[0_14px_32px_rgba(0,0,0,0.65)]">
          <img
            src={project.image}
            alt={`${project.title} showcase`}
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#171217]/80 via-transparent to-transparent pointer-events-none"
          />
        </div>

        <div className="mb-6 p-5 rounded-2xl bg-[#110D10]/90 border border-[#392630]">
          <p className="text-xs sm:text-sm text-[#A99DA2] font-normal leading-relaxed">
            {project.detailedDescription}
          </p>
        </div>

        <div className="mb-6">
          <span className="text-[11px] font-mono tracking-widest uppercase text-[#B76E79] font-bold block mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#8F3555]" />
            <span>KEY ARCHITECTURAL FEATURES</span>
          </span>

          <div className="space-y-2.5">
            {project.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8F3555] mt-2 shrink-0" />
                <span className="text-xs sm:text-sm text-[#F5F1F2] font-normal leading-relaxed">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8 pt-4 border-t border-[#392630]">
          <span className="text-[10px] font-mono tracking-widest uppercase text-[#A99DA2] font-semibold block mb-3">
            VERIFIED TECHNOLOGY STACK
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-lg bg-[#21151B] border border-[#392630] text-[#E8DCE0] text-xs font-mono font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#392630]">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-[#1A171A] hover:bg-[#221B20] border border-[#D4CED2]/30 hover:border-[#E8DCE0]/55 text-[#F5F1F2] font-mono font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_6px_14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(232,220,224,0.14)] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(0,0,0,0.6),0_4px_12px_rgba(112,36,63,0.28)]"
              data-cursor="link"
            >
              <GithubIcon size={15} className="text-[#E8DCE0] shrink-0" />
              <span>VIEW CODE</span>
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#70243F] to-[#4B1629] hover:from-[#7F2948] hover:to-[#581A31] border border-[#B76E79]/45 hover:border-[#E8DCE0]/45 text-[#E8DCE0] hover:text-[#F5F1F2] font-mono font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_6px_14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(232,220,224,0.18)] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(0,0,0,0.6),0_4px_14px_rgba(112,36,63,0.34)]"
              data-cursor="link"
            >
              <span>LIVE DEMO</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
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
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 bg-[#080808] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      {/* Subtle Ambient Burgundy Radial Glows */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/4 right-5 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(circle, rgba(112, 36, 63, 0.28) 0%, transparent 70%)' }}
      />
      <div 
        aria-hidden="true" 
        className="absolute bottom-1/4 left-5 w-[550px] h-[550px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(183, 110, 121, 0.16) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-gradient-to-r from-[#70243F] to-[#B76E79]" />
          <span className="text-xs font-mono tracking-widest text-[#B76E79] uppercase font-bold">
            04 / VERIFIED ENGINEERING DELIVERABLES
          </span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-4xl sm:text-6xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2]">
              FEATURED <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">SYSTEMS</span>
            </h3>
            <p className="mt-2 text-[#A99DA2] text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
              Real-time incident architectures, edge driver vision systems, enterprise spring backends, fintech AI workflows, and community guidance platforms.
            </p>
          </div>

          <a 
            href="https://github.com/MahaManisha" 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-2 text-xs font-mono text-[#A99DA2] hover:text-[#B76E79] transition-colors border-b border-[#392630] pb-1 self-start md:self-auto"
            data-cursor="link"
          >
            <span>VIEW FULL GITHUB ARCHIVE</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B76E79]" />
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
                  ? 'bg-[#70243F] text-[#F5F1F2] font-bold border border-[#B76E79]/50 shadow-[0_0_18px_rgba(112,36,63,0.45)]'
                  : 'bg-[#171217] text-[#A99DA2] border border-[#392630] hover:bg-[#21151B] hover:text-[#E8DCE0] hover:border-[#8F3555]'
              }`}
            >
              <span>{tab.label}</span>
              <span className="ml-1.5 text-[10px] opacity-80 font-bold">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Responsive Projects Grid */}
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
                className="h-full"
              >
                <Card3D
                  maxTilt={3.5}
                  hoverLift={-6}
                  hoverScale={1.01}
                  glow={true}
                  glowColor="rgba(112, 36, 63, 0.25)"
                  className="h-full"
                >
                  <div className="group relative rounded-3xl bg-[#171217]/95 backdrop-blur-2xl border border-[#392630] hover:border-[#8F3555] transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[inset_0_1px_1px_rgba(232,220,224,0.10),0_22px_50px_rgba(0,0,0,0.72)] hover:shadow-[inset_0_1px_1px_rgba(232,220,224,0.18),0_28px_60px_rgba(112,36,63,0.26)] h-full">
                    <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/22 to-transparent pointer-events-none z-20" />
                    <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#381322] via-[#70243F] to-[#B76E79] opacity-85 group-hover:opacity-100 transition-opacity z-20" />

                    {/* Project Visual Preview Container */}
                    <div 
                      onClick={() => setSelectedProject(project)}
                      className="relative aspect-[3/2] w-full overflow-hidden bg-[#110D10] border-b border-[#392630] cursor-pointer"
                    >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#171217] via-[#171217]/20 to-[#080808]/45 opacity-85 group-hover:opacity-70 transition-opacity duration-500 z-10 pointer-events-none" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20 pointer-events-none">
                    <span className="font-mono text-[10px] font-bold tracking-widest px-2.5 py-0.5 rounded-full bg-[#080808]/85 border border-[#392630] text-[#E8DCE0] group-hover:border-[#8F3555] transition-colors backdrop-blur-md shadow-sm">
                      {project.id}
                    </span>
                    
                    <span className="text-[9px] font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-[#080808]/85 text-[#B76E79] border border-[#70243F]/60 uppercase truncate max-w-[180px] backdrop-blur-md shadow-sm">
                      {project.specialLabel}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#70243F] border border-[#B76E79]/50 text-[#F5F1F2] text-[10px] font-serif font-bold tracking-widest uppercase shadow-[0_0_14px_rgba(112,36,63,0.65)] cursor-pointer hover:bg-[#8F3555]"
                  >
                    <span>VIEW DETAILS</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex-grow">
                    <span className="text-[10px] font-mono text-[#B76E79] block mb-1 font-semibold uppercase tracking-wider">
                      {project.category}
                    </span>

                    <h4 
                      onClick={() => setSelectedProject(project)}
                      className="text-lg sm:text-xl font-serif font-bold uppercase tracking-tight text-[#F5F1F2] group-hover:text-[#B76E79] transition-colors mb-2.5 line-clamp-2 cursor-pointer"
                    >
                      {project.title}
                    </h4>

                    <p className="text-xs text-[#A99DA2] leading-relaxed mb-5 font-normal line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Tags & Bottom Action Row */}
                  <div className="mt-auto space-y-4 pt-4 border-t border-[#392630]">
                    <div className="flex flex-wrap gap-1.5 min-h-[26px] content-start">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono tracking-wider px-2.5 py-0.5 rounded-md bg-[#21151B]/90 border border-[#392630] text-[#E8DCE0] group-hover:border-[#8F3555]/50 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#381322]/70 border border-[#70243F]/50 text-[#B76E79] font-semibold">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>

                    {(project.githubUrl || project.liveDemoUrl) && (
                      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 pt-1">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-w-[132px] min-h-[40px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[#1A171A] hover:bg-[#221B20] border border-[#D4CED2]/30 hover:border-[#E8DCE0]/55 text-[#F5F1F2] font-mono font-bold text-[11px] tracking-[0.11em] uppercase whitespace-nowrap transition-all duration-300 shadow-[0_6px_14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(232,220,224,0.14)] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(0,0,0,0.6),0_4px_12px_rgba(112,36,63,0.28)]"
                            data-cursor="link"
                            aria-label={`View ${project.title} source code on GitHub`}
                          >
                            <GithubIcon size={14} className="text-[#E8DCE0] shrink-0" />
                            <span>VIEW CODE</span>
                          </a>
                        )}

                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 min-w-[132px] min-h-[40px] inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-b from-[#70243F] to-[#4B1629] hover:from-[#7F2948] hover:to-[#581A31] border border-[#B76E79]/45 hover:border-[#E8DCE0]/45 text-[#E8DCE0] hover:text-[#F5F1F2] font-mono font-bold text-[11px] tracking-[0.11em] uppercase whitespace-nowrap transition-all duration-300 shadow-[0_6px_14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(232,220,224,0.18)] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(0,0,0,0.6),0_4px_14px_rgba(112,36,63,0.34)]"
                            data-cursor="link"
                            aria-label={`Open ${project.title} live deployment`}
                          >
                            <span>LIVE DEMO</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card3D>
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
