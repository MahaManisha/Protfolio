import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState('default');
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const onMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      const target = e.target.closest('[data-cursor], a, button');
      if (target) {
        const type = target.getAttribute('data-cursor') || 'pointer';
        setCursorType(type);
      } else {
        setCursorType('default');
      }
    };

    const onMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  const isExpanded = cursorType === 'link' || cursorType === 'pointer' || cursorType === 'project';

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Outer subtle wine / dusty rose ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[#8F3555]/60 pointer-events-none"
        animate={{
          x: mousePosition.x - (isExpanded ? 24 : 16),
          y: mousePosition.y - (isExpanded ? 24 : 16),
          width: isExpanded ? 48 : 32,
          height: isExpanded ? 48 : 32,
          backgroundColor: isExpanded ? 'rgba(112, 36, 63, 0.22)' : 'rgba(23, 18, 23, 0.50)',
          borderColor: isExpanded ? '#B76E79' : 'rgba(143, 53, 85, 0.65)',
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 360, mass: 0.35 }}
      />
      {/* Center dusty rose pinpoint */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#B76E79] shadow-[0_0_8px_rgba(183,110,121,0.75)] pointer-events-none"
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
