import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const stories = [
  {
    quote: "Arden immediately understood our vision and brought it to life more beautifully than we imagined. The photos feel personal, timeless, and full of warmth.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
  },
  {
    quote: "Arden created a space where we felt completely at ease. The final result was not only stunning but also captured the essence of who we are.",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=800",
  },
  {
    quote: "From the first meeting to the final photos, the entire process with Arden felt smooth and collaborative. The images tell a story we’ll treasure forever.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
  }
];

const Stories = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % stories.length);
    }, 5500); // 3.5s interval
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-transparent px-8">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">

        {/* 'Flash' Image Transition */}
        <div className="relative w-64 h-80 mb-12 overflow-hidden bg-gray-50 rounded-sm">
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={stories[index].image}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }} // Remove vanish animation
              transition={{ duration: 0.1, ease: "linear" }} // Fast 'Flash' speed
              className="w-full h-full object-cover grayscale"
              alt="Client"
            />
          </AnimatePresence>
        </div>

        {/* Client notes Label */}
        <div className="text-sm uppercase tracking-[0.2em] text-[#717171] mb-8 font-medium">
          Client notes
        </div>

        {/* 'Flash' Quote Transition */}
        <div className="min-h-[160px] flex items-center justify-center px-4">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }} // No exit vanish
              transition={{ duration: 0.1, ease: "linear" }} // Fast 'Flash' speed
              className="text-xl md:text-2xl font-medium leading-[1.5] text-white max-w-2xl text-balance"
            >
              “{stories[index].quote}”
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Minimalist Pagination Dots */}
        <div className="mt-16 flex gap-4">
          {stories.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${idx === index ? 'bg-black scale-110' : 'bg-gray-200'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stories;
