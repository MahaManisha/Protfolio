import React from 'react';

const Marquee = ({
  text = "FULL STACK DEVELOPMENT ✦ ARTIFICIAL INTELLIGENCE ✦ MACHINE LEARNING ✦ SOFTWARE ENGINEERING ✦ COMPUTER VISION ✦ INNOVATION ✦",
  direction = "left",
  className = ""
}) => {
  const formattedItems = [text, text, text, text];
  const animationClass = direction === "right" ? "animate-marquee-right" : "animate-marquee-left";

  const renderMarqueeContent = (str) => {
    // Replace ✦ with styled electric coral symbol with soft glow
    const parts = str.split('✦');
    return parts.map((part, i) => (
      <React.Fragment key={i}>
        <span className="text-[#F4F1EA] hover:text-[#FF8268] transition-colors">{part.trim()}</span>
        {i < parts.length - 1 && (
          <span className="text-[#FF5A45] mx-4 text-xs inline-block animate-pulse drop-shadow-[0_0_8px_rgba(255,90,69,0.6)]">✦</span>
        )}
      </React.Fragment>
    ));
  };

  return (
    <div className={`relative w-full overflow-hidden py-3.5 sm:py-4 border-y border-[rgba(255,255,255,0.10)] bg-gradient-to-r from-[#101525]/95 via-[#141B2D]/90 to-[#101525]/95 backdrop-blur-xl select-none z-20 flex items-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.06),0_10px_25px_rgba(0,0,0,0.5)] ${className}`}>
      {/* Edge Vignette Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-[#101525] via-[#101525]/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-[#101525] via-[#101525]/80 to-transparent z-10 pointer-events-none" />

      <div className="flex w-max">
        <div className={`flex shrink-0 items-center gap-6 ${animationClass}`} style={{ willChange: 'transform' }}>
          {formattedItems.map((item, idx) => (
            <span
              key={idx}
              className="font-serif text-xs sm:text-sm tracking-[0.26em] uppercase text-[#F4F1EA] flex items-center font-semibold"
            >
              {renderMarqueeContent(item)}
            </span>
          ))}
        </div>
        <div className={`flex shrink-0 items-center gap-6 ${animationClass}`} style={{ willChange: 'transform' }} aria-hidden="true">
          {formattedItems.map((item, idx) => (
            <span
              key={`dup-${idx}`}
              className="font-serif text-xs sm:text-sm tracking-[0.26em] uppercase text-[#F4F1EA] flex items-center font-semibold"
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
