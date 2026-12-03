import { ArrowUp, Phone } from 'lucide-react';
import { GithubIcon, FiverrIcon, LinkedinIcon } from './Icons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#080808] border-t border-[#392630] py-12 px-6 sm:px-8 overflow-hidden select-none">
      {/* Subtle Top Champagne Chamfer Hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[#B76E79]/35 to-transparent pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Brand & Role */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8F3555] shadow-[0_0_8px_#8F3555]" />
            <span className="text-lg font-editorial font-bold uppercase tracking-wider text-[#F5F1F2]">
              MAHA MANISHA M
            </span>
          </div>
          <p className="text-[11px] font-mono text-[#A99DA2] mt-1.5 tracking-[0.16em] uppercase font-medium">
            FULL STACK DEVELOPER &bull; AI / ML ENGINEERING &bull; SOFTWARE SYSTEMS
          </p>
        </div>

        {/* Social & Direct Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href="https://github.com/MahaManisha"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-[#110D10] border border-[#392630] hover:border-[#8F3555] text-[#A99DA2] hover:text-[#B76E79] transition-all duration-300 hover:-translate-y-0.5"
            title="GitHub"
            data-cursor="link"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-[#110D10] border border-[#392630] hover:border-[#8F3555] text-[#A99DA2] hover:text-[#B76E79] transition-all duration-300 hover:-translate-y-0.5"
            title="LinkedIn"
            data-cursor="link"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={16} />
          </a>

          <a
            href="https://www.fiverr.com/s/P2KwBXA"
            target="_blank"
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-[#110D10] border border-[#392630] hover:border-[#8F3555] text-[#A99DA2] hover:text-[#B76E79] transition-all duration-300 hover:-translate-y-0.5"
            title="Fiverr"
            data-cursor="link"
            aria-label="Fiverr Profile"
          >
            <FiverrIcon size={16} />
          </a>

          <a
            href="tel:+919025425900"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#110D10] border border-[#392630] hover:border-[#8F3555] text-xs font-mono text-[#A99DA2] hover:text-[#E8DCE0] transition-colors"
            data-cursor="link"
          >
            <Phone className="w-3.5 h-3.5 text-[#B76E79]" />
            <span>+91 9025425900</span>
          </a>

          <a
            href="mailto:mahamanisha2005@gmail.com"
            className="text-xs font-mono text-[#A99DA2] hover:text-[#B76E79] transition-colors font-semibold px-1"
            data-cursor="link"
          >
            mahamanisha2005@gmail.com
          </a>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex items-center gap-5">
          <span className="text-xs font-mono text-[#A99DA2]">
            &copy; {new Date().getFullYear()} Maha Manisha
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-3d-secondary group flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono text-[#E8DCE0] hover:text-[#F5F1F2] transition-all cursor-pointer"
            data-cursor="link"
            title="Back to Top"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#B76E79] group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
