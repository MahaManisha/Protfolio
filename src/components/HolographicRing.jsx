import React from 'react';
import { motion, useTransform, useMotionValue } from 'framer-motion';

const HolographicRing = ({ springX, springY }) => {
  const fallbackMotion = useMotionValue(0);
  const activeX = springX || fallbackMotion;
  const activeY = springY || fallbackMotion;

  const haloX = useTransform(activeX, [-1, 1], [14, -14]);
  const haloY = useTransform(activeY, [-1, 1], [10, -10]);

  const ringParallaxX = useTransform(activeX, [-1, 1], [-5, 5]);
  const ringParallaxY = useTransform(activeY, [-1, 1], [-3, 3]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 overflow-visible">
      {/* 1. Volumetric Coral Ambient Halo */}
      <motion.div
        animate={{
          scale: [0.96, 1.04, 0.96],
          opacity: [0.4, 0.65, 0.4]
        }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-10 sm:top-14 w-[340px] sm:w-[400px] md:w-[460px] h-[340px] sm:h-[400px] md:h-[460px] rounded-full pointer-events-none"
        style={{
          x: haloX,
          y: haloY,
          background: 'radial-gradient(circle, rgba(255, 99, 78, 0.35) 0%, rgba(20, 27, 45, 0.4) 50%, transparent 75%)',
          filter: 'blur(55px)',
          transform: 'translateZ(-50px)'
        }}
      />

      {/* 2. Soft Central Spotlight */}
      <div
        className="absolute top-14 sm:top-18 w-[250px] sm:w-[300px] h-[250px] sm:h-[300px] rounded-full pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(255, 154, 128, 0.3) 0%, rgba(28, 38, 57, 0.3) 45%, transparent 70%)',
          filter: 'blur(35px)',
          transform: 'translateZ(-35px)'
        }}
      />

      {/* 3. Primary 3D Tilted Coral Orbital Ring */}
      <motion.div
        animate={{ rotateZ: 360 }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        className="absolute top-14 sm:top-20 w-[360px] sm:w-[420px] md:w-[460px] lg:w-[490px] h-[360px] sm:h-[420px] md:h-[460px] lg:h-[490px] rounded-full border border-dashed border-[#FF634E]/30 pointer-events-none"
        style={{
          x: ringParallaxX,
          y: ringParallaxY,
          transform: 'rotateX(66deg) rotateY(16deg) translateZ(-25px)',
        }}
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FF634E] shadow-[0_0_10px_#FF634E]" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#F4F1EA]" />
        <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF9A80]" />
      </motion.div>

      {/* 4. Secondary Counter-Rotating Orbital Ring */}
      <motion.div
        animate={{ rotateZ: -360 }}
        transition={{ repeat: Infinity, duration: 32, ease: "linear" }}
        className="absolute top-20 sm:top-28 w-[320px] sm:w-[370px] md:w-[410px] lg:w-[440px] h-[320px] sm:h-[370px] md:h-[410px] lg:h-[440px] rounded-full border border-[rgba(255,255,255,0.12)] pointer-events-none"
        style={{
          x: ringParallaxX,
          y: ringParallaxY,
          transform: 'rotateX(60deg) rotateY(-22deg) translateZ(-20px)',
        }}
      >
        <span className="absolute top-1/4 -right-1 w-2.5 h-2.5 rounded-full bg-[#FF634E]" />
        <span className="absolute bottom-1/4 -left-1 w-2 h-2 rounded-full bg-[#FF9A80]" />
      </motion.div>

      {/* 5. Minimalist Dark Glass Pedestal */}
      <div
        className="absolute -bottom-6 sm:-bottom-8 left-1/2 -translate-x-1/2 w-[280px] sm:w-[340px] md:w-[380px] h-20 pointer-events-none"
        style={{
          transform: 'rotateX(75deg) translateZ(-15px)',
          transformStyle: 'preserve-3d'
        }}
      >
        <div className="absolute inset-0 rounded-full bg-black/40 blur-md" />
        <div
          className="w-full h-full rounded-full border border-[rgba(255,255,255,0.12)] bg-[#1C2639]/70 backdrop-blur-md"
          style={{
            boxShadow: '0 8px 30px rgba(0,0,0,0.45)'
          }}
        />
      </div>
    </div>
  );
};

export default HolographicRing;
