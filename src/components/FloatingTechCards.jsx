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

const leftTech = [
  {
    name: 'React',
    icon: <ReactIcon size={16} />,
    top: '10%',
    depth: 55,
    floatDuration: 5.2,
    delay: 0.1,
    offsetClass: '-left-8 sm:-left-24 md:-left-28 lg:-left-32'
  },
  {
    name: 'Node.js',
    icon: <NodeIcon size={16} />,
    top: '32%',
    depth: 48,
    floatDuration: 6.0,
    delay: 0.5,
    offsetClass: '-left-10 sm:-left-28 md:-left-32 lg:-left-36'
  },
  {
    name: 'Java',
    icon: <JavaIcon size={16} />,
    top: '54%',
    depth: 52,
    floatDuration: 5.7,
    delay: 0.9,
    offsetClass: '-left-10 sm:-left-28 md:-left-32 lg:-left-36'
  },
  {
    name: 'Python',
    icon: <PythonIcon size={16} />,
    top: '76%',
    depth: 45,
    floatDuration: 6.3,
    delay: 1.3,
    offsetClass: '-left-8 sm:-left-24 md:-left-28 lg:-left-32'
  }
];

const rightTech = [
  {
    name: 'Spring Boot',
    icon: <SpringIcon size={16} />,
    top: '10%',
    depth: 55,
    floatDuration: 5.5,
    delay: 0.3,
    offsetClass: '-right-8 sm:-right-24 md:-right-28 lg:-right-32'
  },
  {
    name: 'MongoDB',
    icon: <MongoIcon size={16} />,
    top: '32%',
    depth: 48,
    floatDuration: 5.9,
    delay: 0.7,
    offsetClass: '-right-10 sm:-right-28 md:-right-32 lg:-right-36'
  },
  {
    name: 'GitHub',
    icon: <GitHubBadgeIcon size={16} />,
    top: '54%',
    depth: 52,
    floatDuration: 6.1,
    delay: 1.1,
    offsetClass: '-right-10 sm:-right-28 md:-right-32 lg:-right-36'
  },
  {
    name: 'AI / ML',
    icon: <AIMLIcon size={16} />,
    top: '76%',
    depth: 45,
    floatDuration: 6.5,
    delay: 1.5,
    offsetClass: '-right-8 sm:-right-24 md:-right-28 lg:-right-32'
  }
];

const allTech = [...leftTech, ...rightTech];

const FloatingTechCards = ({ springX, springY }) => {
  const fallbackMotion = useMotionValue(0);
  const activeX = springX || fallbackMotion;
  const activeY = springY || fallbackMotion;

  const badgeShiftX = useTransform(activeX, [-1, 1], [-8, 8]);
  const badgeShiftY = useTransform(activeY, [-1, 1], [-6, 6]);

  return (
    <>
      {allTech.map((item) => (
        <motion.div
          key={item.name}
          animate={{
            y: [-6, 6, -6],
            rotateZ: [-1, 1, -1]
          }}
          transition={{
            repeat: Infinity,
            duration: item.floatDuration,
            delay: item.delay,
            ease: "easeInOut"
          }}
          className={`absolute ${item.offsetClass} z-20 pointer-events-auto select-none`}
          style={{
            top: item.top,
            x: badgeShiftX,
            y: badgeShiftY,
            transform: `translateZ(${item.depth}px)`,
            transformStyle: 'preserve-3d'
          }}
        >
          <div
            className="group relative flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C2639]/85 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-105 cursor-pointer backdrop-blur-md"
          >
            <div className="p-1 rounded-full bg-[#101525] text-[#FF634E] border border-[rgba(255,255,255,0.12)]">
              {item.icon}
            </div>

            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase text-[#F4F1EA]">
              {item.name}
            </span>
          </div>
        </motion.div>
      ))}
    </>
  );
};

export default FloatingTechCards;
