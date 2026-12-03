import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award, Calendar, MapPin } from 'lucide-react';
import Card3D from './Card3D';

const Education = () => {
  const secondaryMilestones = [
    {
      id: 'hsc',
      tag: 'HIGHER SECONDARY EDUCATION',
      title: 'Higher Secondary Certificate (HSC)',
      stream: 'Maths & Computer Science',
      institution: "St. Ann's Matriculation Higher Secondary School, Panagudi",
      duration: '2021 – 2023',
      scoreLabel: 'PERCENTAGE',
      scoreValue: '86.67%',
      icon: BookOpen
    },
    {
      id: 'sslc',
      tag: 'SECONDARY EDUCATION',
      title: 'Secondary School Leaving Certificate (SSLC)',
      stream: 'Matriculation Curriculum',
      institution: "St. Ann's Matriculation Higher Secondary School, Panagudi",
      duration: '2020 – 2021',
      scoreLabel: null,
      scoreValue: null,
      icon: Award
    }
  ];

  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 bg-[#080808] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-32 w-[480px] h-[480px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(112, 36, 63, 0.30) 0%, transparent 72%)'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[1.5px] bg-[#8F3555]" />
          <span className="text-xs font-mono tracking-[0.2em] text-[#B76E79] uppercase font-bold">
            06 / ACADEMIC FOUNDATION
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-3xl sm:text-5xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[1.08]">
              FORMAL <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">EDUCATION</span>
            </h3>
            <p className="mt-3 text-[#A99DA2] text-sm sm:text-base max-w-xl font-sans leading-relaxed">
              Academic progression from secondary foundations to final-year computer science engineering.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8DCE0] bg-[#171217] border border-[#392630] px-4 py-2 self-start md:self-auto rounded-full shrink-0">
            <GraduationCap className="w-3.5 h-3.5 text-[#B76E79]" />
            <span>3 ACADEMIC MILESTONES</span>
          </div>
        </motion.div>

        {/* 1. Primary Qualification Card */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="group mb-7"
        >
          <Card3D
            maxTilt={2}
            hoverLift={-4}
            hoverScale={1.004}
            glow={true}
            glowColor="rgba(112, 36, 63, 0.24)"
          >
            <div className="p-[1px] rounded-2xl bg-gradient-to-br from-[#70243F]/75 via-[#392630] to-[#B76E79]/40 hover:from-[#8F3555] hover:via-[#70243F]/75 hover:to-[#B76E79]/70 transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.65)] hover:shadow-[0_24px_55px_rgba(0,0,0,0.8),0_0_26px_rgba(112,36,63,0.25)]">
            <div className="relative rounded-[15px] bg-gradient-to-br from-[#21151B]/95 via-[#171217]/98 to-[#110D10]/98 p-7 sm:p-10 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/25 to-transparent pointer-events-none"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#080808] border border-[#392630] group-hover:border-[#8F3555] flex items-center justify-center shrink-0 transition-colors">
                      <GraduationCap className="w-5 h-5 text-[#B76E79]" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#381322] border border-[#70243F]/65 text-[11px] font-mono text-[#E8DCE0] font-semibold uppercase tracking-wider">
                      PRIMARY QUALIFICATION
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#080808]/90 border border-[#392630] text-[11px] font-mono text-[#A99DA2]">
                      <Calendar className="w-3 h-3 text-[#B76E79]" />
                      <span>2023 – 2027</span>
                    </span>
                  </div>

                  <h4 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#F5F1F2] group-hover:text-[#B76E79] transition-colors duration-300 leading-tight">
                    B.E. Computer Science and Engineering
                  </h4>

                  <p className="inline-flex items-center gap-2 text-sm sm:text-base font-sans text-[#E8DCE0] font-semibold">
                    <MapPin className="w-4 h-4 text-[#B76E79] shrink-0" />
                    <span>National Engineering College, Kovilpatti</span>
                  </p>

                  <p className="text-sm font-sans text-[#A99DA2] leading-relaxed max-w-2xl">
                    Comprehensive curriculum covering Data Structures &amp; Algorithms, Object-Oriented Programming (Java, C++), Database Management Systems, Computer Networks, Operating Systems, and Distributed Computing.
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-4">
                  <div className="flex-1 p-6 rounded-xl bg-[#080808]/90 border border-[#70243F]/55 shadow-[inset_0_1px_1px_rgba(232,220,224,0.08)]">
                    <span className="text-[10px] font-mono text-[#A99DA2] uppercase tracking-[0.18em] block mb-2">
                      CUMULATIVE PERFORMANCE
                    </span>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-4xl sm:text-5xl font-serif font-extrabold tracking-tight text-[#F5F1F2]">
                        8.38
                      </span>
                      <span className="text-base font-mono text-[#B76E79] font-bold">
                        / 10 CGPA
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 p-6 rounded-xl bg-[#080808]/90 border border-[#392630] shadow-[inset_0_1px_1px_rgba(232,220,224,0.06)]">
                    <span className="text-[10px] font-mono text-[#A99DA2] uppercase tracking-[0.18em] block mb-2">
                      CURRENT STATUS
                    </span>
                    <span className="text-lg sm:text-xl font-serif font-bold text-[#F5F1F2] leading-snug block">
                      Final-Year CSE Undergraduate
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Card3D>
        </motion.article>

        {/* 2. Secondary Milestones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {secondaryMilestones.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                className="group h-full"
              >
                <Card3D
                  maxTilt={3}
                  hoverLift={-5}
                  hoverScale={1.008}
                  glow={true}
                  glowColor="rgba(112, 36, 63, 0.20)"
                  className="h-full"
                >
                  <div className="h-full p-[1px] rounded-2xl bg-gradient-to-br from-[#392630] via-[#392630]/60 to-[#70243F]/30 hover:from-[#8F3555] hover:via-[#70243F]/50 hover:to-[#B76E79]/45 transition-all duration-500 shadow-[0_14px_35px_rgba(0,0,0,0.55)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.75)]">
                  <div className="relative h-full rounded-[15px] bg-gradient-to-br from-[#21151B]/90 via-[#171217]/95 to-[#110D10]/95 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/18 to-transparent pointer-events-none"
                    />

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#080808] border border-[#392630] group-hover:border-[#8F3555] flex items-center justify-center shrink-0 transition-colors">
                            <Icon className="w-5 h-5 text-[#B76E79]" />
                          </div>
                          <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#B76E79] font-semibold">
                            {item.tag}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#080808]/90 border border-[#392630] text-[11px] font-mono text-[#A99DA2]">
                          <Calendar className="w-3 h-3 text-[#B76E79]" />
                          <span>{item.duration}</span>
                        </span>
                      </div>

                      <div>
                        <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#F5F1F2] group-hover:text-[#B76E79] transition-colors leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-xs font-mono text-[#A99DA2] mt-1.5">
                          {item.stream}
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#392630] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="inline-flex items-start gap-2 text-xs sm:text-sm font-sans text-[#A99DA2] leading-snug">
                        <MapPin className="w-3.5 h-3.5 text-[#B76E79] shrink-0 mt-0.5" />
                        <span>{item.institution}</span>
                      </p>

                      {item.scoreValue && (
                        <div className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[#080808]/95 border border-[#70243F]/55 shrink-0">
                          <span className="text-[9px] font-mono text-[#A99DA2] uppercase tracking-widest block">
                            {item.scoreLabel}
                          </span>
                          <span className="text-xl font-serif font-bold text-[#E8DCE0]">
                            {item.scoreValue}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                </Card3D>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Education;
