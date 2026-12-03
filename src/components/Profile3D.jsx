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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 26, stiffness: 140, mass: 0.65 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Subtle realistic 3D perspective tilt
  const rotateY = useTransform(springX, [-1, 1], [-7.5, 7.5]);
  const rotateX = useTransform(springY, [-1, 1], [6.0, -6.0]);

  const translateX = useTransform(springX, [-1, 1], [-10, 10]);
  const translateY = useTransform(springY, [-1, 1], [-7, 7]);

  useEffect(() => {
    const touchQuery = window.matchMedia('(pointer: coarse)');
    const handleTouch = (e) => setIsTouchDevice(e.matches);
    touchQuery.addEventListener('change', handleTouch);
    return () => touchQuery.removeEventListener('change', handleTouch);
  }, []);

  const disableMouse3D = isTouchDevice || shouldReduceMotion;

  const handlePointerMove = (e) => {
    if (disableMouse3D || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(Math.max(-1, Math.min(1, (x - 0.5) * 2)));
    mouseY.set(Math.max(-1, Math.min(1, (y - 0.5) * 2)));
  };

  const handlePointerEnter = () => {
    if (!disableMouse3D) setIsHovered(true);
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
        className="relative flex items-center justify-center select-none w-full max-w-[440px] sm:max-w-[520px] md:max-w-[560px] lg:max-w-[600px] h-[440px] sm:h-[520px] md:h-[580px] lg:h-[630px]"
        style={{ perspective: '1400px' }}
      >
        <motion.div
          animate={
            shouldReduceMotion
              ? { y: 0, scale: 1 }
              : isHovered
              ? { scale: 1.015 }
              : { scale: 1 }
          }
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            transformStyle: 'preserve-3d',
            rotateX: disableMouse3D ? 0 : rotateX,
            rotateY: disableMouse3D ? 0 : rotateY,
            x: disableMouse3D ? 0 : translateX,
            y: disableMouse3D ? 0 : translateY,
          }}
          className="relative w-full h-full flex items-center justify-center group"
        >
          {/* Layer 1: Circular 3D Orbital Rings, Soft Burgundy Spotlight, Ambient Occlusion & Floor Plinth */}
          <OrbitalRings
            springX={disableMouse3D ? undefined : springX}
            springY={disableMouse3D ? undefined : springY}
          />

          {/* Layer 2: Elevated Frosted Dark Glass Panels */}
          <div
            className="hidden lg:block absolute inset-0 pointer-events-none z-30"
            style={{
              transform: 'translateZ(68px)',
              transformStyle: 'preserve-3d'
            }}
          >
            <FloatingIdentityCards
              springX={disableMouse3D ? undefined : springX}
              springY={disableMouse3D ? undefined : springY}
              layoutMode="desktop"
            />
          </div>

          {/* Layer 3: Sharp Preserved Studio Portrait with Subtle 3D Floating Separation */}
          <motion.div
            animate={
              shouldReduceMotion
                ? { y: 0 }
                : { y: [-4, 4, -4] }
            }
            transition={
              shouldReduceMotion
                ? {}
                : { repeat: Infinity, duration: 6.5, ease: 'easeInOut' }
            }
            className="relative w-full h-full max-h-[92%] flex items-center justify-center pointer-events-auto z-10 bg-transparent"
            style={{
              transform: 'translateZ(26px)',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Ambient Occlusion Shadow Beneath Feet */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[190px] sm:w-[230px] h-7 rounded-full bg-black/85 blur-lg pointer-events-none -z-10"
            />

            <img
              src="/hero-portrait-hd.jpg"
              alt="Maha Manisha M - Studio Portrait"
              decoding="async"
              fetchPriority="high"
              className="h-full w-auto max-w-full object-contain select-none transition-transform duration-500 ease-out"
              style={{
                maxHeight: '100%',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 97%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 97%, transparent 100%)',
                maskComposite: 'intersect'
              }}
            />
          </motion.div>

        </motion.div>
      </div>

      {/* Responsive Mobile/Tablet 2x2 Grid (Never Overlaps Portrait) */}
      <div className="block lg:hidden w-full mt-3">
        <FloatingIdentityCards layoutMode="mobile" />
      </div>
    </div>
  );
};

export default Profile3D;
