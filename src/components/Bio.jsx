import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Bio = () => {
  const { scrollYProgress } = useScroll();

  const opacity = useTransform(scrollYProgress, [0.02, 0.1, 0.75, 0.85], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0.02, 0.1], [40, 0]);
  const scale = useTransform(scrollYProgress, [0.02, 0.1], [0.95, 1]);

  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-center items-end pr-[8vw] pl-[42vw] text-left bg-transparent pointer-events-none overflow-hidden">

      {/* Delicate Grid Lines for Editorial Feel */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <motion.div
        style={{ opacity, y, scale, pointerEvents: 'auto' }}
        className="w-full max-w-[600px] relative z-10"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-[1px] bg-white"></div>
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white">About The Developer</span>
        </div>

        <h2 className="text-4xl md:text-6xl leading-[0.9] mb-10 text-white font-serif tracking-tighter">
          Crafting <span className="text-white/40 italic">scalable</span> systems with precision.
        </h2>

        <div className="space-y-6 text-sm md:text-base text-white/60 font-sans tracking-wide leading-[1.8]">
          <p>
            I'm Sri Teja Vemulapalli, a Full Stack Developer based in Vizag. I specialize in building high-performance, robust applications using React.js and TypeScript, driven by a deep understanding of Data Structures and Algorithms.
          </p>
          <p>
            From engineering an Emergency Home Services platform to driving 30%+ engagement growth at WPP, my focus is always on creating digital experiences that merge flawless logic with premium aesthetics.
          </p>
        </div>

        {/* Premium Stats Grid */}
        <div className="grid grid-cols-2 gap-12 mt-12 pt-10 border-t border-white/10">
          <div>
            <div className="text-4xl font-serif text-white mb-2 tracking-tighter">110<span className="text-white/30">+</span></div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-white/50 font-bold">DSA Problems Solved</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-white mb-2 tracking-tighter">React<span className="text-white/30">.ts</span></div>
            <div className="text-[9px] uppercase tracking-[0.25em] text-white/50 font-bold">Core Tech Stack</div>
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default Bio;
