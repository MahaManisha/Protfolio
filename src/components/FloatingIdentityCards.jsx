import { motion, useTransform, useMotionValue, useReducedMotion } from 'framer-motion';
import { GraduationCap, Layers, Terminal, Award } from 'lucide-react';

const cardsData = [
  {
    id: 'academics',
    tag: 'ACADEMICS',
    icon: <GraduationCap className="w-3.5 h-3.5 text-[#B76E79]" />,
    line1: 'B.E. Computer Science & Engineering',
    line2: 'National Engineering College',
    positionDesktop: 'top-3 -left-4 sm:-left-6 md:-left-8 lg:-left-8 xl:-left-10',
    depth: 70,
    baseRotateY: 5.5,
    baseRotateX: 3.5,
    duration: 5.4,
    delay: 0.1
  },
  {
    id: 'specialty',
    tag: 'SPECIALTY',
    icon: <Layers className="w-3.5 h-3.5 text-[#E8DCE0]" />,
    line1: 'Full Stack Development',
    line2: 'AI / ML Engineering',
    positionDesktop: 'top-6 -right-4 sm:-right-6 md:-right-8 lg:-right-8 xl:-right-12',
    depth: 90,
    baseRotateY: -6.5,
    baseRotateX: 4.5,
    duration: 5.8,
    delay: 0.4
  },
  {
    id: 'identity',
    tag: 'PROFESSIONAL IDENTITY',
    icon: <Terminal className="w-3.5 h-3.5 text-[#B76E79]" />,
    line1: 'Software Engineer',
    line2: 'CSE 2027',
    positionDesktop: 'bottom-20 -left-4 sm:-left-6 md:-left-8 lg:-left-8 xl:-left-10',
    depth: 58,
    baseRotateY: 5.0,
    baseRotateX: -3.0,
    duration: 5.2,
    delay: 0.7
  },
  {
    id: 'performance',
    tag: 'ACADEMIC PERFORMANCE',
    icon: <Award className="w-3.5 h-3.5 text-[#E8DCE0]" />,
    line1: '8.36 CGPA',
    line2: 'Academic Profile',
    positionDesktop: 'bottom-16 -right-4 sm:-right-6 md:-right-8 lg:-right-8 xl:-right-12',
    depth: 100,
    baseRotateY: -7.5,
    baseRotateX: -3.5,
    duration: 5.6,
    delay: 1.0,
    isStat: true
  }
];

const FloatingCard = ({ card, activeX, activeY }) => {
  const shouldReduceMotion = useReducedMotion();
  const depthFactor = card.depth / 70;

  const shiftX = useTransform(activeX, [-1, 1], [-12 * depthFactor, 12 * depthFactor]);
  const shiftY = useTransform(activeY, [-1, 1], [-9 * depthFactor, 9 * depthFactor]);

  const tiltX = useTransform(activeY, [-1, 1], [card.baseRotateX + 3.5, card.baseRotateX - 3.5]);
  const tiltY = useTransform(activeX, [-1, 1], [card.baseRotateY - 4.0, card.baseRotateY + 4.0]);

  return (
    <motion.div
      animate={shouldReduceMotion ? { y: 0 } : { y: [0, -5, 0] }}
      transition={{
        repeat: Infinity,
        duration: card.duration,
        delay: card.delay,
        ease: 'easeInOut'
      }}
      whileHover={shouldReduceMotion ? {} : { scale: 1.035, y: -6 }}
      className={`absolute ${card.positionDesktop} pointer-events-auto z-30`}
      style={{
        x: shouldReduceMotion ? 0 : shiftX,
        y: shouldReduceMotion ? 0 : shiftY,
        rotateX: shouldReduceMotion ? 0 : tiltX,
        rotateY: shouldReduceMotion ? 0 : tiltY,
        transformStyle: 'preserve-3d'
      }}
    >
      <div className="gloss-reflection group relative w-[205px] sm:w-[225px] lg:w-[238px] p-4 rounded-2xl bg-gradient-to-br from-[#21151B]/90 via-[#171217]/92 to-[#0D090C]/94 backdrop-blur-2xl border border-[#392630] shadow-[0_24px_55px_-10px_rgba(0,0,0,0.92),0_0_24px_rgba(112,36,63,0.18),inset_0_1px_1px_rgba(232,220,224,0.22)] hover:border-[#8F3555] hover:shadow-[0_28px_65px_-8px_rgba(0,0,0,0.96),0_0_32px_rgba(112,36,63,0.42),inset_0_1px_1px_rgba(232,220,224,0.32)] transition-all duration-300 overflow-hidden">
        
        {/* Top Specular Chamfer Line */}
        <div className="absolute top-0 left-5 right-5 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/28 to-transparent pointer-events-none" />

        {/* Registration Dot */}
        <div className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#B76E79] shadow-[0_0_8px_#8F3555] opacity-75 group-hover:opacity-100 transition-opacity" />

        {/* Top Tag & Icon */}
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="p-1 rounded-md bg-[#080808] border border-[#392630] group-hover:border-[#8F3555]/60 group-hover:scale-105 transition-all shadow-inner">
            {card.icon}
          </span>
          <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#B76E79] uppercase font-bold truncate">
            {card.tag}
          </span>
        </div>

        {/* Main Value */}
        {card.isStat ? (
          <div className="flex items-baseline gap-1.5 my-0.5">
            <span className="text-2xl sm:text-3xl font-editorial font-black text-[#F5F1F2]">
              8.36
            </span>
            <span className="text-xs font-mono font-bold text-[#B76E79]">
              / 10.0 CGPA
            </span>
          </div>
        ) : (
          <h4 className="text-xs sm:text-sm font-editorial font-bold text-[#F5F1F2] leading-snug line-clamp-2">
            {card.line1}
          </h4>
        )}

        {/* Secondary Line */}
        <p className="text-[10px] sm:text-[11px] font-mono text-[#A99DA2] mt-1.5 truncate">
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

  if (layoutMode === 'mobile') {
    return (
      <div className="grid grid-cols-2 gap-3 w-full max-w-lg mx-auto pt-4 px-2 select-none">
        {cardsData.map((card) => (
          <div
            key={card.id}
            className="gloss-reflection relative p-3.5 rounded-2xl bg-gradient-to-br from-[#21151B]/92 via-[#171217]/94 to-[#0D090C]/94 border border-[#392630] shadow-[0_14px_32px_rgba(0,0,0,0.82),inset_0_1px_1px_rgba(232,220,224,0.16),0_0_16px_rgba(112,36,63,0.16)] backdrop-blur-2xl flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="p-1 rounded-md bg-[#080808] border border-[#392630] shadow-inner">
                  {card.icon}
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#B76E79] uppercase font-bold truncate">
                  {card.tag}
                </span>
              </div>
              {card.isStat ? (
                <div className="flex items-baseline gap-1 my-0.5">
                  <span className="text-xl font-editorial font-black text-[#F5F1F2]">8.36</span>
                  <span className="text-[10px] font-mono font-bold text-[#B76E79]">CGPA</span>
                </div>
              ) : (
                <h4 className="text-xs font-editorial font-bold text-[#F5F1F2] leading-snug">
                  {card.line1}
                </h4>
              )}
            </div>
            <p className="text-[10px] font-mono text-[#A99DA2] mt-1 truncate">
              {card.line2}
            </p>
          </div>
        ))}
      </div>
    );
  }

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
