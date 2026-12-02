import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight, CheckCircle2, Calendar } from 'lucide-react';

// Minimal geometric organization emblems matching the dark navy & coral-red editorial palette
const OrgLogo = ({ type }) => {
  const monograms = {
    infosys: { label: 'IS', accent: '#FF634E' },
    freelancer: { label: 'FL', accent: '#FF9A80' }
  };

  const badge = monograms[type] || { label: 'EX', accent: '#FF634E' };

  return (
    <span
      className="font-mono text-xs font-extrabold tracking-tight"
      style={{ color: badge.accent }}
    >
      {badge.label}
    </span>
  );
};

const Experience = () => {
  const experiences = [
    {
      id: 'infosys',
      organization: 'Infosys Springboard',
      logoType: 'infosys',
      role: 'Software Engineering Intern',
      period: '2026',
      type: 'Enterprise Internship',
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
      logoType: 'freelancer',
      role: 'Freelance Full Stack Developer',
      period: '2024 – Present',
      type: 'Freelance Development',
      link: 'https://www.fiverr.com/s/P2KwBXA',
      linkLabel: 'View Profile',
      highlights: [
        'Developing responsive web applications and full-stack solutions for client requirements.',
        'Working with React.js, Node.js, Express.js, MongoDB and MySQL.',
        'Managing project development, implementation and delivery.'
      ],
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL']
    }
  ];

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 bg-[#101525] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.10)] select-none"
    >
      {/* Subtle Ambient Radial Light */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full blur-[180px] pointer-events-none opacity-15"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 99, 78, 0.25) 0%, transparent 72%)'
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[1.5px] bg-[#FF634E]" />
          <span className="text-xs font-mono tracking-[0.2em] text-[#FF634E] uppercase font-bold">
            05 / PROFESSIONAL EXPERIENCE
          </span>
        </motion.div>

        {/* Section Heading & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-3xl sm:text-5xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-[1.08]">
              WHERE LEARNING MEETS{' '}
              <span className="text-[#FF634E]">ENGINEERING</span>
            </h3>
            <p className="mt-3 text-[#A8B0BF] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              Building real-world solutions through internships, projects and continuous learning.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F4F1EA] bg-[#141B2D]/90 border border-[rgba(255,255,255,0.12)] px-4 py-2 self-start md:self-auto rounded-full shrink-0">
            <Briefcase className="w-3.5 h-3.5 text-[#FF634E]" />
            <span>2 PROFESSIONAL EXPERIENCES</span>
          </div>
        </motion.div>

        {/* Vertical Experience Timeline */}
        <div className="relative pl-7 sm:pl-11 space-y-7">
          {/* Continuous Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[15px] top-4 bottom-4 w-[1.5px] bg-gradient-to-b from-[#FF634E]/60 via-[rgba(255,255,255,0.14)] to-transparent"
          />

          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="relative group"
            >
              {/* Timeline Node Indicator */}
              <div className="absolute -left-[25px] sm:-left-[35px] top-7 w-3.5 h-3.5 rounded-full bg-[#101525] border-2 border-[#FF634E] group-hover:bg-[#FF634E] group-hover:scale-110 transition-all duration-300 shadow-[0_0_10px_rgba(255,99,78,0.45)]" />

              {/* Editorial Experience Card */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#141B2D]/80 backdrop-blur-xl border border-[rgba(255,255,255,0.10)] hover:border-[#FF634E]/55 transition-all duration-300 shadow-[0_14px_35px_rgba(0,0,0,0.35)] hover:-translate-y-1">
                
                {/* Top Meta Bar: Logo + Organization + Duration + Link */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[rgba(255,255,255,0.08)]">
                  <div className="flex items-start sm:items-center gap-3.5">
                    {/* Organization Logo Badge */}
                    <div className="w-11 h-11 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.14)] group-hover:border-[#FF634E]/45 flex items-center justify-center shrink-0 shadow-inner transition-colors">
                      <OrgLogo type={exp.logoType} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-sans font-semibold text-[#F4F1EA]">
                          {exp.organization}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FF634E]/12 border border-[#FF634E]/25 text-[#FF9A80] uppercase tracking-wider">
                          {exp.type}
                        </span>
                      </div>
                      <h4 className="text-lg sm:text-xl font-serif font-bold text-[#F4F1EA] group-hover:text-[#FF634E] transition-colors mt-0.5">
                        {exp.role}
                      </h4>
                    </div>
                  </div>

                  {/* Right: Duration & Work Link */}
                  <div className="flex flex-wrap items-center gap-3 sm:justify-end shrink-0">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A8B0BF] bg-[#101525]/80 border border-[rgba(255,255,255,0.08)] px-3 py-1 rounded-lg">
                      <Calendar className="w-3.5 h-3.5 text-[#FF634E]" />
                      <span>{exp.period}</span>
                    </span>

                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#FF634E] hover:text-[#FF9A80] px-3 py-1 rounded-lg bg-[#FF634E]/10 hover:bg-[#FF634E]/20 border border-[#FF634E]/30 transition-colors"
                        data-cursor="link"
                      >
                        <span>{exp.linkLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Concise Responsibility & Achievement Points */}
                <div className="pt-5 space-y-2.5">
                  {exp.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FF634E] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm font-sans text-[#A8B0BF] leading-relaxed group-hover:text-[#F4F1EA]/90 transition-colors">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Technologies Used */}
                <div className="flex flex-wrap gap-1.5 pt-5 mt-5 border-t border-[rgba(255,255,255,0.07)]">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#101525] border border-[rgba(255,255,255,0.09)] text-[#F4F1EA]/90 group-hover:border-[#FF634E]/35 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
