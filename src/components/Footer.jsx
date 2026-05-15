import React from 'react';

const Footer = () => (
  <footer className="bg-transparent pt-16 pb-0 relative z-40 overflow-hidden w-full max-w-[100vw] border-t border-white/5">
    <div className="w-full flex flex-col justify-between">

      {/* Top Details Row */}
      <div className="flex flex-row justify-between items-center px-8 md:px-16 mb-20 md:mb-28">
        <span className="text-[#737373] text-[9px] md:text-[11px] font-sans uppercase tracking-[0.4em] font-bold">
          © {new Date().getFullYear()} PRADEEP MOLLETI
        </span>
        <span className="text-[#737373] text-[9px] md:text-[11px] font-sans uppercase tracking-[0.4em] font-bold">
          DESIGNER & DEVELOPER
        </span>
      </div>

      {/* Massive Edge-to-Edge Text */}
      <div className="w-full flex justify-center items-end overflow-hidden pb-4">
        <h1 className="text-[28vw] leading-[0.75] tracking-[-0.05em] m-0 p-0 select-none w-full text-center whitespace-nowrap cursor-default text-white">
          <span className="font-serif font-normal">PORT</span>
          <span className="font-serif italic font-light">FOLIO</span>
        </h1>
      </div>

    </div>
  </footer>
);

export default Footer;
