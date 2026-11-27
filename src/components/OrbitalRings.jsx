import React from 'react';
import { motion, useTransform, useMotionValue } from 'framer-motion';
import {
  ReactIcon,
  NodeIcon,
  JavaIcon,
  PythonIcon,
  SpringIcon,
  MongoIcon,
  GitHubBadgeIcon,
  AIMLIcon
} from './TechIcons';

const techPills = [
  { name: 'React.js', icon: <ReactIcon size={14} />, x: '-42%', y: '-36%', depth: 35 },
  { name: 'Node.js', icon: <NodeIcon size={14} />, x: '-52%', y: '2%', depth: 40 },
  { name: 'Java', icon: <JavaIcon size={14} />, x: '-44%', y: '40%', depth: 30 },
  { name: 'Python', icon: <PythonIcon size={14} />, x: '-16%', y: '52%', depth: 25 },
  { name: 'Spring Boot', icon: <SpringIcon size={14} />, x: '42%', y: '-34%', depth: 35 },
  { name: 'MongoDB', icon: <MongoIcon size={14} />, x: '52%', y: '5%', depth: 40 },
  { name: 'GitHub', icon: <GitHubBadgeIcon size={14} />, x: '44%', y: '42%', depth: 30 },
  { name: 'AI / ML', icon: <AIMLIcon size={14} />, x: '16%', y: '-52%', depth: 25 }
];

// Atmospheric floating light particles with varying depths and speeds
const ambientParticles = [
  { x: '-34%', y: '-42%', size: 3, color: '#FF634E', duration: 4.8, delay: 0.2 },
  { x: '36%', y: '-38%', size: 2.5, color: '#FF9A80', duration: 5.4, delay: 0.8 },
  { x: '-46%', y: '-10%', size: 3.5, color: '#FF634E', duration: 6.2, delay: 1.2 },
  { x: '48%', y: '-14%', size: 2, color: '#F4F1EA', duration: 4.5, delay: 1.6 },
  { x: '-38%', y: '24%', size: 2.5, color: '#FF9A80', duration: 5.8, delay: 0.5 },
  { x: '42%', y: '28%', size: 3, color: '#FF634E', duration: 5.1, delay: 2.1 },
  { x: '-22%', y: '46%', size: 2, color: '#F4F1EA', duration: 6.0, delay: 1.4 },
  { x: '26%', y: '48%', size: 3.5, color: '#FF634E', duration: 4.9, delay: 0.9 },
  { x: '-16%', y: '-52%', size: 2.5, color: '#FF9A80', duration: 5.5, delay: 2.5 },
  { x: '14%', y: '-48%', size: 3, color: '#FF634E', duration: 5.2, delay: 1.9 },
  { x: '-52%', y: '12%', size: 2, color: '#F4F1EA', duration: 4.7, delay: 0.3 },
  { x: '52%', y: '10%', size: 2.5, color: '#FF9A80', duration: 5.9, delay: 1.1 },
  { x: '-28%', y: '18%', size: 2, color: '#FF634E', duration: 5.3, delay: 2.8 },
  { x: '30%', y: '-22%', size: 2.5, color: '#FF9A80', duration: 6.4, delay: 1.7 }
];

const OrbitalRings = ({ springX, springY }) => {
  const fallbackMotion = useMotionValue(0);
  const activeX = springX || fallbackMotion;
  const activeY = springY || fallbackMotion;

  // Gentle inverse parallax for soft ambient spotlight
  const glowX = useTransform(activeX, [-1, 1], [15, -15]);
  const glowY = useTransform(activeY, [-1, 1], [12, -12]);

  // Subtle parallax for orbital system
  const orbitX = useTransform(activeX, [-1, 1], [-8, 8]);
  const orbitY = useTransform(activeY, [-1, 1], [-6, 6]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 overflow-visible select-none">
      
      {/* 1. Cinematic Soft Spotlight Behind Portrait */}
      {/* Intense Core Spotlight Cone */}
      <motion.div
        animate={{ 
          scale: [0.97, 1.05, 0.97],
          opacity: [0.70, 0.92, 0.70]
        }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute w-[300px] sm:w-[380px] md:w-[440px] lg:w-[490px] h-[300px] sm:h-[380px] md:h-[440px] lg:h-[490px] rounded-full pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          background: 'radial-gradient(ellipse at 50% 45%, rgba(255, 99, 78, 0.40) 0%, rgba(255, 154, 128, 0.20) 38%, rgba(20, 27, 45, 0) 72%)',
          filter: 'blur(45px)',
          transform: 'translateZ(-45px)'
        }}
      />

      {/* Atmospheric Secondary Ambient Halo */}
      <motion.div
        animate={{ 
          scale: [1.02, 0.96, 1.02],
          opacity: [0.35, 0.55, 0.35]
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute w-[400px] sm:w-[500px] md:w-[580px] lg:w-[650px] h-[400px] sm:h-[500px] md:h-[580px] lg:h-[650px] rounded-full pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          background: 'radial-gradient(circle, rgba(255, 154, 128, 0.18) 0%, rgba(16, 21, 37, 0.12) 50%, transparent 75%)',
          filter: 'blur(75px)',
          transform: 'translateZ(-50px)'
        }}
      />

      {/* 2. Concentric Orbital Ring 1: Inner Glowing Dashed Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 42, ease: "linear" }}
        className="absolute w-[350px] sm:w-[400px] md:w-[440px] lg:w-[480px] h-[350px] sm:h-[400px] md:h-[440px] lg:h-[480px] rounded-full border border-dashed border-[#FF634E]/45 pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-25px)',
          boxShadow: '0 0 22px rgba(255, 99, 78, 0.15)'
        }}
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#FF634E] shadow-[0_0_12px_#FF634E,0_0_24px_rgba(255,99,78,0.8)]" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FF9A80] shadow-[0_0_8px_#FF9A80,0_0_16px_rgba(255,154,128,0.7)]" />
      </motion.div>

      {/* 3. Concentric Orbital Ring 2: Middle Counter-Rotating Hairline Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 36, ease: "linear" }}
        className="absolute w-[420px] sm:w-[480px] md:w-[530px] lg:w-[580px] h-[420px] sm:h-[480px] md:h-[530px] lg:h-[580px] rounded-full border border-[rgba(255,255,255,0.14)] pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-20px)',
          boxShadow: '0 0 28px rgba(255, 99, 78, 0.10)'
        }}
      >
        <span className="absolute top-1/4 -right-1.5 w-2.5 h-2.5 rounded-full bg-[#FF634E] shadow-[0_0_10px_#FF634E,0_0_20px_rgba(255,99,78,0.6)]" />
        <span className="absolute bottom-1/4 -left-1.5 w-2.5 h-2.5 rounded-full bg-[#F4F1EA] shadow-[0_0_8px_rgba(244,241,234,0.8)]" />
      </motion.div>

      {/* 4. Concentric Orbital Ring 3: Outer Fine Trajectory */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 65, ease: "linear" }}
        className="hidden sm:block absolute w-[490px] md:w-[560px] lg:w-[620px] h-[490px] md:h-[560px] lg:h-[620px] rounded-full border border-[rgba(255,255,255,0.08)] pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-15px)'
        }}
      >
        <span className="absolute top-1/3 -left-1 w-2 h-2 rounded-full bg-[#A8B0BF]" />
        <span className="absolute bottom-1/3 -right-1 w-2.5 h-2.5 rounded-full bg-[#FF634E] shadow-[0_0_10px_#FF634E]" />
      </motion.div>

      {/* 5. Concentric Orbital Ring 4: Ambient Wide Horizon Arc */}
      <div 
        className="hidden md:block absolute w-[560px] lg:w-[680px] h-[560px] lg:h-[680px] rounded-full border border-[rgba(255,99,78,0.10)] pointer-events-none"
        style={{
          transform: 'rotateX(68deg) translateZ(-35px)',
          boxShadow: 'inset 0 0 30px rgba(255, 99, 78, 0.05)'
        }}
      />

      {/* 6. Subtle Floating Light Particles (Atmospheric Embers) */}
      <div className="absolute inset-0 pointer-events-none">
        {ambientParticles.map((pt, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-8, 8, -8],
              x: [-4, 4, -4],
              opacity: [0.35, 0.85, 0.35],
              scale: [0.85, 1.25, 0.85]
            }}
            transition={{
              repeat: Infinity,
              duration: pt.duration,
              delay: pt.delay,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 rounded-full pointer-events-none"
            style={{
              width: pt.size,
              height: pt.size,
              backgroundColor: pt.color,
              boxShadow: `0 0 10px ${pt.color}, 0 0 20px ${pt.color}`,
              transform: `translate(calc(-50% + ${pt.x}), calc(-50% + ${pt.y})) translateZ(30px)`
            }}
          />
        ))}
      </div>

      {/* 7. Premium Illuminated Portrait Platform & Realistic Floor Reflection */}
      <div 
        className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 w-[300px] sm:w-[380px] md:w-[420px] h-20 pointer-events-none"
        style={{
          transform: 'rotateX(76deg) translateZ(-10px)',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Soft Volumetric Floor Light Pool / Ground Bounce */}
        <div className="absolute inset-x-2 -inset-y-4 rounded-full bg-gradient-to-r from-[#FF634E]/25 via-[#FF9A80]/30 to-[#FF634E]/25 blur-2xl animate-pulse" />
        
        {/* Outer Metallic Bevel Ring */}
        <div className="w-full h-full rounded-full p-[2px] bg-gradient-to-r from-[#FF634E]/45 via-[rgba(255,255,255,0.25)] to-[#FF634E]/45 shadow-[0_15px_45px_rgba(0,0,0,0.85),0_0_25px_rgba(255,99,78,0.25)]">
          {/* Inner Smoked Glass Turntable Disc */}
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1A233A]/90 via-[#101525]/95 to-[#161F33]/90 backdrop-blur-xl border border-[rgba(255,255,255,0.15)] flex items-center justify-center relative overflow-hidden">
            {/* Concentric Precision Etched Track */}
            <div className="w-[82%] h-[82%] rounded-full border border-[rgba(255,99,78,0.22)]" />
            <div className="w-[60%] h-[60%] rounded-full border border-dashed border-[rgba(255,255,255,0.10)]" />
            
            {/* Specular Platform Edge Sheen */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[rgba(255,255,255,0.08)] to-transparent" />
          </div>
        </div>

        {/* Realistic Ground Mirror Reflection Under Feet */}
        <div 
          className="floor-reflection absolute -bottom-6 left-1/2 -translate-x-1/2 w-[220px] sm:w-[280px] h-12 bg-gradient-to-b from-[#FF634E]/30 to-transparent blur-md rounded-full pointer-events-none" 
        />
      </div>

      {/* 8. Orbital Technology Badges with Glossy Glass Bevel */}
      <div className="hidden md:block absolute inset-0 pointer-events-none overflow-visible">
        {techPills.map((pill, idx) => (
          <motion.div
            key={pill.name}
            animate={{
              y: [0, -5, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 4.5 + idx * 0.4,
              delay: idx * 0.25,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 pointer-events-auto"
            style={{
              transform: `translate(calc(-50% + ${pill.x}), calc(-50% + ${pill.y})) translateZ(${pill.depth}px)`,
              transformStyle: 'preserve-3d'
            }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-br from-[#1A233A]/85 via-[#101525]/85 to-[#161F33]/85 backdrop-blur-md border border-[rgba(255,99,78,0.25)] shadow-[0_10px_25px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.15)] hover:border-[#FF634E] hover:shadow-[0_0_20px_rgba(255,99,78,0.4),inset_0_1px_1px_rgba(255,255,255,0.28)] transition-all duration-300">
              <span className="text-[#FF634E]">{pill.icon}</span>
              <span className="text-[10px] font-mono font-bold tracking-wider text-[#F4F1EA] uppercase whitespace-nowrap">
                {pill.name}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default OrbitalRings;