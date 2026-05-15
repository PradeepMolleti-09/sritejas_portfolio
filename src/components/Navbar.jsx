import React from 'react';
import resumeFile from '../assets/Sri Teja_Resume.pdf';

const Navbar = () => (
  <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50">
    <div className="flex items-center p-1.5 bg-black/30 backdrop-blur-2xl rounded-full border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">

      {/* Monogram Logo */}
      <a href="#" className="ml-5 mr-3 text-white font-serif italic tracking-tighter text-xl">
        ST.
      </a>

      {/* Delicate Separator */}
      <div className="w-[1px] h-5 bg-black/10 mx-2"></div>

      {/* Nav Links */}
      <div className="flex items-center gap-1 mx-2">
        {['About', 'Work', 'Skills', 'Achievements'].map((item, i) => (
          <a
            key={i}
            href={`/#${item.toLowerCase()}`}
            className="px-5 py-2.5 rounded-full text-[10px] uppercase tracking-[0.25em] text-white/60 font-semibold hover:text-white hover:bg-black/5 transition-all duration-300"
          >
            {item}
          </a>
        ))}
      </div>

      {/* Premium CTA Button */}
      <a href={resumeFile} download="Sri_Teja_Resume.pdf" className="ml-2 px-7 py-3 rounded-full bg-white text-black text-[10px] uppercase tracking-[0.25em] font-medium hover:bg-white/80 hover:scale-105 active:scale-95 transition-all shadow-md">
        Download CV
      </a>

    </div>
  </nav>
);

export default Navbar;
