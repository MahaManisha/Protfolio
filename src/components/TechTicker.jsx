import { 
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
  { name: "React.js", icon: <Layers className="w-4 h-4 text-[#B76E79]" /> },
  { name: "Node.js", icon: <Server className="w-4 h-4 text-[#E8DCE0]" /> },
  { name: "Java", icon: <Code2 className="w-4 h-4 text-[#B76E79]" /> },
  { name: "Spring Boot", icon: <Cpu className="w-4 h-4 text-[#E8DCE0]" /> },
  { name: "Python", icon: <Binary className="w-4 h-4 text-[#B76E79]" /> },
  { name: "Machine Learning", icon: <Brain className="w-4 h-4 text-[#E8DCE0]" /> },
  { name: "Deep Learning", icon: <Cpu className="w-4 h-4 text-[#B76E79]" /> },
  { name: "OpenCV", icon: <Terminal className="w-4 h-4 text-[#E8DCE0]" /> },
  { name: "MongoDB", icon: <Database className="w-4 h-4 text-[#B76E79]" /> },
  { name: "MySQL", icon: <Database className="w-4 h-4 text-[#E8DCE0]" /> },
];

const TechTicker = ({ className = "" }) => {
  return (
    <div className={`relative w-full overflow-hidden py-3.5 border-y border-[#392630] bg-[#110D10]/90 backdrop-blur-md select-none z-20 ${className}`}>
      {/* Edge Vignette Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max">
        {/* Track 1 */}
        <div className="flex shrink-0 items-center gap-8 animate-marquee-left" style={{ willChange: 'transform' }}>
          {techItems.map((tech, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="p-1.5 rounded-lg bg-[#171217] border border-[#392630] shadow-sm">
                {tech.icon}
              </span>
              <span className="text-xs sm:text-sm font-mono tracking-wider font-semibold text-[#E8DCE0] uppercase">
                {tech.name}
              </span>
              <span className="text-[#8F3555] text-base ml-4 font-bold select-none">✦</span>
            </div>
          ))}
        </div>

        {/* Track 2 (Duplicate for seamless loop) */}
        <div className="flex shrink-0 items-center gap-8 animate-marquee-left" style={{ willChange: 'transform' }} aria-hidden="true">
          {techItems.map((tech, idx) => (
            <div key={`dup-${idx}`} className="flex items-center gap-3">
              <span className="p-1.5 rounded-lg bg-[#171217] border border-[#392630] shadow-sm">
                {tech.icon}
              </span>
              <span className="text-xs sm:text-sm font-mono tracking-wider font-semibold text-[#E8DCE0] uppercase">
                {tech.name}
              </span>
              <span className="text-[#8F3555] text-base ml-4 font-bold select-none">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechTicker;
