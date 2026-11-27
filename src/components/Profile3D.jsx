import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import OrbitalRings from './OrbitalRings';
import FloatingIdentityCards from './FloatingIdentityCards';

const Profile3D = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Normalized cursor coordinates (-1 to 1)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth, physical spring physics with natural inertia
  const springConfig = { damping: 24, stiffness: 150, mass: 0.55 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // 3D Rotations for portrait tilt (perspective 1200px)
  const rotateY = useTransform(springX, [-1, 1], [-8.5, 8.5]);
  const rotateX = useTransform(springY, [-1, 1], [7.0, -7.0]);

  // Subtle X/Y translation for realistic parallax depth
  const translateX = useTransform(springX, [-1, 1], [-10, 10]);
  const translateY = useTransform(springY, [-1, 1], [-7, 7]);

  useEffect(() => {
    const touchQuery = window.matchMedia('(pointer: coarse)');
    setIsTouchDevice(touchQuery.matches);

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
        style={{ perspective: '1200px' }}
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
          {/* Layer 1: Ambient Smoked Midnight Glass Backplate with Luminous Specular Bevel */}
          <div 
            className="absolute inset-8 sm:inset-10 rounded-3xl border border-[rgba(255,99,78,0.26)] bg-gradient-to-br from-[#1A233A]/65 via-[#101525]/75 to-[#161F33]/65 backdrop-blur-2xl pointer-events-none -z-20 transition-all duration-500 group-hover:border-[#FF634E]/65 shadow-[0_30px_60px_rgba(0,0,0,0.75),0_0_35px_rgba(255,99,78,0.15),inset_0_1px_1px_rgba(255,255,255,0.20)]"
            style={{ transform: 'translateZ(-45px)' }}
          >
            {/* Corner Decorative Precision Marks in Electric Coral with Glowing Bloom */}
            <div className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#FF634E] shadow-[0_0_8px_#FF634E]" />
            <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#FF634E] shadow-[0_0_8px_#FF634E]" />
            <div className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#FF634E] shadow-[0_0_8px_#FF634E]" />
            <div className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#FF634E] shadow-[0_0_8px_#FF634E]" />
          </div>

          {/* Layer 2: Concentric Orbital Rings, Luminous Halo, Platform & Light Particles */}
          <OrbitalRings springX={springX} springY={springY} />

          {/* Layer 3: Desktop Floating Identity Cards */}
          <div className="hidden lg:block absolute inset-0 pointer-events-none">
            <FloatingIdentityCards springX={springX} springY={springY} layoutMode="desktop" />
          </div>

          {/* Layer 4: Transparent Full-Body Thematic Portrait (Orange Dress / Coral & Navy) */}
          <div 
            className="relative w-full h-full max-h-[92%] flex items-center justify-center pointer-events-auto z-10"
            style={{
              transform: 'translateZ(45px)',
              transformStyle: 'preserve-3d'
            }}
          >
            <picture className="w-full h-full flex items-center justify-center">
              <source srcSet="/profile-thematic.webp" type="image/webp" />
              <img
                src="/profile-thematic.png"
                onError={(e) => {
                  e.currentTarget.src = '/profile-transparent-full.png';
                }}
                alt="Maha Manisha M - Thematic Portrait"
                className="w-full h-full object-contain filter transition-all duration-500 ease-out"
                style={{
                  maxHeight: '100%',
                  filter: isHovered
                    ? `
                      drop-shadow(0 25px 45px rgba(0, 0, 0, 0.80))
                      drop-shadow(0 0 40px rgba(255, 99, 78, 0.45))
                      drop-shadow(0 0 16px rgba(255, 154, 128, 0.35))
                    `
                    : `
                      drop-shadow(0 18px 32px rgba(0, 0, 0, 0.60))
                      drop-shadow(0 0 25px rgba(255, 99, 78, 0.28))
                    `,
                }}
              />
            </picture>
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