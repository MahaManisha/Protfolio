import React, { useState } from 'react';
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
      className="relative py-16 sm:py-20 bg-[#141B2D] text-[#F4F1EA] overflow-hidden border-t border-[rgba(255,255,255,0.12)] select-none"
    >
      {/* Background Radial Glow */}
      <div 
        aria-hidden="true" 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[850px] h-[350px] rounded-full blur-[190px] pointer-events-none opacity-20"
        style={{ background: 'radial-gradient(ellipse, rgba(255, 99, 78, 0.25) 0%, transparent 80%)' }}
      />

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
            08 / INITIATE CONTACT
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Huge Headline & Direct Channels */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 flex flex-col justify-between space-y-8"
          >
            <div>
              <h3 className="text-4xl sm:text-6xl md:text-7xl font-serif font-black uppercase tracking-tight text-[#F4F1EA] leading-[1.02]">
                LET'S BUILD <br />
                <span className="text-[#FF634E]">
                  SOMETHING
                </span> <br />
                EXTRAORDINARY.
              </h3>
              <p className="mt-6 text-base sm:text-lg text-[#A8B0BF] font-normal max-w-md leading-relaxed">
                Have a platform architecture, full-stack application, freelance inquiry, or collaboration idea? Let's turn it into reality.
              </p>
            </div>

            {/* Direct Email Card with Copy Button */}
            <div className="p-6 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] transition-colors shadow-[0_15px_35px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#FF634E]">
                    <Mail className="w-5 h-5 text-[#FF634E]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#A8B0BF] block">
                      DIRECT INQUIRIES
                    </span>
                    <a 
                      href={`mailto:${email}`}
                      className="text-sm sm:text-base font-bold text-[#F4F1EA] hover:text-[#FF634E] transition-colors font-mono"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-2.5 rounded-lg bg-[#101525] border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] text-[#F4F1EA] transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                  data-cursor="pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#FF634E]" /> : <Copy className="w-4 h-4 text-[#A8B0BF]" />}
                </button>
              </div>
            </div>

            {/* Social Direct Links */}
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="https://github.com/MahaManisha"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] hover:bg-[#FF634E] hover:text-[#141B2D] text-xs font-mono text-[#F4F1EA] transition-colors shadow-sm"
                data-cursor="link"
              >
                <GithubIcon size={16} />
                <span>GitHub Profile</span>
              </a>

              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] hover:bg-[#FF634E] hover:text-[#141B2D] text-xs font-mono text-[#F4F1EA] transition-colors shadow-sm"
                data-cursor="link"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.fiverr.com/s/P2KwBXA"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] hover:bg-[#FF634E] hover:text-[#141B2D] text-xs font-mono text-[#F4F1EA] transition-colors shadow-sm"
                data-cursor="link"
              >
                <FiverrIcon size={16} />
                <span>Fiverr Orders</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Minimalist Editorial Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-2xl bg-[#1C2639]/75 border border-[rgba(255,255,255,0.12)] shadow-[0_20px_45px_rgba(0,0,0,0.4)] space-y-6">
              
              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A8B0BF] mb-2 font-semibold">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Elena Rostova"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] text-sm font-sans focus:outline-none focus:border-[#FF634E] focus:ring-1 focus:ring-[#FF634E] transition-colors placeholder:text-[#A8B0BF]/60"
                />
              </div>

              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A8B0BF] mb-2 font-semibold">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. elena@studio.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] text-sm font-sans focus:outline-none focus:border-[#FF634E] focus:ring-1 focus:ring-[#FF634E] transition-colors placeholder:text-[#A8B0BF]/60"
                />
              </div>

              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A8B0BF] mb-2 font-semibold">
                  SUBJECT
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Full-Stack Architecture / Project Proposal"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] text-sm font-sans focus:outline-none focus:border-[#FF634E] focus:ring-1 focus:ring-[#FF634E] transition-colors placeholder:text-[#A8B0BF]/60"
                />
              </div>

              <div>
                <label className="block text-xs font-mono tracking-wider uppercase text-[#A8B0BF] mb-2 font-semibold">
                  PROJECT SPECIFICATION OR MESSAGE
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your vision, engineering requirements, or timeline..."
                  className="w-full px-4 py-3.5 rounded-xl bg-[#101525] border border-[rgba(255,255,255,0.12)] text-[#F4F1EA] text-sm font-sans focus:outline-none focus:border-[#FF634E] focus:ring-1 focus:ring-[#FF634E] transition-colors placeholder:text-[#A8B0BF]/60 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sent}
                className="w-full py-4 rounded-xl bg-[#FF634E] hover:bg-[#FF9A80] text-[#141B2D] font-serif font-bold tracking-wider uppercase text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,101,74,0.4)] flex items-center justify-center gap-2 cursor-pointer"
                data-cursor="pointer"
              >
                {sent ? (
                  <>
                    <Check className="w-4 h-4 text-[#141B2D]" />
                    <span>TRANSMISSION RECEIVED</span>
                  </>
                ) : (
                  <>
                    <span>SEND MESSAGE</span>
                    <Send className="w-4 h-4 text-[#141B2D]" />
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
