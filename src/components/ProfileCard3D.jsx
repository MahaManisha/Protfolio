import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Sparkles, Terminal, Cpu } from 'lucide-react';

const ProfileCard3D = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="relative flex items-center justify-center p-4">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-[300px] sm:w-[340px] md:w-[370px] rounded-2xl bg-[#1C2639]/80 border border-[rgba(255,255,255,0.12)] p-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl group hover:border-[#FF634E]/40 transition-colors"
      >
        <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#101525]">
          <img
            src="/maha-portrait.png"
            alt="Maha Manisha M"
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="mt-3 p-3.5 rounded-xl bg-[#101525]/80 border border-[rgba(255,255,255,0.12)] flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#1C2639] border border-[rgba(255,255,255,0.12)] text-[#FF634E]">
              <Cpu className="w-4 h-4 text-[#FF634E]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#A8B0BF] tracking-widest uppercase block">
                SPECIALIZATION
              </span>
              <span className="text-xs font-serif font-bold text-[#F4F1EA] uppercase">
                FULL STACK &bull; AI/ML
              </span>
            </div>
          </div>
          <div className="px-2 py-1 rounded bg-[#1C2639] border border-[#FF634E]/30 text-[10px] font-mono text-[#FF634E] font-bold">
            CSE '27
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfileCard3D;
