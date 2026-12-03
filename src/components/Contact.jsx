import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, Check, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon, FiverrIcon } from './Icons';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const email = "mahamanisha2005@gmail.com";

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
      className="relative py-16 sm:py-20 bg-[#080808] text-[#F5F1F2] overflow-hidden border-t border-[#392630] select-none"
    >
      {/* Background Radial Burgundy Glow */}
      <div 
        aria-hidden="true" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[850px] h-[350px] rounded-full blur-[190px] pointer-events-none opacity-25"
        style={{ background: 'radial-gradient(ellipse, rgba(112, 36, 63, 0.35) 0%, transparent 80%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Counter Tag */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="w-8 h-[2px] bg-[#8F3555]"></span>
          <span className="text-xs font-mono tracking-widest text-[#B76E79] uppercase font-bold">
            08 / INITIATE CONTACT
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col justify-between space-y-8"
          >
            <div>
              <h3 className="text-4xl sm:text-6xl md:text-7xl font-serif font-extrabold uppercase tracking-tight text-[#F5F1F2] leading-[1.02]">
                LET'S BUILD <br />
                <span className="bg-gradient-to-r from-[#8F3555] via-[#B76E79] to-[#E8DCE0] bg-clip-text text-transparent">
                  SOMETHING
                </span> <br />
                EXTRAORDINARY.
              </h3>
              <p className="mt-6 text-base sm:text-lg text-[#A99DA2] font-normal max-w-md leading-relaxed">
                Have a platform architecture, full-stack application, freelance inquiry, or collaboration idea? Let's turn it into reality.
              </p>
            </div>

            {/* Direct Email Card */}
            <div className="p-6 rounded-2xl bg-[#171217]/95 border border-[#392630] hover:border-[#8F3555] transition-colors shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-[#080808] border border-[#392630] text-[#B76E79]">
                    <Mail className="w-5 h-5 text-[#B76E79]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#A99DA2] block">
                      DIRECT INQUIRIES
                    </span>
                    <a 
                      href={`mailto:${email}`}
                      className="text-sm sm:text-base font-bold text-[#F5F1F2] hover:text-[#B76E79] transition-colors font-mono"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-2.5 rounded-lg bg-[#080808] border border-[#392630] hover:border-[#8F3555] text-[#E8DCE0] transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  data-cursor="pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#B76E79]" /> : <Copy className="w-4 h-4 text-[#A99DA2]" />}
                </button>
              </div>
            </div>

            {/* Social Direct Links */}
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="https://github.com/MahaManisha"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171217] border border-[#392630] hover:bg-[#70243F] hover:border-[#B76E79]/50 text-xs font-mono text-[#E8DCE0] hover:text-[#F5F1F2] transition-colors shadow-sm"
                data-cursor="link"
              >
                <GithubIcon size={16} />
                <span>GitHub Profile</span>
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171217] border border-[#392630] hover:bg-[#70243F] hover:border-[#B76E79]/50 text-xs font-mono text-[#E8DCE0] hover:text-[#F5F1F2] transition-colors shadow-sm"
                data-cursor="link"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.fiverr.com/s/P2KwBXA"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171217] border border-[#392630] hover:bg-[#70243F] hover:border-[#B76E79]/50 text-xs font-mono text-[#E8DCE0] hover:text-[#F5F1F2] transition-colors shadow-sm"
                data-cursor="link"
              >
                <FiverrIcon size={16} />
                <span>Fiverr Orders</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-2xl bg-[#171217]/95 border border-[#392630] shadow-[0_20px_45px_rgba(0,0,0,0.65)] space-y-6">
              
              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A99DA2] mb-2 font-semibold">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Elena Rostova"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#392630] text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#8F3555] focus:ring-1 focus:ring-[#8F3555] transition-colors placeholder:text-[#A99DA2]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A99DA2] mb-2 font-semibold">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. elena@studio.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#392630] text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#8F3555] focus:ring-1 focus:ring-[#8F3555] transition-colors placeholder:text-[#A99DA2]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A99DA2] mb-2 font-semibold">
                  SUBJECT
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Full-Stack Architecture / Project Proposal"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#392630] text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#8F3555] focus:ring-1 focus:ring-[#8F3555] transition-colors placeholder:text-[#A99DA2]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A99DA2] mb-2 font-semibold">
                  PROJECT SPECIFICATION OR MESSAGE
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your vision, engineering requirements, or timeline..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#080808] border border-[#392630] text-[#F5F1F2] text-sm font-sans focus:outline-none focus:border-[#8F3555] focus:ring-1 focus:ring-[#8F3555] transition-colors placeholder:text-[#A99DA2]/50 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-[#381322] via-[#70243F] to-[#8F3555] hover:from-[#70243F] hover:to-[#8F3555] border border-[#B76E79]/40 text-[#F5F1F2] font-serif font-bold tracking-wider uppercase text-sm transition-all duration-300 shadow-[0_0_24px_rgba(112,36,63,0.45)] flex items-center justify-center gap-2 cursor-pointer"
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
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
