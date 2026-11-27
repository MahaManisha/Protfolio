import React from 'react';
import { ArrowUp } from 'lucide-react';
import { GithubIcon, FiverrIcon, LinkedinIcon } from './Icons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#101525]/95 border-t border-[rgba(255,255,255,0.12)] py-12 px-6 sm:px-8 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand & Role */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF634E] shadow-[0_0_8px_#FF634E]" />
            <span className="text-lg font-serif font-black uppercase tracking-wider text-[#F4F1EA]">
              MAHA MANISHA M
            </span>
          </div>
          <p className="text-xs font-mono text-[#A8B0BF] mt-1 tracking-widest uppercase font-medium">
            FULL STACK ARCHITECT • DISTRIBUTED SYSTEMS • AI/ML
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/MahaManisha"
            target="_blank"
            rel="noreferrer"
            className="text-[#A8B0BF] hover:text-[#FF634E] transition-colors p-2"
            title="GitHub"
            data-cursor="link"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-[#A8B0BF] hover:text-[#FF634E] transition-colors p-2"
            title="LinkedIn"
            data-cursor="link"
          >
            <LinkedinIcon size={16} />
          </a>

          <a
            href="https://www.fiverr.com/s/P2KwBXA"
            target="_blank"
            rel="noreferrer"
            className="text-[#A8B0BF] hover:text-[#FF634E] transition-colors p-2"
            title="Fiverr"
            data-cursor="link"
          >
            <FiverrIcon size={16} />
          </a>

          <a
            href="mailto:mahamanisha2005@gmail.com"
            className="text-xs font-mono text-[#A8B0BF] hover:text-[#FF634E] transition-colors font-semibold"
            data-cursor="link"
          >
            mahamanisha2005@gmail.com
          </a>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex items-center gap-6">
          <span className="text-xs font-mono text-[#A8B0BF]">
            &copy; {new Date().getFullYear()} Maha Manisha
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#1C2639] border border-[rgba(255,255,255,0.12)] hover:border-[#FF634E] text-xs font-mono text-[#F4F1EA] transition-all cursor-pointer"
            data-cursor="link"
            title="Back to Top"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#FF634E] group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
