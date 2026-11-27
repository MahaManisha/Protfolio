import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = [
  "FULL STACK DEVELOPER",
  "AI / ML ENGINEER",
  "SOFTWARE ENGINEER",
  "PROBLEM SOLVER"
];

const RoleRotator = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-9 sm:h-11 overflow-hidden flex items-center select-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={roles[index]}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -22 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2.5"
        >
          <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#FF634E] shadow-[0_0_8px_#FF634E] shrink-0" />
          <span className="text-lg sm:text-2xl font-serif font-black tracking-wider uppercase text-[#F4F1EA]">
            {roles[index]}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RoleRotator;
