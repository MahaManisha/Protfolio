import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const Education = () => {
  return (
    <section 
      id="education" 
      className="relative py-16 sm:py-20 bg-[#141B2D] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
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
            06 / ACADEMIC FOUNDATION
          </span>
        </motion.div>

        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12"
        >
          <h3 className="text-4xl sm:text-6xl font-serif font-black uppercase tracking-tight text-[#F4F1EA]">
            FORMAL <span className="text-[#FF634E]">EDUCATION</span>
          </h3>
          <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-xl font-normal">
            Computer science fundamentals, software engineering, and algorithmic foundations.
          </p>
        </motion.div>

        {/* Main Education Showcase Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-8 sm:p-12 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-300 shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden mb-6"
        >
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#FF634E]" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#101525] border border-[rgba(255,255,255,0.12)] text-xs font-mono text-[#F4F1EA]">
                <GraduationCap className="w-4 h-4 text-[#FF634E]" />
                <span>UNDERGRADUATE DEGREE • 2023 — 2027</span>
              </div>

              <h4 className="text-2xl sm:text-4xl font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
                B.E. Computer Science and Engineering
              </h4>

              <p className="text-base text-[#FF634E] font-semibold">
                National Engineering College, Kovilpatti
              </p>

              <p className="text-sm text-[#A8B0BF] leading-relaxed font-normal max-w-2xl">
                Comprehensive curriculum covering Data Structures &amp; Algorithms, Object-Oriented Programming (Java, C++), Database Management Systems, Computer Networks, Operating Systems, and Distributed Computing.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
              <div className="p-6 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.10)]">
                <span className="text-[10px] font-mono text-[#A8B0BF] uppercase tracking-widest block mb-1">
                  CUMULATIVE PERFORMANCE
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-serif font-black text-[#F4F1EA]">8.36</span>
                  <span className="text-sm font-mono text-[#FF634E] font-bold">/ 10.0 CGPA</span>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.10)]">
                <span className="text-[10px] font-mono text-[#A8B0BF] uppercase tracking-widest block mb-1">
                  CURRENT STATUS
                </span>
                <span className="text-lg font-serif font-bold text-[#F4F1EA] uppercase block">
                  3rd Year CSE Undergraduate
                </span>
              </div>
            </div>

          </div>
        </motion.div>

        {/* Higher Secondary Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 sm:p-8 rounded-2xl bg-[#1C2639]/65 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <span className="text-[10px] font-mono text-[#A8B0BF] uppercase tracking-widest block mb-1">
              HIGHER SECONDARY (HSC) • 2021 — 2023
            </span>
            <h5 className="text-lg font-serif font-bold text-[#F4F1EA] uppercase">
              Maths &amp; Computer Science
            </h5>
            <p className="text-xs text-[#A8B0BF]">
              St. Ann's Matric Higher Secondary School, Panagudi
            </p>
          </div>

          <div className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] text-right">
            <span className="text-xs font-mono text-[#A8B0BF] block">ACADEMIC SCORE</span>
            <span className="text-xl font-serif font-bold text-[#FF634E]">87%</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Education;
