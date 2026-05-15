import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = [
  { id: 'technical', title: "Technical", subtitle: "Engineering & Logic", number: "01" },
  { id: 'cultural', title: "Cultural", subtitle: "Arts & Leadership", number: "02" },
  { id: 'others', title: "Others", subtitle: "Miscellaneous Highlights", number: "03" }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 md:py-32 bg-transparent relative z-40 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 max-w-7xl">

        {/* Luxury Editorial Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 border-b border-white/10 pb-8">
          <h2 className="text-5xl md:text-7xl lg:text-[5rem] font-serif tracking-tight text-white leading-none">
            Milestones &<br />
            <span className="italic font-light text-white/40">Achievements</span>
          </h2>
          <p className="text-white/40 uppercase tracking-[0.2em] text-xs font-semibold max-w-xs md:text-right mt-8 md:mt-0">
            A track record of excellence and consistency
          </p>
        </div>

        {/* Premium Button Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
          {categories.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
            >
              <Link to={`/achievements/${item.id}`} className="block group relative cursor-pointer">

                {/* Number indicator */}
                <div className="text-white/20 font-serif text-4xl mb-6 group-hover:text-white transition-colors duration-500">
                  {item.number}
                </div>

                {/* Animated Separator Line */}
                <div className="w-full h-[1px] bg-white/10 mb-6 relative">
                  <div className="absolute top-0 left-0 h-[1px] bg-white w-0 group-hover:w-full transition-all duration-700 ease-[cubic-bezier(0.33,1,0.68,1)]"></div>
                </div>

                {/* Button Box with Glassmorphism Hover Effect */}
                <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-8 backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:bg-white/10 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">

                  {/* Arrow Icon */}
                  <div className="absolute top-8 right-8 text-white/30 group-hover:text-white transition-colors duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </div>

                  {/* Text content */}
                  <h3 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-white mb-3 transition-all duration-500 mt-4">
                    {item.title}
                  </h3>

                  <p className="text-white/50 font-sans tracking-widest text-[10px] uppercase font-semibold">
                    Explore {item.subtitle}
                  </p>
                </div>

              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
