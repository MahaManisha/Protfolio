import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion
} from 'framer-motion';

/**
 * Shared 3D perspective card wrapper with cursor-reactive tilt,
 * specular glass sheen, and automatic coarse-pointer / reduced-motion guards.
 */
const Card3D = ({
  children,
  className = '',
  maxTilt = 4.5,
  hoverLift = -6,
  hoverScale = 1.01,
  glow = true,
  glowColor = 'rgba(112, 36, 63, 0.24)'
}) => {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(pointer: coarse)');
    const syncPointer = () => setIsCoarsePointer(mediaQuery.matches);
    syncPointer();
    mediaQuery.addEventListener('change', syncPointer);
    return () => mediaQuery.removeEventListener('change', syncPointer);
  }, []);

  const disable3D = Boolean(shouldReduceMotion) || isCoarsePointer;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const isHovered = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 25, mass: 0.65 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(isHovered, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const translateY = useTransform(smoothHover, [0, 1], [0, hoverLift]);
  const scale = useTransform(smoothHover, [0, 1], [1, hoverScale]);

  const glarePercentX = useTransform(smoothX, [-0.5, 0.5], [12, 88]);
  const glarePercentY = useTransform(smoothY, [-0.5, 0.5], [12, 88]);
  const glareOpacity = useTransform(smoothHover, [0, 1], [0, 0.34]);

  const glareBackground = useMotionTemplate`radial-gradient(circle 340px at ${glarePercentX}% ${glarePercentY}%, rgba(232, 220, 224, 0.16) 0%, rgba(143, 53, 85, 0.16) 36%, transparent 75%)`;
  const ambientBackground = useMotionTemplate`radial-gradient(circle 480px at ${glarePercentX}% ${glarePercentY}%, ${glowColor} 0%, rgba(17, 13, 16, 0.10) 55%, transparent 80%)`;
  const ambientOpacity = useTransform(smoothHover, [0, 1], [0.32, 0.9]);

  const handleMouseMove = (e) => {
    if (disable3D || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseEnter = () => {
    if (disable3D) return;
    isHovered.set(1);
  };

  const handleMouseLeave = () => {
    isHovered.set(0);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{ perspective: disable3D ? undefined : 1200 }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          disable3D
            ? undefined
            : {
                rotateX,
                rotateY,
                y: translateY,
                scale,
                transformStyle: 'preserve-3d'
              }
        }
        className={`relative ${className}`}
      >
        {glow && !disable3D && (
          <motion.div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl blur-2xl pointer-events-none -z-10"
            style={{
              opacity: ambientOpacity,
              background: ambientBackground
            }}
          />
        )}

        {!disable3D && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl pointer-events-none z-30"
            style={{
              opacity: glareOpacity,
              background: glareBackground
            }}
          />
        )}

        {children}
      </motion.div>
    </div>
  );
};

export default Card3D;
