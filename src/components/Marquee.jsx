import React from 'react';

const Marquee = ({
  text = "FULL STACK DEVELOPMENT ✦ ARTIFICIAL INTELLIGENCE ✦ MACHINE LEARNING ✦ SOFTWARE ENGINEERING ✦ COMPUTER VISION ✦ INNOVATION ✦",
  direction = "left",
  className = ""
}) => {
  const formattedItems = [text, text, text, text];
  const animationClass = direction === "right" ? "animate-marquee-right" : "animate-marquee-left";

  const renderMarqueeContent = (str) => {
    const parts = str.split('✦');
    return parts.map((part, i) => (
      <React.Fragment key={i}>
        <span className="text-[#E8DCE0] hover:text-[#B76E79] transition-colors">{part.trim()}</span>
        {i < parts.length - 1 && (
          <span className="text-[#B76E79] mx-4 text-xs inline-block animate-pulse drop-shadow-[0_0_8px_rgba(143,53,85,0.7)]">✦</span>
        )}
      </React.Fragment>
    ));
  };

  return (
    <div className={`relative w-full overflow-hidden py-3.5 sm:py-4 border-y border-[#392630] bg-gradient-to-r from-[#080808] via-[#171217]/95 to-[#080808] backdrop-blur-xl select-none z-20 flex items-center shadow-[inset_0_1px_1px_rgba(232,220,224,0.06),0_10px_25px_rgba(0,0,0,0.65)] ${className}`}>
      {/* Edge Vignette Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#080808] via-[#080808]/85 to-transparent z-10 pointer-events-none" />

      <div className="flex w-max">
        <div className={`flex shrink-0 items-center gap-6 ${animationClass}`} style={{ willChange: 'transform' }}>
          {formattedItems.map((item, idx) => (
            <span
              key={idx}
              className="font-serif text-xs sm:text-sm tracking-[0.26em] uppercase text-[#E8DCE0] flex items-center font-semibold"
            >
              {renderMarqueeContent(item)}
            </span>
          ))}
        </div>
        <div className={`flex shrink-0 items-center gap-6 ${animationClass}`} style={{ willChange: 'transform' }} aria-hidden="true">
          {formattedItems.map((item, idx) => (
            <span
              key={`dup-${idx}`}
              className="font-serif text-xs sm:text-sm tracking-[0.26em] uppercase text-[#E8DCE0] flex items-center font-semibold"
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
