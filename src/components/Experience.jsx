import { motion } from 'framer-motion';
import {
  Briefcase,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
  Building2,
  Cpu
} from 'lucide-react';
import Card3D from './Card3D';

const Experience = () => {
  const experiences = [
    {
      id: 'infosys',
      organization: 'Infosys Springboard',
      role: 'Software Engineering Intern',
      period: '2026',
      category: 'Enterprise Internship',
      icon: Building2,
      link: 'https://github.com/MahaManisha/Government-Subsidy-Grant-Disbursement-Tracking-System.git',
      linkLabel: 'View Project',
      highlights: [
        'Developed a Government Subsidy & Grant Tracking System using Spring Boot, Java and PostgreSQL.',
        'Implemented role-based authentication, eligibility workflows and application tracking.',
        'Worked on backend APIs, database integration and full-stack development.'
      ],
      skills: ['Java', 'Spring Boot', 'PostgreSQL', 'React.js', 'Spring Security', 'JWT']
    },
    {
      id: 'freelancer',
      organization: 'Freelancer',
      role: 'Freelance Full Stack & AI/ML Developer',
      period: '2024 – Present',
      category: 'FREELANCE ENGINEERING',
      icon: Cpu,
      link: 'https://www.fiverr.com/s/P2KwBXA',
      linkLabel: 'View Profile',
      highlights: [
        'Developed responsive full-stack web applications using React.js, Node.js, Express.js and modern frontend technologies.',
        'Built backend services, REST APIs, database integrations and secure authentication workflows.',
        'Developed AI/ML solutions involving Python, Machine Learning, Deep Learning and Computer Vision.',
        'Integrated intelligent features, predictive models and AI-powered functionality into practical applications.',
        'Managed project development, implementation, testing and delivery.'
      ],
      skillGroups: [
        {
          label: 'Full Stack & Databases',
          items: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs']
        },
        {
          label: 'AI / ML & Computer Vision',
          items: ['Python', 'Machine Learning', 'Deep Learning', 'OpenCV', 'Computer Vision']
        }
      ]
    }
  ];

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 bg-[#110D10] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(112, 36, 63, 0.32) 0%, transparent 72%)'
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
            05 / PROFESSIONAL EXPERIENCE
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-3xl sm:text-5xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[1.08]">
              WHERE LEARNING MEETS{' '}
              <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">ENGINEERING</span>
            </h3>
            <p className="mt-3 text-[#A99DA2] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              Building real-world solutions through internships, projects and continuous learning.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#E8DCE0] bg-[#171217] border border-[#392630] px-4 py-2 self-start md:self-auto rounded-full shrink-0">
            <Briefcase className="w-3.5 h-3.5 text-[#B76E79]" />
            <span>2 PROFESSIONAL EXPERIENCES</span>
          </div>
        </motion.div>

        {/* Refined Hairline Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8">
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[13px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-[#8F3555]/70 via-[#392630] to-transparent"
          />

          {experiences.map((exp, idx) => {
            const Icon = exp.icon;
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.08, duration: 0.55, ease: 'easeOut' }}
                className="relative group"
              >
                <div className="absolute -left-[22px] sm:-left-[31px] top-8 w-2.5 h-2.5 rounded-full bg-[#110D10] ring-2 ring-[#8F3555] group-hover:bg-[#B76E79] group-hover:ring-[#E8DCE0] transition-all duration-300" />

                <Card3D
                  maxTilt={2}
                  hoverLift={-4}
                  hoverScale={1.004}
                  glow={true}
                  glowColor="rgba(112, 36, 63, 0.22)"
                >
                  <div className="p-[1px] rounded-2xl bg-gradient-to-br from-[#392630] via-[#392630]/60 to-[#70243F]/45 group-hover:from-[#8F3555] group-hover:via-[#70243F]/60 group-hover:to-[#B76E79]/60 transition-all duration-500 shadow-[0_18px_42px_rgba(0,0,0,0.60)] group-hover:shadow-[0_24px_52px_rgba(0,0,0,0.75),0_0_26px_rgba(112,36,63,0.22)]">
                  <div className="relative rounded-[15px] bg-gradient-to-br from-[#21151B]/95 via-[#171217]/98 to-[#110D10]/98 p-6 sm:p-8 overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/22 to-transparent pointer-events-none"
                    />

                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 border-b border-[#392630]">
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#080808] border border-[#392630] group-hover:border-[#8F3555] flex items-center justify-center shrink-0 transition-colors duration-300">
                          <Icon className="w-5 h-5 text-[#B76E79]" />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2.5 mb-1">
                            <span className="text-sm sm:text-base font-sans font-semibold text-[#E8DCE0] tracking-tight">
                              {exp.organization}
                            </span>
                            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#381322]/90 border border-[#70243F]/60 text-[#E8DCE0] uppercase tracking-widest font-semibold">
                              {exp.category}
                            </span>
                          </div>
                          <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#F5F1F2] group-hover:text-[#B76E79] transition-colors duration-300 leading-snug">
                            {exp.role}
                          </h4>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 md:justify-end shrink-0 pt-0.5">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#A99DA2] bg-[#080808]/90 border border-[#392630] px-3 py-1 rounded-full">
                          <Calendar className="w-3 h-3 text-[#B76E79]" />
                          <span>{exp.period}</span>
                        </span>

                        {exp.link && (
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#E8DCE0] hover:text-[#F5F1F2] bg-[#381322] hover:bg-[#70243F] border border-[#70243F] hover:border-[#B76E79] px-3 py-1 rounded-full transition-all duration-300"
                            data-cursor="link"
                          >
                            <span>{exp.linkLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="pt-6 space-y-3">
                      {exp.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-[#8F3555] shrink-0 mt-0.5" />
                          <p className="text-sm font-sans text-[#A99DA2] leading-relaxed group-hover:text-[#F5F1F2]/90 transition-colors duration-300">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-7 pt-6 border-t border-[#392630]">
                      {exp.skillGroups ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          {exp.skillGroups.map((group) => (
                            <div key={group.label} className="space-y-2.5">
                              <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#A99DA2] font-semibold block">
                                {group.label}
                              </span>
                              <div className="flex flex-wrap gap-1.5">
                                {group.items.map((skill) => (
                                  <span
                                    key={skill}
                                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#080808]/90 border border-[#392630] text-[#E8DCE0] group-hover:border-[#8F3555]/50 transition-colors"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#A99DA2] font-semibold block">
                            Core Technologies
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.skills.map((skill) => (
                              <span
                                key={skill}
                                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#080808]/90 border border-[#392630] text-[#E8DCE0] group-hover:border-[#8F3555]/50 transition-colors"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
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

export default Experience;
