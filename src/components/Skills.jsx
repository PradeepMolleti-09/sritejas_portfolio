import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Mapping each skill to its official brand color, but muted to match the elegant tone of the Works cards
const skills = [
  { name: "React.js", color: "#4B9CB5" }, // Muted Cyan
  { name: "TypeScript", color: "#3B6997" }, // Muted Blue
  { name: "Python", color: "#C4A647" }, // Muted Gold
  { name: "Java", color: "#B56B2A" }, // Muted Orange
  { name: "C", color: "#6B7A8C" }, // Muted Steel Blue
  { name: "HTML", color: "#B55035" }, // Muted Red/Orange
  { name: "CSS", color: "#3B6997" }, // Muted Blue
  { name: "Tailwind", color: "#428A86" }, // Muted Teal
  { name: "Component Architecture", color: "#6A5296" }, // Muted Purple
  { name: "Data Structures", color: "#B84A7E" }, // Muted Pink
  { name: "Algorithms", color: "#3C8C6B" }, // Muted Green
  { name: "OOPS", color: "#C28327" }, // Muted Amber
  { name: "Git", color: "#B54D38" }, // Muted Red
  { name: "GitHub", color: "#404040" }, // Muted Dark Gray
  { name: "Figma", color: "#B84961" } // Muted Pink/Red
];

const Skills = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="skills" className="py-20 md:py-32 bg-transparent relative z-40 overflow-hidden flex flex-col justify-center min-h-[80vh]">

      <div className="container mx-auto px-6 md:px-12 max-w-[95vw] relative z-10">

        <div className="text-center mb-24 max-w-4xl mx-auto">
          <div className="w-12 h-[1px] bg-white/20 mx-auto mb-8"></div>
          <p className="text-2xl md:text-4xl font-serif italic text-white/50 leading-snug tracking-tight">
            A curated selection of the languages, tools, and frameworks I leverage to engineer robust, high-performance digital experiences.
          </p>
        </div>

        {/* Highly Interactive Text Cloud */}
        <div className="flex flex-wrap gap-x-6 gap-y-4 md:gap-x-12 md:gap-y-8 justify-center text-center">
          {skills.map((skill, index) => {
            // Mix typography styles for that high-end editorial look
            const isSerif = index % 3 === 0 || index === 7;
            const isHovered = hoveredIndex === index;
            const isOthersHovered = hoveredIndex !== null && hoveredIndex !== index;

            return (
              <motion.span
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                // Magnetic drag physics! Makes it incredibly interactive to play with
                drag
                dragConstraints={{ top: 0, bottom: 0, left: 0, right: 0 }}
                dragElastic={0.4}
                whileDrag={{ scale: 1.15, zIndex: 50, rotate: index % 2 === 0 ? 2 : -2 }}
                // Perfectly balanced text size: bigger than before but smaller than 7rem
                className={`text-4xl md:text-5xl lg:text-[5.5rem] leading-none cursor-grab active:cursor-grabbing inline-block relative z-10
                  ${isSerif ? 'font-serif italic font-light' : 'font-sans font-bold tracking-tighter'}
                `}
                animate={{
                  opacity: isOthersHovered ? 0.2 : 1,
                  scale: isHovered ? 1.08 : 1,
                  // Reduced blur slightly so the background text is still recognizable
                  filter: isOthersHovered ? 'blur(4px)' : 'blur(0px)',
                  color: skill.color
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                  scale: { type: "spring", stiffness: 300, damping: 20 }
                }}
              >
                {skill.name}
              </motion.span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
