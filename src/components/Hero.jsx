import React, { useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useTime } from 'framer-motion';

const Hero = ({ image }) => {
  const { scrollYProgress } = useScroll();

  // 1. Text and gradient vanish completely as it shrinks
  const innerOpacity = useTransform(scrollYProgress, [0, 0.015], [1, 0]);
  const innerDisplay = useTransform(scrollYProgress, (v) => v > 0.02 ? "none" : "block");

  // 2. Image shrinks and moves to the left side to pair with Bio
  const width = useTransform(scrollYProgress, [0, 0.1], ["100vw", "35vw"]);
  const height = useTransform(scrollYProgress, [0, 0.1], ["100vh", "70vh"]);
  const left = useTransform(scrollYProgress, [0, 0.1], ["0vw", "5vw"]);
  const top = useTransform(scrollYProgress, [0, 0.1], ["0vh", "15vh"]);

  // Standard rounded corners and a subtle casual tilt to the right
  const borderRadius = useTransform(scrollYProgress, [0, 0.05], [0, 24]);
  
  // Continuous physical swing animation combining scroll and time
  const time = useTime();
  const scrollRotate = useTransform(scrollYProgress, [0, 0.1], [0, 3]);
  const swing = useTransform(time, (t) => Math.sin(t / 1000) * 1.5); // ±1.5 degrees
  
  const rotate = useTransform(
    [scrollRotate, swing, scrollYProgress],
    ([sr, sw, p]) => {
      // Fade in the swing effect only after it starts shrinking (p > 0.05)
      const swingFactor = p > 0.05 ? Math.min((p - 0.05) * 20, 1) : 0;
      return sr + (sw * swingFactor);
    }
  );
  
  // The 'pin' that holds the image fades in as it becomes a card
  const pinOpacity = useTransform(scrollYProgress, [0.05, 0.1], [0, 1]);

  // MASSIVE 3D FLOATING DROP SHADOW
  const boxShadow = useTransform(
    scrollYProgress,
    [0, 0.1],
    [
      "0px 0px 0px rgba(0,0,0,0)",
      "0px 60px 120px -20px rgba(0,0,0,0.5), 0px 30px 60px -30px rgba(0,0,0,0.3)"
    ]
  );

  const imgOpacity = useTransform(scrollYProgress, [0.7, 0.85], [1, 0]);

  // INTERACTIVE MOUSE PARALLAX
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse position between -0.5 and 0.5
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Smooth springs for panning the image opposite to mouse movement
  const imagePanX = useSpring(useTransform(mouseX, [-0.5, 0.5], ["-3%", "3%"]), { stiffness: 50, damping: 20 });
  const imagePanY = useSpring(useTransform(mouseY, [-0.5, 0.5], ["-3%", "3%"]), { stiffness: 50, damping: 20 });

  return (
    <div className="absolute inset-0 z-20 flex flex-col justify-center items-center overflow-hidden bg-transparent pointer-events-none">
      <motion.div
        style={{
          width,
          height,
          left,
          top,
          borderRadius,
          boxShadow,
          opacity: imgOpacity,
          rotate,
          transformOrigin: "44px 44px"
        }}
        className="absolute z-0 overflow-hidden pointer-events-auto"
      >
        {/* The Black Dot Pin with Monogram */}
        <motion.div 
          style={{ opacity: pinOpacity }}
          className="absolute top-6 left-6 w-10 h-10 bg-black rounded-full shadow-2xl z-30 flex items-center justify-center border border-white/20"
        >
          <span className="text-white text-[12px] font-serif italic tracking-tighter mr-0.5 mt-0.5">ST.</span>
        </motion.div>
        {/* Interactive Image Layer */}
        <motion.div
          style={{ x: imagePanX, y: imagePanY, scale: 1.1 }}
          className="w-full h-full"
        >
          <img src={image} className="w-full h-full object-cover" alt="Hero" />
        </motion.div>

        {/* Everything inside this wrapper fades out completely when scrolling */}
        <motion.div style={{ opacity: innerOpacity, display: innerDisplay }} className="absolute inset-0 pointer-events-none">

          {/* Luxury cinematic bottom gradient */}
          <div className="absolute inset-0 top-auto h-[60%] bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

          {/* Premium Editorial Layout */}
          <div className="absolute inset-0 flex flex-col justify-end z-10 w-full h-full pointer-events-none p-6 md:p-12 pb-8 md:pb-12">

            <div className="flex justify-between items-end w-full mb-6">

              {/* Left Side: Role and Info */}
              <div className="flex flex-col gap-4 text-white/80 uppercase tracking-[0.3em] text-[8px] md:text-[10px] font-bold">
                <div className="flex items-center gap-4">
                  <span className="w-16 h-[1px] bg-white/40"></span>
                  Full Stack Developer
                </div>
              </div>

              {/* Right Side: Scroll Indicator */}
              <div className="flex flex-col items-end gap-3 text-white/60 uppercase tracking-[0.3em] text-[8px] md:text-[9px] font-bold">
                Scroll to Explore
                <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
                  <motion.div
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute inset-0 bg-transparent"
                  />
                </div>
              </div>

            </div>

            {/* Massive Split Name - like a magazine cover */}
            <div className="pt-4 md:pt-8 flex justify-between items-baseline px-2">
              <h1 className="text-[14vw] leading-[0.75] text-white font-serif tracking-tighter font-normal uppercase">
                Sri
              </h1>
              <h1 className="text-[14vw] leading-[0.75] text-white font-serif tracking-tighter italic font-light lowercase">
                Teja
              </h1>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;
