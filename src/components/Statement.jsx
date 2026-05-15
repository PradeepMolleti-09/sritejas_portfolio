import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Statement = () => {
  const containerRef = useRef(null);
  const [localMouse, setLocalMouse] = useState({ x: 0, y: 0 });
  const [globalMouse, setGlobalMouse] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleGlobalMove = (e) => {
      setGlobalMouse({ x: e.clientX, y: e.clientY });
    };
    
    if (isHovered) {
      window.addEventListener('mousemove', handleGlobalMove);
    }
    
    return () => {
      window.removeEventListener('mousemove', handleGlobalMove);
    };
  }, [isHovered]);

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setLocalMouse({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="py-24 md:py-32 bg-transparent relative overflow-hidden flex items-center justify-center min-h-[60vh] cursor-none"
    >
      
      {/* Decorative Curves like in the reference image */}
      <svg className="absolute top-12 left-6 md:top-16 md:left-16 w-24 h-24 md:w-32 md:h-32 opacity-40" viewBox="0 0 100 100" fill="none" stroke="#222" strokeWidth="1">
        <path d="M 0 100 A 100 100 0 0 1 100 0" />
      </svg>
      <svg className="absolute bottom-12 right-6 md:bottom-16 md:right-16 w-24 h-24 md:w-32 md:h-32 opacity-40" viewBox="0 0 100 100" fill="none" stroke="#222" strokeWidth="1">
        <path d="M 100 0 A 100 100 0 0 1 0 100" />
      </svg>

      <div className="container mx-auto px-8 md:px-20 max-w-4xl text-center relative z-10">
        
        {/* Base Layer: Grey text with permanent black highlights */}
        <h2 className="text-2xl md:text-4xl lg:text-[3rem] font-sans font-bold leading-[1.1] tracking-tighter text-[#b3b3b3]">
          Passionate about building scalable and <span className="text-white">performant web applications</span>. I craft <span className="text-white">user-focused products</span> that balance clean code, intuitive design, and real-world impact.
        </h2>

        {/* Mask Layer: Revealed by cursor (Interactive Spotlight) */}
        <motion.div 
          className="absolute inset-0 pointer-events-none px-8 md:px-20"
          animate={{
            WebkitMaskImage: isHovered 
              ? `radial-gradient(circle 100px at ${localMouse.x}px ${localMouse.y}px, black 40%, transparent 100%)`
              : `radial-gradient(circle 0px at ${localMouse.x}px ${localMouse.y}px, black 0%, transparent 10%)`
          }}
          transition={{ type: "tween", ease: "linear", duration: 0 }}
          style={{
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskSize: '100% 100%',
          }}
        >
          <h2 className="text-2xl md:text-4xl lg:text-[3rem] font-sans font-bold leading-[1.1] tracking-tighter text-white">
            Passionate about building scalable and <span className="text-white">performant web applications</span>. I craft <span className="text-white">user-focused products</span> that balance clean code, intuitive design, and real-world impact.
          </h2>
        </motion.div>

      </div>

      {/* Custom Floating Cursor Pill */}
      <motion.div 
        className="fixed top-0 left-0 px-4 py-2 bg-[#1a1a1a] text-white text-xs font-semibold rounded-full pointer-events-none z-50 flex items-center gap-2 shadow-xl"
        animate={{
          x: globalMouse.x + 20,
          y: globalMouse.y + 20,
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.8
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, opacity: { duration: 0.2 } }}
      >
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        Available for work
      </motion.div>

    </section>
  );
};

export default Statement;
