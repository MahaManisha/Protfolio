import React from 'react';

const Marquee = ({
  text = "FULL STACK DEVELOPMENT ✦ ARTIFICIAL INTELLIGENCE ✦ MACHINE LEARNING ✦ SOFTWARE ENGINEERING ✦ COMPUTER VISION ✦ INNOVATION ✦",
  direction = "left",
  speed = "normal",
  className = ""
}) => {
  // Split text to format diamond symbols in electric coral
  const formattedItems = [text, text, text, text];
  const animationClass = direction === "right" ? "animate-marquee-right" : "animate-marquee-left";

  const renderMarqueeContent = (str) => {
    // Replace ✦ with styled electric coral symbol
    const parts = str.split('✦');
    return parts.map((part, i) => (
      <React.Fragment key={i}>
        <span>{part.trim()}</span>
        {i < parts.length - 1 && (
          <span className="text-[#FF634E] mx-3 text-xs inline-block animate-pulse">✦</span>
        )}
      </React.Fragment>
    ));
  };

  return (
    <div className={`relative w-full overflow-hidden py-3.5 sm:py-4 border-y border-[rgba(255,255,255,0.12)] bg-[#101525]/90 backdrop-blur-md select-none z-20 flex items-center ${className}`}>
      {/* Edge Vignette Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#141B2D] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#141B2D] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max">
        <div className={`flex shrink-0 items-center gap-6 ${animationClass}`} style={{ willChange: 'transform' }}>
          {formattedItems.map((item, idx) => (
            <span
              key={idx}
              className="font-serif text-xs sm:text-sm md:text-base font-medium tracking-[0.25em] uppercase text-[#F4F1EA] flex items-center"
            >
              {renderMarqueeContent(item)}
            </span>
          ))}
        </div>
        <div className={`flex shrink-0 items-center gap-6 ${animationClass}`} style={{ willChange: 'transform' }} aria-hidden="true">
          {formattedItems.map((item, idx) => (
            <span
              key={`dup-${idx}`}
              className="font-serif text-xs sm:text-sm md:text-base font-medium tracking-[0.25em] uppercase text-[#F4F1EA] flex items-center"
            >
              {renderMarqueeContent(item)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
