import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target.closest('[data-cursor], a, button');
      if (target) {
        const type = target.getAttribute('data-cursor') || 'pointer';
        setCursorType(type);
      } else {
        setCursorType('default');
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const isExpanded = cursorType === 'link' || cursorType === 'pointer' || cursorType === 'project';

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer subtle electric coral ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#FF634E]/50 pointer-events-none"
        animate={{
          x: mousePosition.x - (isExpanded ? 24 : 16),
          y: mousePosition.y - (isExpanded ? 24 : 16),
          width: isExpanded ? 48 : 32,
          height: isExpanded ? 48 : 32,
          backgroundColor: isExpanded ? 'rgba(255, 99, 78, 0.18)' : 'rgba(28, 38, 57, 0.45)',
          borderColor: isExpanded ? '#FF634E' : 'rgba(255, 99, 78, 0.55)',
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.4 }}
      />
      {/* Center electric coral pinpoint */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#FF634E] shadow-[0_0_8px_rgba(255,101,74,0.7)] pointer-events-none"
        animate={{
          x: mousePosition.x - 3,
          y: mousePosition.y - 3,
          scale: isExpanded ? 0 : 1,
        }}
        transition={{ type: 'spring', damping: 35, stiffness: 450, mass: 0.2 }}
      />
    </div>
  );
};

export default CustomCursor;
