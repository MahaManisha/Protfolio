import React from 'react';
import { motion, useTransform, useMotionValue } from 'framer-motion';
import { GraduationCap, Layers, Terminal, Award } from 'lucide-react';

const cardsData = [
  {
    id: 'academics',
    tag: 'ACADEMICS',
    icon: <GraduationCap className="w-3.5 h-3.5 text-[#FF634E]" />,
    line1: 'B.E. Computer Science & Engineering',
    line2: 'National Engineering College',
    positionDesktop: 'top-3 -left-4 sm:-left-8 md:-left-12 lg:-left-16 xl:-left-20',
    depth: 70,
    baseRotateY: 6,
    baseRotateX: 4,
    duration: 5.2,
    delay: 0.1
  },
  {
    id: 'specialty',
    tag: 'SPECIALTY',
    icon: <Layers className="w-3.5 h-3.5 text-[#FF9A80]" />,
    line1: 'Full Stack Development',
    line2: 'AI / ML Engineering',
    positionDesktop: 'top-6 -right-4 sm:-right-8 md:-right-12 lg:-right-16 xl:-right-20',
    depth: 90,
    baseRotateY: -7,
    baseRotateX: 5,
    duration: 5.6,
    delay: 0.4
  },
  {
    id: 'identity',
    tag: 'PROFESSIONAL IDENTITY',
    icon: <Terminal className="w-3.5 h-3.5 text-[#FF634E]" />,
    line1: 'Software Engineer',
    line2: 'CSE 2027',
    positionDesktop: 'bottom-20 -left-4 sm:-left-8 md:-left-12 lg:-left-16 xl:-left-20',
    depth: 55,
    baseRotateY: 5,
    baseRotateX: -3,
    duration: 5.0,
    delay: 0.7
  },
  {
    id: 'performance',
    tag: 'ACADEMIC PERFORMANCE',
    icon: <Award className="w-3.5 h-3.5 text-[#FF9A80]" />,
    line1: '8.36 CGPA',
    line2: 'Academic Profile',
    positionDesktop: 'bottom-16 -right-4 sm:-right-8 md:-right-12 lg:-right-16 xl:-right-20',
    depth: 105,
    baseRotateY: -8,
    baseRotateX: -4,
    duration: 5.4,
    delay: 1.0,
    isStat: true
  }
];

// Single Floating 3D Glass Panel with multi-depth parallax & individual tilt
const FloatingCard = ({ card, activeX, activeY }) => {
  const depthFactor = card.depth / 70;
  
  // Depth-scaled parallax movement
  const shiftX = useTransform(activeX, [-1, 1], [-12 * depthFactor, 12 * depthFactor]);
  const shiftY = useTransform(activeY, [-1, 1], [-9 * depthFactor, 9 * depthFactor]);

  // Subtle individual card tilt responding to mouse cursor
  const tiltX = useTransform(activeY, [-1, 1], [card.baseRotateX + 3.5, card.baseRotateX - 3.5]);
  const tiltY = useTransform(activeX, [-1, 1], [card.baseRotateY - 4.0, card.baseRotateY + 4.0]);

  return (
    <motion.div
      animate={{
        y: [0, -6, 0]
      }}
      transition={{
        repeat: Infinity,
        duration: card.duration,
        delay: card.delay,
        ease: "easeInOut"
      }}
      className={`absolute ${card.positionDesktop} pointer-events-auto z-20`}
      style={{
        x: shiftX,
        y: shiftY,
        rotateX: tiltX,
        rotateY: tiltY,
        transform: `translateZ(${card.depth}px)`,
        transformStyle: 'preserve-3d'
      }}
    >
      <div className="gloss-reflection group relative w-[210px] sm:w-[230px] lg:w-[245px] p-4 rounded-2xl bg-gradient-to-br from-[#1A233A]/92 via-[#101525]/95 to-[#161F33]/88 backdrop-blur-2xl border border-[rgba(255,99,78,0.32)] shadow-[0_22px_55px_rgba(0,0,0,0.85),0_0_22px_rgba(255,99,78,0.14),inset_0_1px_1px_rgba(255,255,255,0.30)] hover:border-[#FF634E] hover:shadow-[0_28px_65px_rgba(0,0,0,0.92),inset_0_1px_1px_rgba(255,255,255,0.45),0_0_35px_rgba(255,99,78,0.42)] hover:-translate-y-1 transition-all duration-300 overflow-hidden">
        
        {/* Top-Right Glowing Precision Registration Mark in Electric Coral */}
        <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#FF634E] shadow-[0_0_8px_#FF634E,0_0_16px_rgba(255,99,78,0.6)] opacity-70 group-hover:opacity-100 transition-opacity" />

        {/* Top Tag & Icon */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="p-1 rounded-md bg-[#101525] border border-[rgba(255,255,255,0.14)] group-hover:scale-105 transition-transform shadow-inner">
            {card.icon}
          </span>
          <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#FF634E] uppercase font-bold truncate">
            {card.tag}
          </span>
        </div>

        {/* Line 1 */}
        {card.isStat ? (
          <div className="flex items-baseline gap-1.5 my-0.5">
            <span className="text-2xl sm:text-3xl font-serif font-black text-[#F4F1EA]">
              8.36
            </span>
            <span className="text-xs font-mono font-bold text-[#FF634E]">
              / 10.0 CGPA
            </span>
          </div>
        ) : (
          <h4 className="text-xs sm:text-sm font-serif font-bold text-[#F4F1EA] leading-snug line-clamp-2">
            {card.line1}
          </h4>
        )}

        {/* Line 2 */}
        <p className="text-[10px] sm:text-[11px] font-mono text-[#A8B0BF] mt-1.5 truncate">
          {card.line2}
        </p>

      </div>
    </motion.div>
  );
};

const FloatingIdentityCards = ({ springX, springY, layoutMode = 'desktop' }) => {
  const fallbackMotion = useMotionValue(0);
  const activeX = springX || fallbackMotion;
  const activeY = springY || fallbackMotion;

  // Mobile clean responsive 2x2 grid to avoid covering portrait on small touchscreens
  if (layoutMode === 'mobile') {
    return (
      <div className="grid grid-cols-2 gap-3 w-full max-w-lg mx-auto pt-6 px-2 select-none">
        {cardsData.map((card) => (
          <div
            key={card.id}
            className="gloss-reflection relative p-3.5 rounded-2xl bg-gradient-to-br from-[#1A233A]/92 via-[#101525]/94 to-[#161F33]/88 border border-[rgba(255,99,78,0.30)] shadow-[0_14px_32px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.24),0_0_16px_rgba(255,99,78,0.12)] backdrop-blur-2xl flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="p-1 rounded-md bg-[#101525] border border-[rgba(255,255,255,0.12)] shadow-inner">
                  {card.icon}
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#FF634E] uppercase font-bold">
                  {card.tag}
                </span>
              </div>
              {card.isStat ? (
                <div className="flex items-baseline gap-1 my-0.5">
                  <span className="text-xl font-serif font-black text-[#F4F1EA]">8.36</span>
                  <span className="text-[10px] font-mono font-bold text-[#FF634E]">CGPA</span>
                </div>
              ) : (
                <h4 className="text-xs font-serif font-bold text-[#F4F1EA] leading-snug">
                  {card.line1}
                </h4>
              )}
            </div>
            <p className="text-[10px] font-mono text-[#A8B0BF] mt-1 truncate">
              {card.line2}
            </p>
          </div>
        ))}
      </div>
    );
  }

  // Desktop floating 3D positioned cards with individual depth, tilt and specular highlights
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible select-none">
      {cardsData.map((card) => (
        <FloatingCard
          key={card.id}
          card={card}
          activeX={activeX}
          activeY={activeY}
        />
      ))}
    </div>
  );
};

export default FloatingIdentityCards;