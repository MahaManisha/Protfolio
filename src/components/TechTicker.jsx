import React from 'react';
import { 
  Sparkles, 
  Terminal, 
  Cpu, 
  Database, 
  Layers, 
  Code2, 
  Binary, 
  Server,
  Brain
} from 'lucide-react';

const techItems = [
  { name: "React.js", icon: <Layers className="w-4 h-4 text-[#FF634E]" /> },
  { name: "Node.js", icon: <Server className="w-4 h-4 text-[#FF9A80]" /> },
  { name: "Java", icon: <Code2 className="w-4 h-4 text-[#FF634E]" /> },
  { name: "Spring Boot", icon: <Cpu className="w-4 h-4 text-[#FF9A80]" /> },
  { name: "Python", icon: <Binary className="w-4 h-4 text-[#FF634E]" /> },
  { name: "Machine Learning", icon: <Brain className="w-4 h-4 text-[#FF9A80]" /> },
  { name: "Deep Learning", icon: <Cpu className="w-4 h-4 text-[#FF634E]" /> },
  { name: "OpenCV", icon: <Terminal className="w-4 h-4 text-[#FF9A80]" /> },
  { name: "MongoDB", icon: <Database className="w-4 h-4 text-[#FF634E]" /> },
  { name: "MySQL", icon: <Database className="w-4 h-4 text-[#FF9A80]" /> },
];

const TechTicker = ({ className = "" }) => {
  return (
    <div className={`relative w-full overflow-hidden py-3.5 border-y border-[rgba(255,255,255,0.12)] bg-[#101525]/90 backdrop-blur-md select-none z-20 ${className}`}>
      {/* Edge Vignette Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#141B2D] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#141B2D] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max">
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-8 animate-marquee-left" style={{ willChange: 'transform' }}>
          {techItems.map((tech, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="p-1.5 rounded-lg bg-[rgba(255,255,255,0.055)] border border-[rgba(255,255,255,0.12)] shadow-sm">
                {tech.icon}
              </span>
              <span className="text-xs sm:text-sm font-mono tracking-wider font-semibold text-[#F4F1EA] uppercase">
                {tech.name}
              </span>
              <span className="text-[#FF634E] text-base ml-4 font-bold select-none">✦</span>
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for seamless loop) */}
        <div className="flex shrink-0 items-center gap-8 animate-marquee-left" style={{ willChange: 'transform' }} aria-hidden="true">
          {techItems.map((tech, idx) => (
            <div key={`dup-${idx}`} className="flex items-center gap-3">
              <span className="p-1.5 rounded-lg bg-[rgba(255,255,255,0.055)] border border-[rgba(255,255,255,0.12)] shadow-sm">
                {tech.icon}
              </span>
              <span className="text-xs sm:text-sm font-mono tracking-wider font-semibold text-[#F4F1EA] uppercase">
                {tech.name}
              </span>
              <span className="text-[#FF634E] text-base ml-4 font-bold select-none">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechTicker;
