import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion
} from 'framer-motion';

const milestones = [
  {
    number: '01',
    title: 'Academic Foundations',
    description:
      'B.E. Computer Science & Engineering, National Engineering College, Kovilpatti.'
  },
  {
    number: '02',
    title: 'Full Stack Development',
    description:
      'Building responsive applications, backend services, APIs and database-driven systems.'
  },
  {
    number: '03',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Exploring computer vision, deep learning, intelligent systems and practical AI applications.'
  },
  {
    number: '04',
    title: 'Real-World Engineering',
    description:
      'Developing projects, participating in internships, solving engineering challenges and continuously improving technical skills.'
  }
];

const Architecture = () => {
  const frameRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Very subtle 3D depth response for the portrait frame
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 28, stiffness: 160, mass: 0.7 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="architecture"
      className="relative py-20 sm:py-28 bg-[#141B2D] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.10)] select-none"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* ======================================= */}
        {/* 1. TWO-COLUMN EDITORIAL HERO LAYOUT     */}
        {/* ======================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-16 sm:mb-24">
          
          {/* LEFT COLUMN: HEADING, SUBTITLE & PERSONAL INTRO */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Minimal Section Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-[#FF634E]" />
              <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#A8B0BF]">
                03 &bull; Personal Chronicle
              </span>
            </div>

            {/* Large Editorial Serif Heading */}
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-[0.98]">
              MY{' '}
              <span className="text-[#FF634E]">
                JOURNEY
              </span>
            </h2>

            {/* Refined Subtitle */}
            <p className="text-lg sm:text-xl font-serif italic text-[#F4F1EA]/90 leading-snug max-w-xl">
              &ldquo;From curiosity to code, from learning to building real-world solutions.&rdquo;
            </p>

            {/* Concise Personal Introduction */}
            <div className="space-y-4 text-sm sm:text-base font-sans text-[#A8B0BF] leading-relaxed max-w-xl pt-1">
              <p>
                As a Computer Science and Engineering student at{' '}
                <span className="text-[#F4F1EA] font-medium">
                  National Engineering College, Kovilpatti
                </span>
                , my journey began with writing foundational code and understanding how software systems work beneath the surface.
              </p>
              <p>
                Over time, that curiosity grew into building end-to-end full-stack applications, exploring machine learning and computer vision, and collaborating through internships and real-world engineering challenges.
              </p>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: PORTRAIT WITH SUBTLE CORAL GLOW & 3D DEPTH FRAME */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div
              ref={frameRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: '1100px' }}
              className="relative w-full max-w-[440px] sm:max-w-[480px]"
            >
              {/* Subtle Warm Coral Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] pointer-events-none -z-10 opacity-70"
                style={{
                  background:
                    'radial-gradient(circle at 48% 42%, rgba(255, 99, 78, 0.28) 0%, rgba(255, 154, 128, 0.10) 45%, transparent 72%)',
                  filter: 'blur(38px)'
                }}
              />

              {/* Subtle Layered 3D Backplate Depth */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-[#101525]/80 border border-[rgba(255,255,255,0.06)] -z-10"
              />

              {/* Refined Rounded Portrait Frame */}
              <motion.div
                style={{
                  rotateX: shouldReduceMotion ? 0 : rotateX,
                  rotateY: shouldReduceMotion ? 0 : rotateY,
                  transformStyle: 'preserve-3d'
                }}
                className="relative rounded-3xl overflow-hidden bg-[#101525] border border-[rgba(255,255,255,0.12)] shadow-[0_24px_60px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.16)] p-2 sm:p-2.5 transition-shadow duration-500 hover:shadow-[0_28px_65px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.24)]"
              >
                <div className="relative rounded-2xl overflow-hidden bg-[#101525] flex items-center justify-center">
                  <img
                    src="/journey-portrait.jpg"
                    alt="Maha Manisha M - Computer Science Engineer"
                    className="w-full h-auto max-h-[460px] object-contain block rounded-2xl"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* ======================================= */}
        {/* 2. CLEAN 4-MILESTONE JOURNEY TIMELINE   */}
        {/* ======================================= */}
        <div className="relative pt-10 sm:pt-12 border-t border-[rgba(255,255,255,0.09)]">
          
          {/* Horizontal Timeline Connector Track (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[70px] left-[8%] right-[8%] h-[1px] bg-gradient-to-r from-[#FF634E]/45 via-[rgba(255,255,255,0.14)] to-[#FF634E]/45 pointer-events-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {milestones.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
                className="group relative flex flex-col"
              >
                {/* Small Timeline Indicator Node */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="relative z-10 w-9 h-9 rounded-full bg-[#101525] border border-[rgba(255,255,255,0.16)] group-hover:border-[#FF634E] flex items-center justify-center transition-colors duration-300 shadow-[0_6px_16px_rgba(0,0,0,0.45)]">
                    <span className="w-2 h-2 rounded-full bg-[#FF634E] group-hover:scale-125 transition-transform duration-300" />
                  </div>
                  <span className="text-xs font-sans font-bold tracking-[0.18em] text-[#FF634E]">
                    {item.number}
                  </span>
                </div>

                {/* Minimal Milestone Card */}
                <div className="flex-1 p-6 rounded-2xl bg-[#101525]/65 border border-[rgba(255,255,255,0.09)] group-hover:border-[#FF634E]/45 group-hover:-translate-y-1 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.30)] group-hover:shadow-[0_18px_38px_rgba(0,0,0,0.45)]">
                  <h3 className="text-lg font-serif font-bold text-[#F4F1EA] group-hover:text-[#FF634E] transition-colors duration-300 leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm font-sans text-[#A8B0BF] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Architecture;
