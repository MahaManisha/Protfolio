import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "Software Engineering Intern — Enterprise Systems",
      company: "Infosys Springboard",
      period: "2026",
      badge: "ENTERPRISE INTERNSHIP",
      link: "https://github.com/MahaManisha/Government-Subsidy-Grant-Disbursement-Tracking-System.git",
      description: "Engineered an enterprise-grade Government Subsidy & Grant Disbursement Tracking System with Spring Boot 3, Java 21, PostgreSQL, and Spring Security. Implemented multi-tier role routing, automated eligibility calculations, and anti-fraud disbursement controls.",
      highlights: [
        "Designed secure RESTful services in Spring Boot with Spring Security JWT authentication and role-based access control.",
        "Implemented PostgreSQL relational persistence with Spring Data JPA and Hibernate transaction management.",
        "Prevented double-payment vulnerabilities with automated grant status verification and audit logging pipelines."
      ],
      skills: ["Spring Boot", "Java 21", "PostgreSQL", "Spring Security", "JWT", "REST APIs", "Hibernate"]
    },
    {
      role: "Machine Learning Project Trainee",
      company: "Gradious",
      period: "2024 — 2025",
      badge: "ML & DATA SCIENCE",
      link: "https://github.com/MahaManisha",
      description: "Implemented unsupervised cohort segmentation algorithms on a 3,000-record student performance dataset using Scikit-Learn, evaluating cluster validity and extracting actionable academic insights.",
      highlights: [
        "Implemented K-Means clustering with StandardScaler preprocessing, outlier handling, and missing-value imputation.",
        "Evaluated optimal cluster counts using the Elbow Method (inertia minimization) and Silhouette Analysis.",
        "Generated multi-dimensional cluster distributions and visual scatter plots with Matplotlib and Seaborn."
      ],
      skills: ["Python", "Scikit-Learn", "K-Means", "Pandas", "NumPy", "Data Preprocessing", "Matplotlib"]
    },
    {
      role: "Freelance Full Stack Developer",
      company: "Fiverr / Global Clients",
      period: "2024 — PRESENT",
      badge: "CLIENT DELIVERABLES",
      link: "https://www.fiverr.com/s/P2KwBXA",
      description: "Architecting and delivering full-stack web applications, RESTful APIs, and custom frontend systems for international clients. Focusing on clean code, responsive UX, and rapid turnaround.",
      highlights: [
        "Delivered responsive web interfaces using React, Tailwind CSS, and Node.js backend services.",
        "Engineered database schemas in MongoDB and MySQL with secure user authentication and API test coverage.",
        "Maintained 100% on-time milestone delivery with clear client communication and documented codebases."
      ],
      skills: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "REST APIs"]
    },
    {
      role: "Full-Stack Project Lead — Smart Incident Tracker",
      company: "National Engineering College",
      period: "2024 — 2025",
      badge: "CAMPUS PRODUCTION LEAD",
      link: "https://smart-incident-tracker.vercel.app/",
      description: "Spearheaded the technical architecture, development, and deployment of a real-time Incident Management platform with interactive service topologies and automated escalations.",
      highlights: [
        "Implemented interactive system dependency graphs using React Flow to trace multi-service cascading failures.",
        "Integrated Socket.io bi-directional messaging for instant SLA breach alerts and live team notification feeds.",
        "Deployed platform on Vercel with continuous integration testing and optimized rendering performance."
      ],
      skills: ["React Flow", "Socket.io", "Express.js", "MongoDB", "Tailwind CSS", "Vercel"]
    },
    {
      role: "Technical Committee Member",
      company: "Institution of Engineers (IE) Club • NEC",
      period: "2023 — PRESENT",
      badge: "CAMPUS LEADERSHIP",
      link: null,
      description: "Active contributor to technical events, hackathons, and coding workshops at National Engineering College.",
      highlights: [
        "Participated in weekly algorithmic problem-solving sessions and distributed system architecture reviews.",
        "Mentored junior engineering students in full-stack web fundamentals and Git version control workflows.",
        "Organized campus tech symposiums focusing on modern web stacks and emerging AI technologies."
      ],
      skills: ["System Design", "Peer Mentorship", "Git Workflows", "Algorithmic Analysis"]
    }
  ];

  return (
    <section 
      id="experience" 
      className="relative py-16 sm:py-20 bg-[#101525] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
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
            05 / CAREER TRACK &amp; ROLES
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
              PROFESSIONAL <span className="text-[#FF634E]">EXPERIENCE</span>
            </h3>
            <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-xl font-normal">
              Industry exposure spanning Infosys Springboard, Gradious Machine Learning, international freelance delivery, and campus production leadership.
            </p>
          </div>

          <div className="text-xs font-mono text-[#F4F1EA] flex items-center gap-2 bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] px-3.5 py-1.5 self-start md:self-auto rounded-full">
            <Briefcase className="w-3.5 h-3.5 text-[#FF634E]" />
            <span>5 VERIFIED ROLES &amp; INITIATIVES</span>
          </div>
        </motion.div>

        {/* Vertical Timeline Layout */}
        <div className="relative border-l-2 border-[rgba(255,255,255,0.12)] ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-10">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="relative group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-6 w-4 h-4 rounded-full bg-[#101525] border-2 border-[#FF634E] group-hover:bg-[#FF634E] transition-colors shadow-[0_0_8px_rgba(255,101,74,0.6)]" />

              {/* Experience Card */}
              <div className="p-8 sm:p-9 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] hover:bg-[#1C2639]/90 transition-all duration-300 relative overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.4)]">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  
                  {/* Left Meta Column */}
                  <div className="lg:col-span-4 space-y-2">
                    <span className="text-[10px] font-mono tracking-widest px-3 py-1 rounded-full bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF634E] uppercase font-bold inline-block">
                      {exp.badge}
                    </span>
                    <h4 className="text-xl sm:text-2xl font-serif font-bold uppercase tracking-tight text-[#F4F1EA] group-hover:text-[#FF634E] transition-colors">
                      {exp.role}
                    </h4>
                    <div className="flex items-center gap-2 text-sm text-[#A8B0BF] font-medium">
                      <span>{exp.company}</span>
                      {exp.link && (
                        <a 
                          href={exp.link} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-[#F4F1EA] hover:text-[#FF634E] transition-colors inline-flex items-center gap-0.5"
                          title="View Verified Link"
                        >
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <span className="text-xs font-mono text-[#FF634E] font-bold block pt-1">
                      {exp.period}
                    </span>
                  </div>

                  {/* Right Description & Responsibilities */}
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-sm text-[#F4F1EA] font-normal leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-[rgba(255,255,255,0.10)]">
                      {exp.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-[#A8B0BF] font-normal">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2 pt-3">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono px-2.5 py-1 rounded bg-[#101525] border border-[rgba(255,255,255,0.10)] text-[#F4F1EA] group-hover:border-[#FF634E]/40 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Experience;
