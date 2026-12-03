import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion
} from 'framer-motion';
import { GraduationCap, Layers, Brain, Rocket } from 'lucide-react';
import Card3D from './Card3D';

const milestones = [
  {
    number: '01',
    phase: '2023 – 2027',
    title: 'Academic Foundations',
    highlight: 'CGPA 8.38 / 10 • NPTEL Discipline Star',
    description:
      'B.E. Computer Science & Engineering at National Engineering College, Kovilpatti — mastering DSA, OOP, DBMS, and core engineering principles.',
    icon: GraduationCap
  },
  {
    number: '02',
    phase: 'WEB ARCHITECTURE',
    title: 'Full Stack Development',
    highlight: 'React.js • Spring Boot • Node.js • PostgreSQL',
    description:
      'Building responsive applications, backend services, REST APIs, real-time Socket.io workflows, and database-driven systems.',
    icon: Layers
  },
  {
    number: '03',
    phase: 'INTELLIGENT SYSTEMS',
    title: 'Artificial Intelligence & Machine Learning',
    highlight: 'Computer Vision • Deep Learning • Python',
    description:
      'Exploring computer vision, deep learning, facial landmark detection, predictive modeling, and practical AI applications.',
    icon: Brain
  },
  {
    number: '04',
    phase: 'INDUSTRY & FREELANCE',
    title: 'Real-World Engineering',
    highlight: 'Infosys Springboard Intern • Freelance Developer',
    description:
      'Delivering production-minded full-stack and AI/ML solutions through internships, client projects, and continuous technical growth.',
    icon: Rocket
  }
];

const Architecture = () => {
  const frameRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeMilestone, setActiveMilestone] = useState(0);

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

  const progressWidth = `${((activeMilestone + 1) / milestones.length) * 100}%`;

  return (
    <section
      id="architecture"
      className="relative py-20 sm:py-28 bg-[#110D10] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      {/* Subtle Ambient Burgundy Illumination */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-32 w-[520px] h-[520px] rounded-full blur-[190px] pointer-events-none opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(112, 36, 63, 0.32) 0%, transparent 72%)'
        }}
      />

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
              <span className="text-xs font-mono font-semibold tracking-[0.2em] uppercase text-[#B76E79]">
                03 / PERSONAL CHRONICLE
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[0.98]">
              MY{' '}
              <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">
                JOURNEY
              </span>
            </h2>

            <p className="text-lg sm:text-xl font-editorial italic text-[#E8DCE0]/95 leading-snug max-w-xl">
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
                className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#21151B]/95 via-[#171217] to-[#0B080A] border border-[#392630] shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(232,220,224,0.14)] p-2 sm:p-2.5 transition-shadow duration-500 hover:border-[#8F3555] hover:shadow-[0_28px_65px_rgba(0,0,0,0.85),0_0_24px_rgba(112,36,63,0.25)]"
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

        {/* 2. INTERACTIVE 4-MILESTONE 3D TIMELINE */}
        <div className="relative pt-10 sm:pt-12 border-t border-[#392630]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#B76E79] font-bold">
              INTERACTIVE ENGINEERING TIMELINE
            </span>
            <span className="text-xs font-mono text-[#A99DA2]">
              PHASE {milestones[activeMilestone].number} / 0{milestones.length} &mdash;{' '}
              <span className="text-[#E8DCE0]">{milestones[activeMilestone].title}</span>
            </span>
          </div>

          {/* Desktop Progress Track */}
          <div className="hidden lg:block relative h-[2px] bg-[#392630]/80 rounded-full mb-8 overflow-hidden">
            <motion.div
              animate={{ width: progressWidth }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[#70243F] via-[#B76E79] to-[#E8DCE0] shadow-[0_0_12px_rgba(183,110,121,0.55)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-stretch">
            {milestones.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeMilestone === index;

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
                  onMouseEnter={() => setActiveMilestone(index)}
                  className="group relative flex flex-col h-full"
                >
                  <button
                    type="button"
                    onClick={() => setActiveMilestone(index)}
                    onFocus={() => setActiveMilestone(index)}
                    className="flex items-center justify-between gap-3 mb-4 text-left cursor-pointer focus:outline-none"
                    aria-pressed={isActive}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_6px_16px_rgba(0,0,0,0.55)] ${
                          isActive
                            ? 'bg-[#381322] border border-[#B76E79] scale-105'
                            : 'bg-[#171217] border border-[#392630] group-hover:border-[#8F3555]'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            isActive
                              ? 'bg-[#E8DCE0] shadow-[0_0_10px_#B76E79]'
                              : 'bg-[#8F3555] group-hover:bg-[#B76E79]'
                          }`}
                        />
                      </div>
                      <span
                        className={`text-xs font-mono font-bold tracking-[0.18em] transition-colors ${
                          isActive ? 'text-[#E8DCE0]' : 'text-[#B76E79]'
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <span className="text-[10px] font-mono tracking-wider text-[#A99DA2] uppercase">
                      {item.phase}
                    </span>
                  </button>

                  <div className="flex-1">
                    <Card3D
                      maxTilt={4}
                      hoverLift={-5}
                      glow={true}
                      glowColor="rgba(143, 53, 85, 0.24)"
                      className="h-full"
                    >
                      <div
                        onClick={() => setActiveMilestone(index)}
                        className={`relative h-full p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-br from-[#21151B]/95 via-[#171217]/98 to-[#0B080A] border-[#8F3555] shadow-[0_22px_48px_rgba(0,0,0,0.75),0_0_24px_rgba(112,36,63,0.24)]'
                            : 'bg-gradient-to-br from-[#171217]/90 via-[#120D11]/95 to-[#0B080A]/95 border-[#392630] hover:border-[#8F3555]/75 shadow-[0_14px_32px_rgba(0,0,0,0.5)]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/22 to-transparent pointer-events-none"
                        />

                        <div>
                          <div className="w-9 h-9 rounded-xl bg-[#080808] border border-[#392630] group-hover:border-[#8F3555] flex items-center justify-center mb-4 transition-colors">
                            <Icon
                              className={`w-4 h-4 ${
                                isActive ? 'text-[#E8DCE0]' : 'text-[#B76E79]'
                              }`}
                            />
                          </div>

                          <h3 className="text-lg font-serif font-bold text-[#F5F1F2] group-hover:text-[#B76E79] transition-colors duration-300 leading-snug mb-2.5">
                            {item.title}
                          </h3>

                          <p className="text-sm font-sans text-[#A99DA2] leading-relaxed mb-4">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#392630]/80">
                          <span className="text-[11px] font-mono text-[#B76E79] font-medium block leading-snug">
                            {item.highlight}
                          </span>
                        </div>
                      </div>
                    </Card3D>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Architecture;
