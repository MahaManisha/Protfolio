import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Send,
  Check,
  Copy,
  GraduationCap,
  Globe,
  Briefcase,
  Phone,
  PhoneCall,
  MessageCircle
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, FiverrIcon } from './Icons';

const OPPORTUNITY_HIGHLIGHTS = [
  {
    id: 'college',
    title: 'College Projects',
    description: 'Academic projects, final-year projects and technical solutions.',
    icon: GraduationCap
  },
  {
    id: 'business',
    title: 'Business Websites',
    description: 'Modern, responsive websites and custom web applications for businesses.',
    icon: Globe
  },
  {
    id: 'work',
    title: 'Work Opportunities',
    description:
      'Internships, freelance projects, collaborations and entry-level software engineering opportunities.',
    icon: Briefcase
  }
];

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const email = 'mahamanisha2005@gmail.com';
  const phoneDisplay = '+91 9025425900';
  const phoneHref = 'tel:+919025425900';
  const whatsappHref = 'https://wa.me/919025425900';

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[#080808] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      {/* Matte Obsidian Ambient Burgundy Stage Lighting */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 -left-24 w-[520px] h-[520px] rounded-full blur-[180px] pointer-events-none opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(112, 36, 63, 0.38) 0%, rgba(56, 19, 34, 0.16) 55%, transparent 78%)'
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-12 right-0 w-[560px] h-[460px] rounded-full blur-[190px] pointer-events-none opacity-22"
        style={{
          background:
            'radial-gradient(ellipse, rgba(143, 53, 85, 0.30) 0%, rgba(56, 19, 34, 0.14) 55%, transparent 80%)'
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        {/* Eyebrow & Hero Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-12 sm:mb-16 max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1.5px] bg-gradient-to-r from-[#70243F] to-[#B76E79]" />
            <span className="text-xs font-mono tracking-[0.22em] text-[#B76E79] uppercase font-bold">
              08 / INITIATE CONTACT
            </span>
          </div>

          <h3 className="text-4xl sm:text-5xl lg:text-6xl font-editorial font-bold uppercase tracking-tight leading-[1.06] text-[#F5F1F2] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
            <span className="bg-gradient-to-b from-[#F5F1F2] via-[#E8DCE0] to-[#B8A8AF] bg-clip-text text-transparent">
              LET&apos;S CREATE{' '}
            </span>
            <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(143,53,85,0.32)]">
              SOMETHING GREAT
            </span>{' '}
            <span className="bg-gradient-to-b from-[#F5F1F2] via-[#E8DCE0] to-[#B8A8AF] bg-clip-text text-transparent">
              TOGETHER.
            </span>
          </h3>
        </motion.div>

        {/* Balanced Two-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* LEFT COLUMN: Portrait, Introduction, Service Cards & Direct Links */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Prominent 3D Glass Portrait + Personal Intro */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-7 sm:gap-8 items-center">
              {/* 3D Floating Portrait Frame */}
              <div className="sm:col-span-5 flex flex-col items-center sm:items-start">
                <div className="relative w-full max-w-[260px] sm:max-w-none" style={{ perspective: '1000px' }}>
                  {/* Subtle Burgundy Ambient Halo behind Portrait */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-3xl blur-2xl opacity-55 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 45%, rgba(143, 53, 85, 0.52) 0%, rgba(56, 19, 34, 0.28) 55%, transparent 80%)'
                    }}
                  />

                  <motion.div
                    animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="group relative"
                  >
                    {/* Wine-Colored Illuminated Metallic Frame */}
                    <div className="p-[1.5px] rounded-[22px] bg-gradient-to-br from-[#B76E79]/75 via-[#70243F]/85 to-[#381322] shadow-[0_28px_60px_rgba(0,0,0,0.9),0_10px_28px_rgba(112,36,63,0.34)] group-hover:shadow-[0_32px_70px_rgba(0,0,0,0.95),0_12px_34px_rgba(143,53,85,0.42)] transition-all duration-500">
                      {/* Frosted Obsidian Glass Bezel */}
                      <div className="relative p-2 rounded-[20.5px] bg-gradient-to-br from-[#1C1117]/95 via-[#120C10]/98 to-[#090709] backdrop-blur-xl">
                        {/* Champagne Top Specular Edge */}
                        <div
                          aria-hidden="true"
                          className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/40 to-transparent pointer-events-none z-20"
                        />

                        <div className="relative aspect-[3/4] w-full rounded-[14px] overflow-hidden bg-[#0B080A] border border-[#392630]/80">
                          <img
                            src="/contact-portrait.jpg"
                            alt="Maha Manisha M portrait"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-[#381322]/10 pointer-events-none"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Soft Ambient Floor Shadow */}
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-3 h-3 w-4/5 rounded-full blur-md opacity-70 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(ellipse, rgba(112, 36, 63, 0.45) 0%, rgba(0, 0, 0, 0.85) 65%, transparent 100%)'
                    }}
                  />
                </div>
              </div>

              {/* Introductory Paragraphs */}
              <div className="sm:col-span-7 space-y-4 text-sm sm:text-[15px] text-[#A99DA2] font-sans leading-[1.75]">
                <p className="text-[#E8DCE0] font-normal">
                  Have a{' '}
                  <span className="text-[#D49BA4] font-medium">
                    college project idea
                  </span>
                  , need a{' '}
                  <span className="text-[#E8DCE0] font-medium">
                    website for your business
                  </span>
                  , or looking for a{' '}
                  <span className="text-[#D49BA4] font-medium">
                    custom software solution
                  </span>
                  ? I&apos;d love to hear from you!
                </p>

                <p>
                  I&apos;m an{' '}
                  <span className="text-[#D49BA4] font-medium">
                    aspiring Software Engineer
                  </span>{' '}
                  and a{' '}
                  <span className="text-[#E8DCE0] font-medium">
                    passionate fresher
                  </span>{' '}
                  eager to work on real-world projects, collaborate with people, and turn creative ideas into practical solutions.
                </p>

                <p>
                  Whether you&apos;re a student, startup, business owner, or recruiter, I&apos;m always open to{' '}
                  <span className="text-[#D49BA4] font-medium">
                    new opportunities and exciting collaborations
                  </span>
                  .
                </p>
              </div>
            </div>

            {/* Elevated 3D Service Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {OPPORTUNITY_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="group p-[1px] rounded-2xl bg-gradient-to-br from-[#70243F]/55 via-[#392630]/85 to-[#21151B] hover:from-[#B76E79]/70 hover:via-[#8F3555]/75 hover:to-[#70243F]/70 transition-all duration-400 shadow-[0_14px_34px_rgba(0,0,0,0.65)] hover:shadow-[0_20px_44px_rgba(0,0,0,0.82),0_0_24px_rgba(112,36,63,0.22)] hover:-translate-y-1.5"
                  >
                    <div className="relative h-full p-5 rounded-[15px] bg-gradient-to-br from-[#1C1117]/92 via-[#140E12]/96 to-[#0B080A]/98 backdrop-blur-2xl overflow-hidden shadow-[inset_0_1px_0_rgba(232,220,224,0.08)]">
                      <div
                        aria-hidden="true"
                        className="absolute top-0 left-5 right-5 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/22 to-transparent pointer-events-none"
                      />

                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#21151B] to-[#080808] border border-[#392630] group-hover:border-[#8F3555] flex items-center justify-center mb-3.5 transition-colors shadow-[0_6px_14px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(232,220,224,0.1)]">
                        <Icon className="w-4 h-4 text-[#B76E79] group-hover:text-[#E8DCE0] transition-colors" />
                      </div>

                      <h4 className="text-[13px] font-serif font-bold uppercase tracking-wide text-[#F5F1F2] group-hover:text-[#E8DCE0] transition-colors mb-1.5">
                        {item.title}
                      </h4>

                      <p className="text-xs text-[#A99DA2] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Direct Email Card + Social Links */}
            <div className="space-y-4">
              <div className="p-[1px] rounded-2xl bg-gradient-to-r from-[#70243F]/60 via-[#392630] to-[#392630] hover:from-[#8F3555] hover:via-[#70243F]/60 hover:to-[#B76E79]/40 transition-colors duration-300 shadow-[0_16px_38px_rgba(0,0,0,0.65)]">
                <div className="p-5 sm:p-6 rounded-[15px] bg-gradient-to-br from-[#1A1116]/95 via-[#130D11]/97 to-[#0B080A] backdrop-blur-xl flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-3 rounded-xl bg-[#080808] border border-[#392630] text-[#B76E79] shrink-0 shadow-[inset_0_1px_0_rgba(232,220,224,0.08)]">
                      <Mail className="w-5 h-5 text-[#B76E79]" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#A99DA2] block mb-0.5">
                        DIRECT INQUIRIES
                      </span>
                      <a
                        href={`mailto:${email}`}
                        className="text-sm sm:text-base font-bold text-[#F5F1F2] hover:text-[#B76E79] transition-colors font-mono truncate block"
                      >
                        {email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="p-2.5 rounded-xl bg-[#080808] border border-[#392630] hover:border-[#8F3555] text-[#E8DCE0] transition-colors cursor-pointer shrink-0"
                    title="Copy email to clipboard"
                    data-cursor="pointer"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#B76E79]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#A99DA2]" />
                    )}
                  </button>
                </div>
              </div>

              {/* Phone & WhatsApp Card */}
              <div className="p-[1px] rounded-2xl bg-gradient-to-r from-[#70243F]/60 via-[#392630] to-[#392630] hover:from-[#8F3555] hover:via-[#70243F]/60 hover:to-[#B76E79]/40 transition-colors duration-300 shadow-[0_16px_38px_rgba(0,0,0,0.65)]">
                <div className="p-5 sm:p-6 rounded-[15px] bg-gradient-to-br from-[#1A1116]/95 via-[#130D11]/97 to-[#0B080A] backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="p-3 rounded-xl bg-[#080808] border border-[#392630] text-[#B76E79] shrink-0 shadow-[inset_0_1px_0_rgba(232,220,224,0.08)]">
                      <Phone className="w-5 h-5 text-[#B76E79]" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#A99DA2] block mb-0.5">
                        PHONE / WHATSAPP
                      </span>
                      <a
                        href={phoneHref}
                        className="text-sm sm:text-base font-bold text-[#F5F1F2] hover:text-[#B76E79] transition-colors font-mono block"
                        data-cursor="link"
                      >
                        {phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href={phoneHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#080808] border border-[#392630] hover:border-[#8F3555] hover:bg-[#21151B] text-[#E8DCE0] hover:text-[#F5F1F2] text-[11px] font-mono uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5"
                      data-cursor="link"
                      aria-label="Call +91 9025425900"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[#B76E79]" />
                      <span>Call Now</span>
                    </a>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#381322] to-[#70243F] hover:from-[#70243F] hover:to-[#8F3555] border border-[#B76E79]/40 hover:border-[#E8DCE0]/45 text-[#F5F1F2] text-[11px] font-mono uppercase tracking-wider transition-all duration-300 shadow-[0_4px_14px_rgba(112,36,63,0.3)] hover:-translate-y-0.5"
                      data-cursor="link"
                      aria-label="Chat on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#E8DCE0]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/MahaManisha"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171217]/95 border border-[#392630] hover:bg-[#381322] hover:border-[#8F3555] text-xs font-mono text-[#E8DCE0] hover:text-[#F5F1F2] transition-all duration-300 shadow-[0_8px_18px_rgba(0,0,0,0.45)] hover:-translate-y-0.5"
                  data-cursor="link"
                >
                  <GithubIcon size={16} className="text-[#B76E79]" />
                  <span>GitHub Profile</span>
                </a>

                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171217]/95 border border-[#392630] hover:bg-[#381322] hover:border-[#8F3555] text-xs font-mono text-[#E8DCE0] hover:text-[#F5F1F2] transition-all duration-300 shadow-[0_8px_18px_rgba(0,0,0,0.45)] hover:-translate-y-0.5"
                  data-cursor="link"
                >
                  <LinkedinIcon size={16} className="text-[#B76E79]" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://www.fiverr.com/s/P2KwBXA"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171217]/95 border border-[#392630] hover:bg-[#381322] hover:border-[#8F3555] text-xs font-mono text-[#E8DCE0] hover:text-[#F5F1F2] transition-all duration-300 shadow-[0_8px_18px_rgba(0,0,0,0.45)] hover:-translate-y-0.5"
                  data-cursor="link"
                >
                  <FiverrIcon size={16} className="text-[#B76E79]" />
                  <span>Fiverr Orders</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Elevated 3D Frosted Glass Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="p-[1px] rounded-3xl bg-gradient-to-br from-[#70243F]/75 via-[#392630] to-[#B76E79]/35 shadow-[0_28px_65px_rgba(0,0,0,0.85),0_0_32px_rgba(112,36,63,0.18)]">
              <form
                onSubmit={handleSubmit}
                className="relative p-7 sm:p-9 lg:p-10 rounded-[23px] bg-gradient-to-br from-[#1C1117]/95 via-[#130D11]/98 to-[#0B080A] backdrop-blur-2xl space-y-5 overflow-hidden shadow-[inset_0_1px_0_rgba(232,220,224,0.1)]"
              >
                {/* Champagne Top Chamfer Highlight */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#E8DCE0]/30 to-transparent pointer-events-none"
                />

                <div>
                  <label className="block text-[11px] font-mono tracking-[0.16em] uppercase text-[#E8DCE0]/85 mb-2 font-semibold">
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Elena Rostova"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#080808]/95 border border-[#392630] hover:border-[#70243F]/70 text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#B76E79]/75 focus:ring-2 focus:ring-[#8F3555]/25 transition-all placeholder:text-[#A99DA2]/50 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-[0.16em] uppercase text-[#E8DCE0]/85 mb-2 font-semibold">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="e.g. elena@studio.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#080808]/95 border border-[#392630] hover:border-[#70243F]/70 text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#B76E79]/75 focus:ring-2 focus:ring-[#8F3555]/25 transition-all placeholder:text-[#A99DA2]/50 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-[0.16em] uppercase text-[#E8DCE0]/85 mb-2 font-semibold">
                    SUBJECT
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    placeholder="e.g. Full-Stack Architecture / Project Proposal"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#080808]/95 border border-[#392630] hover:border-[#70243F]/70 text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#B76E79]/75 focus:ring-2 focus:ring-[#8F3555]/25 transition-all placeholder:text-[#A99DA2]/50 shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-[0.16em] uppercase text-[#E8DCE0]/85 mb-2 font-semibold">
                    PROJECT SPECIFICATION OR MESSAGE
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Outline your vision, engineering requirements, or timeline..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#080808]/95 border border-[#392630] hover:border-[#70243F]/70 text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#B76E79]/75 focus:ring-2 focus:ring-[#8F3555]/25 transition-all placeholder:text-[#A99DA2]/50 resize-none shadow-[inset_0_2px_6px_rgba(0,0,0,0.65)]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sent}
                  className="gloss-button w-full py-4 rounded-xl bg-gradient-to-r from-[#381322] via-[#70243F] to-[#8F3555] hover:from-[#561B31] hover:via-[#8F3555] hover:to-[#9F3D61] border border-[#B76E79]/50 hover:border-[#E8DCE0]/55 text-[#F5F1F2] font-serif font-bold tracking-[0.16em] uppercase text-sm transition-all duration-300 shadow-[0_12px_28px_rgba(0,0,0,0.65),0_4px_18px_rgba(112,36,63,0.45),inset_0_1px_0_rgba(232,220,224,0.22)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(0,0,0,0.75),0_6px_22px_rgba(143,53,85,0.5)] flex items-center justify-center gap-2.5 cursor-pointer"
                  data-cursor="pointer"
                >
                  {sent ? (
                    <>
                      <Check className="w-4 h-4 text-[#E8DCE0]" />
                      <span>TRANSMISSION RECEIVED</span>
                    </>
                  ) : (
                    <>
                      <span>SEND MESSAGE</span>
                      <Send className="w-4 h-4 text-[#E8DCE0]" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
