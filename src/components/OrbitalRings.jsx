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
  { name: 'React.js', icon: <ReactIcon size={14} />, x: '-42%', y: '-36%', depth: 40 },
  { name: 'Node.js', icon: <NodeIcon size={14} />, x: '-52%', y: '2%', depth: 45 },
  { name: 'Java', icon: <JavaIcon size={14} />, x: '-44%', y: '40%', depth: 35 },
  { name: 'Python', icon: <PythonIcon size={14} />, x: '-16%', y: '52%', depth: 30 },
  { name: 'Spring Boot', icon: <SpringIcon size={14} />, x: '42%', y: '-34%', depth: 40 },
  { name: 'MongoDB', icon: <MongoIcon size={14} />, x: '52%', y: '5%', depth: 45 },
  { name: 'GitHub', icon: <GitHubBadgeIcon size={14} />, x: '44%', y: '42%', depth: 35 },
  { name: 'AI / ML', icon: <AIMLIcon size={14} />, x: '16%', y: '-52%', depth: 30 }
];

// Atmospheric floating light particles with varying depths and speeds
const ambientParticles = [
  { x: '-34%', y: '-42%', size: 3, color: '#FF634E', duration: 4.8, delay: 0.2, z: 40 },
  { x: '36%', y: '-38%', size: 2.5, color: '#FF9A80', duration: 5.4, delay: 0.8, z: 25 },
  { x: '-46%', y: '-10%', size: 3.5, color: '#FF634E', duration: 6.2, delay: 1.2, z: 50 },
  { x: '48%', y: '-14%', size: 2, color: '#F4F1EA', duration: 4.5, delay: 1.6, z: 20 },
  { x: '-38%', y: '24%', size: 2.5, color: '#FF9A80', duration: 5.8, delay: 0.5, z: 35 },
  { x: '42%', y: '28%', size: 3, color: '#FF634E', duration: 5.1, delay: 2.1, z: 45 },
  { x: '-22%', y: '46%', size: 2, color: '#F4F1EA', duration: 6.0, delay: 1.4, z: 15 },
  { x: '26%', y: '48%', size: 3.5, color: '#FF634E', duration: 4.9, delay: 0.9, z: 40 },
  { x: '-16%', y: '-52%', size: 2.5, color: '#FF9A80', duration: 5.5, delay: 2.5, z: 30 },
  { x: '14%', y: '-48%', size: 3, color: '#FF634E', duration: 5.2, delay: 1.9, z: 35 },
  { x: '-52%', y: '12%', size: 2, color: '#F4F1EA', duration: 4.7, delay: 0.3, z: 20 },
  { x: '52%', y: '10%', size: 2.5, color: '#FF9A80', duration: 5.9, delay: 1.1, z: 25 },
  { x: '-28%', y: '18%', size: 2, color: '#FF634E', duration: 5.3, delay: 2.8, z: 30 },
  { x: '30%', y: '-22%', size: 2.5, color: '#FF9A80', duration: 6.4, delay: 1.7, z: 45 }
];

const OrbitalRings = ({ springX, springY }) => {
  const fallbackMotion = useMotionValue(0);
  const activeX = springX || fallbackMotion;
  const activeY = springY || fallbackMotion;

  // Gentle inverse parallax for soft ambient spotlight & halo
  const glowX = useTransform(activeX, [-1, 1], [18, -18]);
  const glowY = useTransform(activeY, [-1, 1], [14, -14]);

  // Subtle parallax for orbital system
  const orbitX = useTransform(activeX, [-1, 1], [-10, 10]);
  const orbitY = useTransform(activeY, [-1, 1], [-8, 8]);

  // Responsive cursor lighting for platform & ground bounce reflection
  const platformShiftX = useTransform(activeX, [-1, 1], [-22, 22]);
  const platformShiftY = useTransform(activeY, [-1, 1], [-8, 8]);
  const platformTilt = useTransform(activeX, [-1, 1], [-4, 4]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 overflow-visible select-none">
      
      {/* 1. Cinematic Soft Volumetric Spotlight Behind Portrait */}
      {/* Intense Core Spotlight Cone */}
      <motion.div
        animate={{ 
          scale: [0.97, 1.05, 0.97],
          opacity: [0.72, 0.95, 0.72]
        }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute w-[320px] sm:w-[400px] md:w-[460px] lg:w-[510px] h-[320px] sm:h-[400px] md:h-[460px] lg:h-[510px] rounded-full pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          background: 'radial-gradient(ellipse at 50% 45%, rgba(255, 99, 78, 0.44) 0%, rgba(255, 154, 128, 0.22) 36%, rgba(20, 27, 45, 0) 72%)',
          filter: 'blur(45px)',
          transform: 'translateZ(-45px)'
        }}
      />

      {/* Atmospheric Secondary Ambient Halo */}
      <motion.div
        animate={{ 
          scale: [1.02, 0.96, 1.02],
          opacity: [0.38, 0.60, 0.38]
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute w-[420px] sm:w-[520px] md:w-[600px] lg:w-[680px] h-[420px] sm:h-[520px] md:h-[600px] lg:h-[680px] rounded-full pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          background: 'radial-gradient(circle, rgba(255, 154, 128, 0.22) 0%, rgba(16, 21, 37, 0.15) 50%, transparent 75%)',
          filter: 'blur(80px)',
          transform: 'translateZ(-55px)'
        }}
      />

      {/* 2. Concentric 3D Orbital Ring 1: Inner Glowing Dashed Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
        className="absolute w-[350px] sm:w-[400px] md:w-[440px] lg:w-[480px] h-[350px] sm:h-[400px] md:h-[440px] lg:h-[480px] rounded-full border border-dashed border-[#FF634E]/50 pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-25px) rotateX(15deg)',
          boxShadow: '0 0 25px rgba(255, 99, 78, 0.18)'
        }}
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#FF634E] shadow-[0_0_14px_#FF634E,0_0_28px_rgba(255,99,78,0.9)]" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FF9A80] shadow-[0_0_10px_#FF9A80,0_0_20px_rgba(255,154,128,0.8)]" />
      </motion.div>

      {/* 3. Concentric 3D Orbital Ring 2: Counter-Rotating Hairline Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 34, ease: "linear" }}
        className="absolute w-[420px] sm:w-[480px] md:w-[530px] lg:w-[580px] h-[420px] sm:h-[480px] md:h-[530px] lg:h-[580px] rounded-full border border-[rgba(255,255,255,0.16)] pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-20px) rotateY(-12deg)',
          boxShadow: '0 0 30px rgba(255, 99, 78, 0.12)'
        }}
      >
        <span className="absolute top-1/4 -right-1.5 w-3 h-3 rounded-full bg-[#FF634E] shadow-[0_0_12px_#FF634E,0_0_22px_rgba(255,99,78,0.7)]" />
        <span className="absolute bottom-1/4 -left-1.5 w-2.5 h-2.5 rounded-full bg-[#F4F1EA] shadow-[0_0_10px_rgba(244,241,234,0.9)]" />
      </motion.div>

      {/* 4. Concentric 3D Orbital Ring 3: Outer Fine Trajectory */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        className="hidden sm:block absolute w-[490px] md:w-[560px] lg:w-[620px] h-[490px] md:h-[560px] lg:h-[620px] rounded-full border border-[rgba(255,255,255,0.10)] pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-15px) rotateX(-10deg)'
        }}
      >
        <span className="absolute top-1/3 -left-1 w-2.5 h-2.5 rounded-full bg-[#A8B0BF] shadow-[0_0_6px_#A8B0BF]" />
        <span className="absolute bottom-1/3 -right-1 w-3 h-3 rounded-full bg-[#FF634E] shadow-[0_0_12px_#FF634E]" />
      </motion.div>

      {/* 5. Concentric 3D Orbital Ring 4: Ambient Wide Horizon Arc */}
      <div 
        className="hidden md:block absolute w-[580px] lg:w-[700px] h-[580px] lg:h-[700px] rounded-full border border-[rgba(255,99,78,0.14)] pointer-events-none"
        style={{
          transform: 'rotateX(70deg) translateZ(-35px)',
          boxShadow: 'inset 0 0 35px rgba(255, 99, 78, 0.08), 0 0 45px rgba(255, 99, 78, 0.06)'
        }}
      />

      {/* 6. Subtle Floating Light Particles (Atmospheric Embers) with 3D Depth */}
      <div className="absolute inset-0 pointer-events-none">
        {ambientParticles.map((pt, i) => (
          <motion.div
            key={i}
            animate={{
              y: [-9, 9, -9],
              x: [-5, 5, -5],
              opacity: [0.35, 0.90, 0.35],
              scale: [0.85, 1.30, 0.85]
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
              boxShadow: `0 0 10px ${pt.color}, 0 0 22px ${pt.color}`,
              transform: `translate(calc(-50% + ${pt.x}), calc(-50% + ${pt.y})) translateZ(${pt.z}px)`
            }}
          />
        ))}
      </div>

      {/* 7. Realistic Illuminated 3D Platform & Interactive Floor Reflection */}
      <div 
        className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 w-[320px] sm:w-[400px] md:w-[450px] h-24 pointer-events-none"
        style={{
          transform: 'rotateX(75deg) translateZ(-5px)',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Soft Volumetric Floor Light Pool responding to mouse cursor */}
        <motion.div 
          style={{ x: platformShiftX, y: platformShiftY, rotateZ: platformTilt }}
          className="absolute inset-x-0 -inset-y-6 rounded-full bg-gradient-to-r from-[#FF634E]/30 via-[#FF9A80]/40 to-[#FF634E]/30 blur-2xl animate-pulse" 
        />
        
        {/* Multi-Tier Metallic Beveled Chassis Ring */}
        <div className="w-full h-full rounded-full p-[2.5px] bg-gradient-to-r from-[#FF634E]/60 via-[rgba(255,255,255,0.35)] to-[#FF634E]/60 shadow-[0_20px_55px_rgba(0,0,0,0.9),0_0_35px_rgba(255,99,78,0.35)]">
          {/* Inner Smoked Mirror Turntable Disc */}
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#1A233A]/95 via-[#101525]/98 to-[#161F33]/95 backdrop-blur-2xl border border-[rgba(255,255,255,0.18)] flex items-center justify-center relative overflow-hidden">
            {/* Concentric Precision Laser Etched Tracks */}
            <div className="w-[84%] h-[84%] rounded-full border border-[rgba(255,99,78,0.30)] shadow-[0_0_10px_rgba(255,99,78,0.2)]" />
            <div className="w-[64%] h-[64%] rounded-full border border-dashed border-[rgba(255,255,255,0.15)]" />
            <div className="w-[42%] h-[42%] rounded-full border border-[rgba(255,99,78,0.20)] flex items-center justify-center">
              {/* Center Pulsating Core Beacon */}
              <div className="w-3.5 h-3.5 rounded-full bg-[#FF634E] shadow-[0_0_12px_#FF634E,0_0_24px_rgba(255,99,78,0.8)] animate-pulse" />
            </div>
            
            {/* Specular Platform Edge Sheen */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[rgba(255,255,255,0.10)] to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Realistic Inverted Ground Mirror Reflection Under Feet that tracks cursor */}
        <motion.div 
          style={{ x: platformShiftX }}
          className="floor-reflection absolute -bottom-8 left-1/2 -translate-x-1/2 w-[240px] sm:w-[320px] h-16 bg-gradient-to-b from-[#FF634E]/35 to-transparent blur-lg rounded-full pointer-events-none" 
        />
      </div>

      {/* 8. Orbital Technology Badges with 3D Depth & Specular Glass Bevel */}
      <div className="hidden md:block absolute inset-0 pointer-events-none overflow-visible">
        {techPills.map((pill, idx) => (
          <motion.div
            key={pill.name}
            animate={{
              y: [0, -6, 0]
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
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-br from-[#1A233A]/90 via-[#101525]/90 to-[#161F33]/90 backdrop-blur-xl border border-[rgba(255,99,78,0.30)] shadow-[0_12px_28px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.20)] hover:border-[#FF634E] hover:shadow-[0_0_25px_rgba(255,99,78,0.5),inset_0_1px_1px_rgba(255,255,255,0.35)] transition-all duration-300">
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