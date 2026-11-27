import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle, Terminal } from 'lucide-react';

const Manifesto = () => {
  return (
    <section className="relative pt-12 sm:pt-[50px] pb-16 sm:pb-20 bg-[#141B2D] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none">
      {/* Background Radial Glow */}
      <div 
        aria-hidden="true" 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(255, 99, 78, 0.25) 0%, transparent 80%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Top Header & Display Title */}
        <div className="relative text-center mb-12 sm:mb-16 select-none">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FF634E]" />
            <span className="text-[10px] sm:text-xs font-mono tracking-widest text-[#FF634E] uppercase font-bold">
              THE ENGINEERING MINDSET • EDITORIAL DIGITAL STUDIO
            </span>
          </div>

          <h2 
            className="text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-serif font-black uppercase tracking-tighter leading-none text-[#F4F1EA]"
          >
            MAHA MANISHA
          </h2>

          <p className="mt-4 text-xs sm:text-sm font-serif tracking-[0.35em] uppercase text-[#A8B0BF] font-semibold">
            SOFTWARE CRAFTSMANSHIP • ARCHITECTURAL CLARITY • DISTRIBUTED RESILIENCE
          </p>
        </div>

        {/* 2-Column Philosophy & Rigor Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Manifesto Quote */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="border-l-2 border-[#FF634E] pl-6 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
                Systems are chaotic until structured with intention.
              </h3>
              <p className="text-sm sm:text-base text-[#A8B0BF] leading-relaxed font-normal">
                Whether deploying WebSocket incident streams, tuning relational schemas in PostgreSQL, or configuring microservice security in Spring Boot, I treat software engineering like precision craftsmanship.
              </p>
              <p className="text-sm sm:text-base text-[#A8B0BF] leading-relaxed font-normal">
                I prioritize clarity over unnecessary complexity, building platforms that scale under load while remaining delightful to maintain and evolve.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Key Principles */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="p-6 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-300 space-y-3 shadow-[0_15px_35px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#FF634E] font-bold">01 / ARCHITECTURE</span>
                <CheckCircle className="w-4 h-4 text-[#FF634E]" />
              </div>
              <h4 className="text-base font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
                ENGINEERING RIGOR
              </h4>
              <p className="text-xs text-[#A8B0BF] leading-relaxed font-normal">
                Strict API contracts, defensive input sanitization, normalized data structures, and deterministic state flows.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-300 space-y-3 shadow-[0_15px_35px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#FF634E] font-bold">02 / RESILIENCE</span>
                <CheckCircle className="w-4 h-4 text-[#FF9A80]" />
              </div>
              <h4 className="text-base font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
                ZERO COMPROMISE
              </h4>
              <p className="text-xs text-[#A8B0BF] leading-relaxed font-normal">
                Fault-tolerant fallbacks, sub-30ms real-time latency targets, and robust exception boundaries across microservices.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-300 space-y-3 shadow-[0_15px_35px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#FF634E] font-bold">03 / PERFORMANCE</span>
                <CheckCircle className="w-4 h-4 text-[#FF634E]" />
              </div>
              <h4 className="text-base font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
                EFFICIENCY FIRST
              </h4>
              <p className="text-xs text-[#A8B0BF] leading-relaxed font-normal">
                Low memory footprint, edge video inference optimization with OpenCV, and rapid database indexing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-all duration-300 space-y-3 shadow-[0_15px_35px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#FF634E] font-bold">04 / CRAFTSMANSHIP</span>
                <CheckCircle className="w-4 h-4 text-[#FF9A80]" />
              </div>
              <h4 className="text-base font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
                EDITORIAL CLARITY
              </h4>
              <p className="text-xs text-[#A8B0BF] leading-relaxed font-normal">
                Bridging backend engineering rigor with clean architectural aesthetics and responsive client interactions.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Manifesto;
