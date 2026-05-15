import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import resumePdf from '../assets/Sri Teja_Resume.pdf';

const categoryData = {
  technical: {
    title: "Technical Excellence",
    description: "A showcase of engineering milestones, problem-solving, and algorithmic achievements.",
    achievements: [
      { name: "110+ Problems Solved on LeetCode", pdf: resumePdf },
      { name: "100+ Active Coding Streak", pdf: resumePdf }
    ]
  },
  cultural: {
    title: "Cultural & Leadership",
    description: "Awards and recognitions highlighting leadership, arts, and community engagement.",
    achievements: [
      { name: "1st Prize - Essay Writing (CSE Fest)", pdf: resumePdf }
    ]
  },
  others: {
    title: "Miscellaneous Honors",
    description: "A collection of diverse achievements spanning various domains and activities.",
    achievements: [
      { name: "Silver Medalist - Taekwondo Championship", pdf: resumePdf },
      { name: "Taekwondo Champion - Regional Level", pdf: resumePdf }
    ]
  }
};

const AchievementCategory = () => {
  const { category } = useParams();
  const data = categoryData[category];

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <h2>Category Not Found</h2>
        <Link to="/" className="ml-4 underline">Go Back</Link>
      </div>
    );
  }

  return (
    <main className="bg-transparent min-h-screen text-white pt-32 pb-24 relative overflow-hidden">
      
      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        
        {/* Back Navigation */}
        <Link to="/" className="inline-flex items-center text-white/50 hover:text-white transition-colors uppercase tracking-[0.2em] text-[10px] font-bold mb-16 group">
          <svg className="mr-3 transform group-hover:-translate-x-1 transition-transform" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Portfolio
        </Link>

        {/* Luxury Page Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-20 border-b border-white/10 pb-12"
        >
          <div className="text-white/30 font-serif italic text-2xl mb-4">Category</div>
          <h1 className="text-5xl md:text-7xl font-sans font-bold tracking-tight text-white leading-tight mb-8">
            {data.title}
          </h1>
          <p className="text-white/50 text-lg md:text-xl font-sans max-w-2xl leading-relaxed">
            {data.description}
          </p>
        </motion.div>

        {/* Achievements List */}
        <div className="flex flex-col gap-6">
          {data.achievements.map((item, index) => (
            <motion.a
              href={item.pdf}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 + 0.3, duration: 0.6, ease: "easeOut" }}
              className="group block relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 p-6 md:p-10 backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:bg-white/10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-center gap-8">
                {/* Order Number */}
                <span className="text-white/20 font-serif text-3xl md:text-5xl italic group-hover:text-white transition-colors duration-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                
                {/* Achievement Name */}
                <h3 className="text-2xl md:text-3xl font-sans font-bold tracking-tight text-white group-hover:italic group-hover:font-serif transition-all duration-500">
                  {item.name}
                </h3>
              </div>
              
              {/* Call to Action & Icon */}
              <div className="flex items-center gap-4 text-white/40 group-hover:text-white transition-colors duration-500">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold">View Certificate</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </main>
  );
};

export default AchievementCategory;
