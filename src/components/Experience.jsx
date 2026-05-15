import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Freelance",
    location: "Vizag, India",
    date: "Nov 2024 – Present",
    bullets: [
      "Engineered robust full-stack applications using React.js and Node.js",
      "Designed and implemented high-performance REST APIs",
      "Integrated secure authentication and optimized database schemas",
      "Delivered premium, responsive user interfaces focusing on UX/UI perfection"
    ]
  },
  {
    role: "Social Media Marketing Specialist",
    company: "WPP",
    location: "Bangalore",
    date: "Feb 2024 – Oct 2024",
    bullets: [
      "Managed and executed digital campaigns improving engagement by 30%+",
      "Developed content strategies aligned with audience insights and trends",
      "Optimized campaigns through A/B testing and audience segmentation, increasing conversion efficiency",
      "Monitored KPIs and generated performance reports for data-backed strategic decisions",
      "Collaborated with cross-functional teams to execute branding and marketing initiatives"
    ]
  }
];

const ExperienceCard = ({ exp, index }) => {
  const ref = useRef(null);
  
  // 3D Tilt Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  // Spotlight Physics
  const [localMouse, setLocalMouse] = useState({ x: -1000, y: -1000 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // For 3D Tilt
    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);

    // For Spotlight
    setLocalMouse({ x: mouseX, y: mouseY });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setLocalMouse({ x: -1000, y: -1000 }); // Move spotlight off screen
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 150 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full sticky mb-24 last:mb-0"
      style={{ top: `calc(15vh + ${index * 40}px)` }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full rounded-3xl border border-white/10 bg-[#020813]/90 backdrop-blur-2xl p-8 md:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] cursor-crosshair overflow-hidden"
      >
        {/* Spotlight Glow following mouse */}
        <div 
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 300px at ${localMouse.x}px ${localMouse.y}px, rgba(255,255,255,0.03), transparent 100%)`
          }}
        />

        <div className="relative z-10" style={{ transform: "translateZ(50px)" }}>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-8 gap-4">
            <div>
              <h3 className="text-3xl md:text-5xl font-serif text-white tracking-tight mb-4 leading-tight">
                {exp.role}
              </h3>
              <div className="flex items-center gap-3 text-white/50 font-sans tracking-widest text-[10px] md:text-xs uppercase">
                <span className="text-black font-bold bg-white px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                  {exp.company}
                </span>
                <span>{exp.location}</span>
              </div>
            </div>
            <div className="text-white/40 font-serif italic text-lg md:text-xl md:text-right whitespace-nowrap">
              {exp.date}
            </div>
          </div>

          <div className="space-y-6">
            {exp.bullets.map((bullet, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                className="group flex items-start gap-5"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white/20 mt-3 flex-shrink-0 group-hover:bg-white group-hover:scale-[2] group-hover:shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-all duration-300"></div>
                <p className="text-base md:text-xl font-light text-white/60 group-hover:text-white transition-colors duration-300 leading-relaxed">
                  {bullet}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section className="py-32 md:py-48 bg-transparent relative z-40 perspective-1000">
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.03)_0%,transparent_100%)]"></div>

      <div className="container mx-auto px-6 max-w-5xl relative z-10 flex flex-col">
        
        <div className="text-center mb-24">
          <h2 className="text-white/50 uppercase tracking-[0.4em] text-sm font-semibold mb-4">Experience</h2>
          <div className="w-16 h-[1px] bg-white/20 mx-auto"></div>
        </div>

        {experiences.map((exp, index) => (
          <ExperienceCard key={index} exp={exp} index={index} />
        ))}

      </div>
    </section>
  );
};

export default Experience;
