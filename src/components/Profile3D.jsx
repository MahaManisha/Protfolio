import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import OrbitalRings from './OrbitalRings';
import FloatingIdentityCards from './FloatingIdentityCards';

const Profile3D = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  );
  const shouldReduceMotion = useReducedMotion();

  // Normalized cursor coordinates (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth, physical spring physics with natural inertia
  const springConfig = { damping: 24, stiffness: 150, mass: 0.55 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // 3D Rotations for portrait tilt (cinema-grade perspective 1400px)
  const rotateY = useTransform(springX, [-1, 1], [-9.0, 9.0]);
  const rotateX = useTransform(springY, [-1, 1], [7.5, -7.5]);

  // Subtle X/Y translation for realistic parallax depth
  const translateX = useTransform(springX, [-1, 1], [-12, 12]);
  const translateY = useTransform(springY, [-1, 1], [-8, 8]);

  useEffect(() => {
    const touchQuery = window.matchMedia('(pointer: coarse)');
    const handleTouch = (e) => setIsTouchDevice(e.matches);
    touchQuery.addEventListener('change', handleTouch);

    return () => {
      touchQuery.removeEventListener('change', handleTouch);
    };
  }, []);

  const handlePointerMove = (e) => {
    if (isTouchDevice || shouldReduceMotion || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const normX = Math.max(-1, Math.min(1, (x - 0.5) * 2));
    const normY = Math.max(-1, Math.min(1, (y - 0.5) * 2));

    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handlePointerEnter = () => {
    if (!isTouchDevice && !shouldReduceMotion) {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* 3D Stage Container */}
      <div 
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        className="relative flex items-center justify-center select-none w-full max-w-[480px] sm:max-w-[540px] md:max-w-[580px] lg:max-w-[620px] h-[480px] sm:h-[540px] md:h-[600px] lg:h-[650px]"
        style={{ perspective: '1400px' }}
      >
        {/* Interactive 3D Motion Canvas */}
        <motion.div
          animate={
            shouldReduceMotion
              ? { y: 0, scale: 1 }
              : isTouchDevice
              ? { y: [-6, 6, -6] }
              : isHovered
              ? { scale: 1.02 }
              : { scale: 1 }
          }
          transition={
            isTouchDevice && !shouldReduceMotion
              ? { repeat: Infinity, duration: 6, ease: 'easeInOut' }
              : { duration: 0.35, ease: 'easeOut' }
          }
          style={{
            transformStyle: 'preserve-3d',
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
            x: shouldReduceMotion ? 0 : translateX,
            y: shouldReduceMotion ? 0 : translateY,
          }}
          className="relative w-full h-full flex items-center justify-center group"
        >
          {/* Layer 1: Concentric 3D Orbital Rings, Luminous Spotlight, 3D Platform & Particles */}
          <OrbitalRings springX={springX} springY={springY} />

          {/* Layer 2: Desktop Floating Glass Information Panels with Multi-Depth Tilt */}
          <div
            className="hidden lg:block absolute inset-0 pointer-events-none z-30"
            style={{
              transform: 'translateZ(65px)',
              transformStyle: 'preserve-3d'
            }}
          >
            <FloatingIdentityCards springX={springX} springY={springY} layoutMode="desktop" />
          </div>

          {/* Layer 3: Exact High-Clarity Studio Portrait (Seamless Edge Feathering, Native Sharpness) */}
          <div 
            className="relative w-full h-full max-h-[94%] flex items-center justify-center pointer-events-auto z-10 bg-transparent"
            style={{
              transform: 'translateZ(15px)',
              transformStyle: 'preserve-3d'
            }}
          >
            <img
              src="/hero-portrait-hd.jpg"
              alt="Maha Manisha M - Studio Portrait"
              decoding="async"
              fetchPriority="high"
              className="h-full w-auto max-w-full object-contain select-none transition-transform duration-500 ease-out"
              style={{
                maxHeight: '100%',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 97%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to right, transparent 0%, #000 7%, #000 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 97%, transparent 100%)',
                maskComposite: 'intersect'
              }}
            />
          </div>

        </motion.div>
      </div>

      {/* Mobile/Tablet Fallback 2x2 Grid for Identity Cards so they never obscure the portrait */}
      <div className="block lg:hidden w-full mt-4">
        <FloatingIdentityCards layoutMode="mobile" />
      </div>
    </div>
  );
};

export default Profile3D;