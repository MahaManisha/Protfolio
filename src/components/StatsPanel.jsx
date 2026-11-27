import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, GraduationCap, Briefcase, Award } from 'lucide-react';

const StatsPanel = () => {
  const stats = [
    {
      label: "Verified Systems",
      value: "6+",
      sub: "Production & Edge AI",
      icon: <FolderGit2 className="w-5 h-5 text-[#FF634E]" />,
    },
    {
      label: "Academic CGPA",
      value: "8.36",
      sub: "National Eng. College",
      icon: <GraduationCap className="w-5 h-5 text-[#FF9A80]" />,
    },
    {
      label: "Industry Roles",
      value: "3+",
      sub: "Fiverr & Campus Lead",
      icon: <Briefcase className="w-5 h-5 text-[#FF634E]" />,
    },
    {
      label: "Credentials",
      value: "20+",
      sub: "NPTEL Star & Cloud",
      icon: <Award className="w-5 h-5 text-[#FF9A80]" />,
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 mt-8">
      <div className="relative rounded-2xl bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] backdrop-blur-xl p-6 sm:p-8 shadow-[0_15px_35px_rgba(0,0,0,0.4)] overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center p-3 rounded-xl bg-[#101525]/70 border border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/50 transition-all"
            >
              <div className="p-2 rounded-lg bg-[#1C2639] border border-[rgba(255,255,255,0.12)] mb-2 shadow-inner">
                {stat.icon}
              </div>
              <div className="text-3xl sm:text-4xl font-serif font-black text-[#F4F1EA]">
                {stat.value}
              </div>
              <div className="text-xs font-mono font-bold tracking-wider text-[#F4F1EA] uppercase mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] font-mono text-[#A8B0BF] mt-0.5">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
