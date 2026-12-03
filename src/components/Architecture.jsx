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
      className="relative py-20 sm:py-28 bg-[#110D10] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* 1. TWO-COLUMN EDITORIAL HERO LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-16 sm:mb-24">
          
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1.5px] bg-[#8F3555]" />
              <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B76E79]">
                03 &bull; Personal Chronicle
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[0.98]">
              MY{' '}
              <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">
                JOURNEY
              </span>
            </h2>

            <p className="text-lg sm:text-xl font-sans italic text-[#E8DCE0]/90 leading-snug max-w-xl">
              &ldquo;From curiosity to code, from learning to building real-world solutions.&rdquo;
            </p>

            <div className="space-y-4 text-sm sm:text-base font-sans text-[#A99DA2] leading-relaxed max-w-xl pt-1">
              <p>
                As a Computer Science and Engineering student at{' '}
                <span className="text-[#F5F1F2] font-medium">
                  National Engineering College, Kovilpatti
                </span>
                , my journey began with writing foundational code and understanding how software systems work beneath the surface.
              </p>
              <p>
                Over time, that curiosity grew into building end-to-end full-stack applications, exploring machine learning and computer vision, and collaborating through internships and real-world engineering challenges.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Portrait with Burgundy Glow & 3D Depth Frame */}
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
              {/* Subtle Burgundy Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] pointer-events-none -z-10 opacity-75"
                style={{
                  background:
                    'radial-gradient(circle at 48% 42%, rgba(112, 36, 63, 0.42) 0%, rgba(183, 110, 121, 0.14) 45%, transparent 72%)',
                  filter: 'blur(38px)'
                }}
              />

              {/* Layered Obsidian Backplate Depth */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-[#080808]/90 border border-[#392630] -z-10"
              />

              <motion.div
                style={{
                  rotateX: shouldReduceMotion ? 0 : rotateX,
                  rotateY: shouldReduceMotion ? 0 : rotateY,
                  transformStyle: 'preserve-3d'
                }}
                className="relative rounded-3xl overflow-hidden bg-[#171217] border border-[#392630] shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(232,220,224,0.12)] p-2 sm:p-2.5 transition-shadow duration-500 hover:border-[#8F3555] hover:shadow-[0_28px_65px_rgba(0,0,0,0.85),0_0_24px_rgba(112,36,63,0.22)]"
              >
                <div className="relative rounded-2xl overflow-hidden bg-[#080808] flex items-center justify-center">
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

        {/* 2. CLEAN 4-MILESTONE JOURNEY TIMELINE */}
        <div className="relative pt-10 sm:pt-12 border-t border-[#392630]">
          
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[70px] left-[8%] right-[8%] h-[1px] bg-gradient-to-r from-[#8F3555]/55 via-[#392630] to-[#8F3555]/55 pointer-events-none"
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
                <div className="flex items-center gap-3 mb-5">
                  <div className="relative z-10 w-9 h-9 rounded-full bg-[#171217] border border-[#392630] group-hover:border-[#B76E79] flex items-center justify-center transition-colors duration-300 shadow-[0_6px_16px_rgba(0,0,0,0.55)]">
                    <span className="w-2 h-2 rounded-full bg-[#8F3555] group-hover:bg-[#B76E79] group-hover:scale-125 transition-all duration-300" />
                  </div>
                  <span className="text-xs font-sans font-bold tracking-[0.18em] text-[#B76E79]">
                    {item.number}
                  </span>
                </div>

                <div className="flex-1 p-6 rounded-2xl bg-[#171217]/90 border border-[#392630] group-hover:border-[#8F3555] group-hover:bg-[#21151B]/80 group-hover:-translate-y-1 transition-all duration-300 shadow-[0_12px_30px_rgba(0,0,0,0.45)] group-hover:shadow-[0_18px_38px_rgba(0,0,0,0.65),0_0_20px_rgba(112,36,63,0.18)]">
                  <h3 className="text-lg font-serif font-bold text-[#F5F1F2] group-hover:text-[#B76E79] transition-colors duration-300 leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm font-sans text-[#A99DA2] leading-relaxed">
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
