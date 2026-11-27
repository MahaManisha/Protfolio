import React from 'react';
import { motion, useTransform, useMotionValue } from 'framer-motion';
import { GraduationCap, Layers, Terminal, Award } from 'lucide-react';

const FloatingIdentityCards = ({ springX, springY, layoutMode = 'desktop' }) => {
  const fallbackMotion = useMotionValue(0);
  const activeX = springX || fallbackMotion;
  const activeY = springY || fallbackMotion;

  // Parallax transforms for depth
  const shiftX = useTransform(activeX, [-1, 1], [-12, 12]);
  const shiftY = useTransform(activeY, [-1, 1], [-9, 9]);

  const cardsData = [
    {
      id: 'academics',
      tag: 'ACADEMICS',
      icon: <GraduationCap className="w-3.5 h-3.5 text-[#FF634E]" />,
      line1: 'B.E. Computer Science & Engineering',
      line2: 'National Engineering College',
      positionDesktop: 'top-4 -left-4 sm:-left-8 md:-left-12 lg:-left-16 xl:-left-20',
      depth: 60,
      duration: 5.2,
      delay: 0.1
    },
    {
      id: 'specialty',
      tag: 'SPECIALTY',
      icon: <Layers className="w-3.5 h-3.5 text-[#FF9A80]" />,
      line1: 'Full Stack Development',
      line2: 'AI / ML Engineering',
      positionDesktop: 'top-8 -right-4 sm:-right-8 md:-right-12 lg:-right-16 xl:-right-20',
      depth: 55,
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
      depth: 50,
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
      depth: 65,
      duration: 5.4,
      delay: 1.0,
      isStat: true
    }
  ];

  // Mobile clean responsive 2x2 grid to avoid covering portrait
  if (layoutMode === 'mobile') {
    return (
      <div className="grid grid-cols-2 gap-3 w-full max-w-lg mx-auto pt-6 px-2 select-none">
        {cardsData.map((card) => (
          <div
            key={card.id}
            className="gloss-reflection relative p-3.5 rounded-2xl bg-gradient-to-br from-[#1A233A]/90 via-[#101525]/92 to-[#161F33]/85 border border-[rgba(255,99,78,0.28)] shadow-[0_12px_28px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.18),0_0_15px_rgba(255,99,78,0.10)] backdrop-blur-2xl flex flex-col justify-between overflow-hidden"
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

  // Desktop floating 3D positioned cards with illuminated coral borders & moving light reflection
  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible select-none">
      {cardsData.map((card) => (
        <motion.div
          key={card.id}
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
            transform: `translateZ(${card.depth}px)`,
            transformStyle: 'preserve-3d'
          }}
        >
          <div className="gloss-reflection group relative w-[205px] sm:w-[225px] lg:w-[240px] p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-[#1A233A]/90 via-[#101525]/92 to-[#161F33]/85 backdrop-blur-2xl border border-[rgba(255,99,78,0.28)] shadow-[0_16px_36px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.20),0_0_18px_rgba(255,99,78,0.12)] hover:border-[#FF634E] hover:shadow-[0_24px_48px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.32),0_0_30px_rgba(255,99,78,0.35)] transition-all duration-300 overflow-hidden">
            
            {/* Top Corner Bevel Mark in Electric Coral */}
            <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#FF634E] opacity-60 group-hover:opacity-100 shadow-[0_0_6px_#FF634E] transition-opacity" />

            {/* Top Tag & Icon */}
            <div className="flex items-center gap-1.5 mb-2">
              <span className="p-1 rounded-md bg-[#101525] border border-[rgba(255,255,255,0.12)] group-hover:scale-105 transition-transform shadow-inner">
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
            <p className="text-[10px] sm:text-[11px] font-mono text-[#A8B0BF] mt-1 truncate">
              {card.line2}
            </p>

          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIdentityCards;