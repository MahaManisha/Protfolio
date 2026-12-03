import { motion, useTransform, useMotionValue, useReducedMotion } from 'framer-motion';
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
  { name: 'React.js', icon: <ReactIcon size={13} />, x: '-40%', y: '-35%', depth: 36 },
  { name: 'Node.js', icon: <NodeIcon size={13} />, x: '-49%', y: '2%', depth: 42 },
  { name: 'Java', icon: <JavaIcon size={13} />, x: '-41%', y: '38%', depth: 32 },
  { name: 'Python', icon: <PythonIcon size={13} />, x: '-16%', y: '49%', depth: 28 },
  { name: 'Spring Boot', icon: <SpringIcon size={13} />, x: '40%', y: '-33%', depth: 36 },
  { name: 'MongoDB', icon: <MongoIcon size={13} />, x: '49%', y: '4%', depth: 42 },
  { name: 'GitHub', icon: <GitHubBadgeIcon size={13} />, x: '42%', y: '39%', depth: 32 },
  { name: 'AI / ML', icon: <AIMLIcon size={13} />, x: '16%', y: '-49%', depth: 28 }
];

// Restrained dusty rose & champagne floating dust particles
const ambientParticles = [
  { x: '-34%', y: '-40%', size: 2.5, color: '#8F3555', duration: 5.2, delay: 0.2, z: 36 },
  { x: '36%', y: '-36%', size: 2, color: '#B76E79', duration: 5.8, delay: 0.8, z: 24 },
  { x: '-44%', y: '-10%', size: 2.5, color: '#8F3555', duration: 6.4, delay: 1.2, z: 42 },
  { x: '46%', y: '-14%', size: 2, color: '#E8DCE0', duration: 5.0, delay: 1.6, z: 20 },
  { x: '-36%', y: '24%', size: 2, color: '#B76E79', duration: 6.0, delay: 0.5, z: 32 },
  { x: '40%', y: '26%', size: 2.5, color: '#70243F', duration: 5.4, delay: 2.1, z: 40 },
  { x: '-20%', y: '44%', size: 2, color: '#E8DCE0', duration: 6.2, delay: 1.4, z: 16 },
  { x: '24%', y: '46%', size: 2.5, color: '#B76E79', duration: 5.3, delay: 0.9, z: 36 }
];

const OrbitalRings = ({ springX, springY }) => {
  const shouldReduceMotion = useReducedMotion();
  const fallbackMotion = useMotionValue(0);
  const activeX = springX || fallbackMotion;
  const activeY = springY || fallbackMotion;

  const glowX = useTransform(activeX, [-1, 1], [16, -16]);
  const glowY = useTransform(activeY, [-1, 1], [12, -12]);

  const orbitX = useTransform(activeX, [-1, 1], [-10, 10]);
  const orbitY = useTransform(activeY, [-1, 1], [-8, 8]);

  const platformShiftX = useTransform(activeX, [-1, 1], [-18, 18]);
  const platformShiftY = useTransform(activeY, [-1, 1], [-6, 6]);
  const platformTilt = useTransform(activeX, [-1, 1], [-3.5, 3.5]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10 overflow-visible select-none">
      
      {/* 1. Soft Deep Burgundy Volumetric Spotlight Behind Subject */}
      <motion.div
        animate={shouldReduceMotion ? {} : { scale: [0.98, 1.04, 0.98], opacity: [0.7, 0.92, 0.7] }}
        transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
        className="absolute w-[310px] sm:w-[390px] md:w-[450px] lg:w-[490px] h-[310px] sm:h-[390px] md:h-[450px] lg:h-[490px] rounded-full pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(112, 36, 63, 0.60) 0%, rgba(143, 53, 85, 0.28) 38%, rgba(8, 8, 8, 0) 74%)',
          filter: 'blur(46px)',
          transform: 'translateZ(-50px)'
        }}
      />

      {/* Secondary Restrained Dusty Rose Rim Bloom */}
      <motion.div
        animate={shouldReduceMotion ? {} : { scale: [1.02, 0.97, 1.02], opacity: [0.32, 0.52, 0.32] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="absolute w-[400px] sm:w-[500px] md:w-[580px] lg:w-[640px] h-[400px] sm:h-[500px] md:h-[580px] lg:h-[640px] rounded-full pointer-events-none"
        style={{
          x: glowX,
          y: glowY,
          background:
            'radial-gradient(circle, rgba(183, 110, 121, 0.16) 0%, rgba(56, 19, 34, 0.18) 50%, transparent 75%)',
          filter: 'blur(78px)',
          transform: 'translateZ(-60px)'
        }}
      />

      {/* 2. Luxury Orbital Ring 1 (Inner Dashed Wine Trajectory) */}
      <motion.div
        animate={shouldReduceMotion ? {} : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 48, ease: 'linear' }}
        className="absolute w-[330px] sm:w-[390px] md:w-[430px] lg:w-[470px] h-[330px] sm:h-[390px] md:h-[430px] lg:h-[470px] rounded-full border border-dashed border-[#8F3555]/50 pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-28px) rotateX(16deg)',
          boxShadow: '0 0 24px rgba(112, 36, 63, 0.22)'
        }}
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#8F3555] shadow-[0_0_12px_#8F3555]" />
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#B76E79] shadow-[0_0_10px_#B76E79]" />
      </motion.div>

      {/* 3. Luxury Orbital Ring 2 (Counter-Rotating Precision Hairline) */}
      <motion.div
        animate={shouldReduceMotion ? {} : { rotate: -360 }}
        transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
        className="absolute w-[400px] sm:w-[465px] md:w-[515px] lg:w-[565px] h-[400px] sm:h-[465px] md:h-[515px] lg:h-[565px] rounded-full border border-[#392630] pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-22px) rotateY(-12deg)',
          boxShadow: '0 0 28px rgba(112, 36, 63, 0.14)'
        }}
      >
        <span className="absolute top-1/4 -right-1 w-2.5 h-2.5 rounded-full bg-[#8F3555] shadow-[0_0_10px_#8F3555]" />
        <span className="absolute bottom-1/4 -left-1 w-2 h-2 rounded-full bg-[#E8DCE0] shadow-[0_0_8px_rgba(232,220,224,0.65)]" />
      </motion.div>

      {/* 4. Outer Horizon Ring */}
      <motion.div
        animate={shouldReduceMotion ? {} : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 68, ease: 'linear' }}
        className="hidden sm:block absolute w-[470px] md:w-[540px] lg:w-[600px] h-[470px] md:h-[540px] lg:h-[600px] rounded-full border border-[#392630]/55 pointer-events-none"
        style={{
          x: orbitX,
          y: orbitY,
          transform: 'translateZ(-16px) rotateX(-10deg)'
        }}
      >
        <span className="absolute top-1/3 -left-1 w-2 h-2 rounded-full bg-[#A99DA2]" />
        <span className="absolute bottom-1/3 -right-1 w-2.5 h-2.5 rounded-full bg-[#B76E79] shadow-[0_0_10px_#B76E79]" />
      </motion.div>

      {/* 5. Restrained Atmospheric Dust Particles */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 pointer-events-none">
          {ambientParticles.map((pt, i) => (
            <motion.div
              key={i}
              animate={{
                y: [-7, 7, -7],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{
                repeat: Infinity,
                duration: pt.duration,
                delay: pt.delay,
                ease: 'easeInOut'
              }}
              className="absolute top-1/2 left-1/2 rounded-full pointer-events-none"
              style={{
                width: pt.size,
                height: pt.size,
                backgroundColor: pt.color,
                boxShadow: `0 0 8px ${pt.color}`,
                transform: `translate(calc(-50% + ${pt.x}), calc(-50% + ${pt.y})) translateZ(${pt.z}px)`
              }}
            />
          ))}
        </div>
      )}

      {/* 6. Realistic 3D Studio Plinth & Floor Reflection Beneath Portrait */}
      <div
        className="absolute bottom-1 sm:bottom-3 left-1/2 -translate-x-1/2 w-[300px] sm:w-[380px] md:w-[430px] h-24 pointer-events-none"
        style={{
          transform: 'rotateX(76deg) translateZ(-6px)',
          transformStyle: 'preserve-3d'
        }}
      >
        <motion.div
          style={{ x: platformShiftX, y: platformShiftY, rotateZ: platformTilt }}
          className="absolute inset-x-0 -inset-y-6 rounded-full bg-gradient-to-r from-[#70243F]/35 via-[#B76E79]/30 to-[#70243F]/35 blur-2xl"
        />

        <div className="w-full h-full rounded-full p-[2px] bg-gradient-to-r from-[#70243F]/75 via-[#E8DCE0]/28 to-[#70243F]/75 shadow-[0_24px_60px_rgba(0,0,0,0.95),0_0_32px_rgba(112,36,63,0.38)]">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#21151B]/95 via-[#080808]/98 to-[#171217]/95 backdrop-blur-2xl border border-[#392630] flex items-center justify-center relative overflow-hidden">
            <div className="w-[84%] h-[84%] rounded-full border border-[#8F3555]/40" />
            <div className="w-[62%] h-[62%] rounded-full border border-dashed border-[#E8DCE0]/14" />
            <div className="w-[40%] h-[40%] rounded-full border border-[#70243F]/35 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-[#B76E79] shadow-[0_0_12px_#B76E79]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#E8DCE0]/[0.07] to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Inverted Burgundy Ground Floor Reflection */}
        <motion.div
          style={{ x: platformShiftX }}
          className="floor-reflection absolute -bottom-9 left-1/2 -translate-x-1/2 w-[230px] sm:w-[300px] h-16 bg-gradient-to-b from-[#70243F]/45 via-[#8F3555]/20 to-transparent blur-lg rounded-full pointer-events-none"
        />
      </div>

      {/* 7. Subtle Orbital Tech Pills (Hidden on Small Mobile for Clean Framing) */}
      <div className="hidden md:block absolute inset-0 pointer-events-none overflow-visible">
        {techPills.map((pill, idx) => (
          <motion.div
            key={pill.name}
            animate={shouldReduceMotion ? {} : { y: [0, -5, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4.8 + idx * 0.4,
              delay: idx * 0.25,
              ease: 'easeInOut'
            }}
            className="absolute top-1/2 left-1/2 pointer-events-auto"
            style={{
              transform: `translate(calc(-50% + ${pill.x}), calc(-50% + ${pill.y})) translateZ(${pill.depth}px)`,
              transformStyle: 'preserve-3d'
            }}
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-br from-[#21151B]/95 via-[#110D10]/95 to-[#171217]/95 backdrop-blur-xl border border-[#392630] shadow-[0_12px_26px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(232,220,224,0.12)] hover:border-[#8F3555] transition-all duration-300">
              <span>{pill.icon}</span>
              <span className="text-[10px] font-mono font-semibold tracking-wider text-[#E8DCE0] uppercase whitespace-nowrap">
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
