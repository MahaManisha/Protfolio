import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, ExternalLink, Cloud, Database, Lock } from 'lucide-react';

const Certifications = () => {
  const certGroups = [
    {
      category: "Honors & Achievements",
      icon: <Award className="w-5 h-5 text-[#FF634E]" />,
      items: [
        { 
          name: "NPTEL Discipline Star", 
          issuer: "NPTEL / IIT Madras", 
          year: "2025", 
          featured: true,
          link: "https://drive.google.com/file/d/1your-discipline-star-id/view?usp=sharing"
        },
        { 
          name: "Technical English for Engineers", 
          issuer: "NPTEL", 
          year: "2024", 
          featured: false,
          link: "https://drive.google.com/file/d/1your-technical-english-id/view?usp=sharing"
        }
      ]
    },
    {
      category: "Security & Cryptography",
      icon: <Lock className="w-5 h-5 text-[#FF9A80]" />,
      items: [
        { 
          name: "Cryptography", 
          issuer: "Infosys Springboard", 
          year: "2025", 
          featured: true,
          link: null
        },
        { 
          name: "Privacy & Security in Online Social Media", 
          issuer: "NPTEL", 
          year: "2025", 
          featured: false,
          link: "https://drive.google.com/file/d/1your-privacy-security-id/view?usp=sharing"
        }
      ]
    },
    {
      category: "Cloud & IoT Systems",
      icon: <Cloud className="w-5 h-5 text-[#FF634E]" />,
      items: [
        { 
          name: "Cloud Computing", 
          issuer: "NPTEL / IIT Kharagpur", 
          year: "2024", 
          featured: false,
          link: "https://drive.google.com/file/d/1your-cloud-computing-id/view?usp=sharing"
        },
        { 
          name: "Introduction to IoT", 
          issuer: "NPTEL", 
          year: "2024", 
          featured: false,
          link: "https://drive.google.com/file/d/1your-iot-id/view?usp=sharing"
        },
        { 
          name: "Industrial IoT 4.0", 
          issuer: "NPTEL", 
          year: "2024", 
          featured: false,
          link: "https://drive.google.com/file/d/1your-iiot-id/view?usp=sharing"
        }
      ]
    },
    {
      category: "Databases & Algorithms",
      icon: <Database className="w-5 h-5 text-[#FF9A80]" />,
      items: [
        { 
          name: "MongoDB Certification", 
          issuer: "MongoDB University", 
          year: "2024", 
          featured: true,
          link: null
        },
        { 
          name: "The Joy of Computing using Python", 
          issuer: "NPTEL / IIT Madras", 
          year: "2023", 
          featured: false,
          link: "https://drive.google.com/file/d/1your-joy-of-computing-id/view?usp=sharing"
        },
        { 
          name: "Network Troubleshooting", 
          issuer: "Cisco Networking Academy", 
          year: "2024", 
          featured: false,
          link: null
        }
      ]
    }
  ];

  return (
    <section 
      id="certifications" 
      className="relative py-16 sm:py-20 bg-[#101525] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Counter Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-[#FF634E]"></span>
          <span className="text-xs font-mono tracking-widest text-[#FF634E] uppercase font-bold">
            07 / ACCREDITATIONS &amp; CREDENTIALS
          </span>
        </motion.div>

        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h3 className="text-4xl sm:text-6xl font-serif font-black uppercase tracking-tight text-[#F4F1EA]">
              INDUSTRY <span className="text-[#FF634E]">CERTIFICATIONS</span>
            </h3>
            <p className="mt-2 text-[#A8B0BF] text-sm sm:text-base max-w-xl font-normal">
              Verified credentials across cloud systems, cryptography, distributed databases, and IoT.
            </p>
          </div>

          <div className="text-xs font-mono text-[#F4F1EA] flex items-center gap-2 bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] px-3.5 py-1.5 self-start md:self-auto rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF634E]" />
            <span>VERIFIED ACADEMIC CREDENTIALS</span>
          </div>
        </motion.div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="p-8 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-colors shadow-[0_20px_45px_rgba(0,0,0,0.4)] relative overflow-hidden"
            >
              {/* Category Header */}
              <div className="flex items-center justify-between pb-5 border-b border-[rgba(255,255,255,0.10)] mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)]">
                    {group.icon}
                  </div>
                  <h4 className="text-lg font-serif font-bold uppercase tracking-tight text-[#F4F1EA]">
                    {group.category}
                  </h4>
                </div>
                <span className="text-xs font-mono text-[#A8B0BF]">
                  {group.items.length} AWARDS
                </span>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {group.items.map((cert, i) => (
                  <div
                    key={i}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-all ${
                      cert.featured
                        ? 'bg-[#101525] border-[#FF634E]/40 shadow-sm'
                        : 'bg-[#101525]/60 border-[rgba(255,255,255,0.08)] hover:border-[#FF634E]/30'
                    }`}
                  >
                    <div className="mb-2 sm:mb-0">
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-[#F4F1EA] text-sm sm:text-base uppercase tracking-tight">
                          {cert.name}
                        </span>
                        {cert.featured && (
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-[#FF634E] text-[#141B2D] font-bold uppercase tracking-widest">
                            ELITE
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-[#A8B0BF] font-normal mt-0.5">
                        <span>{cert.issuer}</span>
                        {cert.link && (
                          <>
                            <span>•</span>
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#FF634E] hover:text-[#FF9A80] flex items-center gap-0.5 font-mono"
                              data-cursor="link"
                            >
                              <span>Certificate</span>
                              <ExternalLink className="w-3 h-3 text-[#FF634E]" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>

                    <span className="self-start sm:self-auto text-xs font-mono px-2.5 py-1 rounded bg-[#1C2639] text-[#F4F1EA] border border-[rgba(255,255,255,0.12)] font-semibold">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
