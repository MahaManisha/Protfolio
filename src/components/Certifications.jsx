import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  Award,
  ExternalLink,
  Cloud,
  Lock,
  Network,
  Sparkles,
  Calendar
} from 'lucide-react';

const CERT_GROUPS = [
  {
    id: 'honors',
    category: 'Honors & Achievements',
    subtitle: 'National academic recognition',
    icon: Award,
    accentSilver: true,
    items: [
      {
        name: 'NPTEL Discipline Star',
        issuer: 'NPTEL / IIT Madras',
        year: null,
        badge: 'HONOR',
        featured: true,
        link: null
      }
    ]
  },
  {
    id: 'cloud-iot',
    category: 'Cloud & IoT Systems',
    subtitle: 'Distributed cloud & industrial telemetry',
    icon: Cloud,
    accentSilver: false,
    items: [
      {
        name: 'Cloud Computing',
        issuer: 'NPTEL',
        year: null,
        badge: null,
        featured: false,
        link: null
      },
      {
        name: 'IoT & IIoT 4.0',
        issuer: 'NPTEL',
        year: null,
        badge: null,
        featured: false,
        link: null
      }
    ]
  },
  {
    id: 'security-cryptography',
    category: 'Security & Cryptography',
    subtitle: 'Applied encryption & online privacy',
    icon: Lock,
    accentSilver: true,
    items: [
      {
        name: 'Cryptography',
        issuer: 'Infosys Springboard',
        year: 'May 2025',
        badge: null,
        featured: true,
        link: null
      },
      {
        name: 'Privacy & Security in Online Social Media',
        issuer: 'NPTEL',
        year: null,
        badge: null,
        featured: false,
        link: null
      }
    ]
  },
  {
    id: 'networking-skills',
    category: 'Networking & Technical Skills',
    subtitle: 'Diagnostics & infrastructure fundamentals',
    icon: Network,
    accentSilver: false,
    items: [
      {
        name: 'Troubleshooting',
        issuer: 'Cisco Networking Academy',
        year: null,
        badge: null,
        featured: false,
        link: null
      }
    ]
  }
];

const CertificateCategoryCard = ({ group, index, disableTilt }) => {
  const Icon = group.icon;
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, hovered: false });

  const handleMouseMove = (event) => {
    if (disableTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - relY) * 5,
      rotateY: (relX - 0.5) * 5,
      glowX: relX * 100,
      glowY: relY * 100,
      hovered: true
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      hovered: false
    }));
  };

  const countLabel = `${group.items.length} ${group.items.length === 1 ? 'CREDENTIAL' : 'CREDENTIALS'}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: 'easeOut' }}
      style={{ perspective: 1200 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          disableTilt
            ? undefined
            : {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
                y: tilt.hovered ? -5 : 0
              }
        }
        transition={{ type: 'spring', stiffness: 220, damping: 22, mass: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="group relative h-full p-[1px] rounded-2xl bg-gradient-to-br from-[#70243F]/70 via-[#392630] to-[#E8DCE0]/25 hover:from-[#B76E79]/80 hover:via-[#8F3555] hover:to-[#E8DCE0]/45 transition-colors duration-500 shadow-[0_22px_55px_rgba(0,0,0,0.75)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.9),0_0_32px_rgba(143,53,85,0.24)]"
      >
        <div className="relative h-full rounded-[15px] bg-gradient-to-br from-[#1C1117]/95 via-[#110C10]/97 to-[#080808]/98 backdrop-blur-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-[inset_0_1px_0_rgba(232,220,224,0.08)]">
          {/* Top champagne chamfer specular line */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-7 right-7 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/30 to-transparent pointer-events-none"
          />

          {/* Subtle dynamic burgundy rim glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{
              opacity: tilt.hovered && !disableTilt ? 0.9 : 0.35,
              background: `radial-gradient(420px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(143, 53, 85, 0.14), transparent 65%)`
            }}
          />

          <div className="relative z-10">
            {/* Category Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#392630]/85 mb-6">
              <div className="flex items-center gap-3.5">
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#21151B] via-[#120D11] to-[#080808] border border-[#392630] group-hover:border-[#8F3555] flex items-center justify-center shrink-0 transition-colors shadow-[0_8px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(232,220,224,0.14)]">
                  <Icon
                    className={`w-5 h-5 ${
                      group.accentSilver ? 'text-[#E8DCE0]' : 'text-[#B76E79]'
                    } group-hover:scale-105 transition-transform duration-300`}
                  />
                </div>
                <div>
                  <h4 className="text-base sm:text-lg font-serif font-bold uppercase tracking-tight text-[#F5F1F2] group-hover:text-[#E8DCE0] transition-colors">
                    {group.category}
                  </h4>
                  <p className="text-xs font-sans text-[#A99DA2] mt-0.5">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <span className="text-[11px] font-mono tracking-wider text-[#E8DCE0] bg-[#080808]/90 border border-[#392630] group-hover:border-[#70243F] px-3 py-1 rounded-full shrink-0 transition-colors">
                {countLabel}
              </span>
            </div>

            {/* Certificate Entries */}
            <div className="space-y-3.5">
              {group.items.map((cert) => (
                <div
                  key={`${group.id}-${cert.name}`}
                  className={`relative p-4 sm:p-5 rounded-xl border transition-all duration-300 ${
                    cert.featured
                      ? 'bg-gradient-to-br from-[#21151B]/85 via-[#171015]/92 to-[#0C080B]/95 border-[#70243F]/75 shadow-[0_10px_25px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(232,220,224,0.10)] hover:border-[#B76E79]/65'
                      : 'bg-[#080808]/80 border-[#392630]/85 hover:border-[#8F3555]/70 hover:bg-[#120C10]/90'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h5 className="font-editorial font-semibold text-[#F5F1F2] text-base sm:text-[17px] tracking-tight leading-snug">
                          {cert.name}
                        </h5>
                        {cert.badge && (
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono px-2 py-0.5 rounded-full bg-[#381322] text-[#E8DCE0] border border-[#B76E79]/45 font-bold uppercase tracking-widest">
                            <Sparkles className="w-2.5 h-2.5 text-[#B76E79]" />
                            {cert.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A99DA2] font-sans">
                        <span className="text-[#E8DCE0]/85 font-medium">{cert.issuer}</span>
                        {cert.link && (
                          <>
                            <span className="text-[#392630]" aria-hidden="true">
                              &bull;
                            </span>
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-[#B76E79] hover:text-[#E8DCE0] font-mono text-[11px] transition-colors"
                              data-cursor="link"
                            >
                              <span>View Certificate</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>

                    {cert.year && (
                      <span className="self-start inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#110D10] text-[#E8DCE0] border border-[#392630] font-semibold shrink-0">
                        <Calendar className="w-3 h-3 text-[#B76E79]" />
                        <span>{cert.year}</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};

const Certifications = () => {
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

  const totalCredentials = CERT_GROUPS.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  return (
    <section
      id="certifications"
      className="relative py-20 sm:py-24 bg-[#110D10] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      {/* Volumetric burgundy ambient lighting */}
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full blur-[190px] pointer-events-none opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(112, 36, 63, 0.35) 0%, transparent 72%)'
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full blur-[180px] pointer-events-none opacity-15"
        style={{
          background:
            'radial-gradient(circle, rgba(183, 110, 121, 0.28) 0%, transparent 72%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Section Counter Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[1.5px] bg-[#8F3555]" />
          <span className="text-xs font-mono tracking-[0.2em] text-[#B76E79] uppercase font-bold">
            07 / ACCREDITATIONS &amp; CREDENTIALS
          </span>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-3xl sm:text-5xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[1.08]">
              CERTIFICATES &amp;{' '}
              <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">
                ACHIEVEMENTS
              </span>
            </h3>
            <p className="mt-3 text-[#A99DA2] text-sm sm:text-base max-w-2xl font-sans leading-relaxed">
              Verified certifications and academic honors spanning cloud systems, industrial IoT, applied cryptography, online privacy, and networking.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#E8DCE0] bg-[#171217]/95 border border-[#392630] px-4 py-2 self-start lg:self-auto rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.45)] shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E8DCE0]" />
            <span>{totalCredentials} CREDENTIALS</span>
            <span className="text-[#392630]" aria-hidden="true">
              |
            </span>
            <span className="text-[#B76E79]">{CERT_GROUPS.length} CATEGORIES</span>
          </div>
        </motion.div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8 items-stretch">
          {CERT_GROUPS.map((group, idx) => (
            <CertificateCategoryCard
              key={group.id}
              group={group}
              index={idx}
              disableTilt={Boolean(shouldReduceMotion) || isCoarsePointer}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
