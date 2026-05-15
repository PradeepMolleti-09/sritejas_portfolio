import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {

  return (
    <section className="bg-transparent text-white pt-24 pb-20 relative z-40 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">

        <div className="flex flex-col lg:flex-row justify-between relative">

          {/* Left Column */}
          <div className="w-full lg:w-[55%] lg:pr-12 flex flex-col justify-between">

            {/* Top Part */}
            <div className="pt-2">
              <h4 className="text-[#6b665c] font-sans uppercase tracking-[0.4em] text-[10px] font-bold mb-10">
                Contact
              </h4>
              <h2 className="text-5xl md:text-[4.5rem] font-sans font-bold tracking-tight text-white leading-tight">
                Have an idea?
              </h2>
              <h2 className="text-5xl md:text-[4.5rem] font-serif italic font-light tracking-tight text-[#a3a3a3] leading-tight">
                Let's build it.
              </h2>
            </div>

            {/* Bottom Part */}
            <div className="mt-32 pb-2">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=vemulapallisriteja@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-white/10 pb-5 hover:border-white/40 transition-colors"
              >
                <span className="text-[10px] md:text-xs font-sans font-bold uppercase tracking-[0.25em] text-[#e6e6e6]">
                  vemulapallisriteja@gmail.com
                </span>
                <span className="text-[#a3a3a3] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </span>
              </a>
            </div>

          </div>

          {/* Right Column */}
          <div className="w-full lg:w-[40%] flex flex-row gap-12 lg:gap-16 pt-32 lg:pt-0 pb-2 justify-end">

            <div className="flex-1 flex flex-col justify-end">
              <h4 className="text-[#ffffff] font-sans uppercase tracking-[0.4em] text-[10px] font-bold mb-8">
                Location
              </h4>
              <p className="text-white font-sans font-bold text-[15px] tracking-wide mb-3">
                Vizag, Andhra Pradesh, India
              </p>
              <p className="text-[#ffffff] text-[13px] font-sans tracking-wide leading-[1.8] max-w-[140px]">
                Available for remote work globally.
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-end items-end text-right">
              <h4 className="text-[#ffffff] font-sans uppercase tracking-[0.4em] text-[10px] font-bold mb-8 w-full">
                Socials
              </h4>
              <ul className="flex flex-col gap-4 font-sans text-[#e6e6e6] text-[14px] tracking-wide w-full items-end">
                <li><a href="https://www.linkedin.com/in/vemulapallisriteja" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="https://github.com/MinnuCreator" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="https://leetcode.com/u/NcgS1A4Ewi/" className="hover:text-white transition-colors">Leet Code</a></li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default CTA;
