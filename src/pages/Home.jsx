import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Bio from '../components/Bio';
import Works from '../components/Works';
import Stories from '../components/Stories';
import Footer from '../components/Footer';
import Skills from '../components/Skills';
import Statement from '../components/Statement';
import Experience from '../components/Experience';
import Achievements from '../components/Achievements';
import CTA from '../components/CTA';

// Assets
import heroImg from '../assets/hero3.jpeg';

function Home() {
  const works = [
    { title: "Refined Aromas", category: "Still Life", image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1000" },
    { title: "Tokyo Impressions", category: "Street", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80&w=1000" },
    { title: "Wild Florals", category: "Botanical", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=1000" },
    { title: "Studies in Light", category: "Abstract", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1000" },
    { title: "Urban Motion", category: "Cityscape", image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1000" },
    { title: "Geometry of Space", category: "Architecture", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" },
  ];

  return (
    <main className="bg-transparent min-h-screen">
      <Navbar />

      {/* Cinematic Reveal Sequence: Long 400vh sticky duration */}
      <section id="home" className="relative h-[400vh]">
        {/* Anchor point for the 'About' nav link - positioned halfway down so the scroll perfectly reveals the Bio */}
        <div id="about" className="absolute top-[200vh] w-full h-1 pointer-events-none"></div>

        <div className="sticky top-0 h-screen overflow-hidden">
          {/* Bio is the bottom layer (z-10) */}
          <Bio />

          {/* Hero is the top layer (z-20) */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <Hero image={heroImg} />
          </div>
        </div>
      </section>

      <div className="relative z-30 bg-transparent">
        <Works works={works} />
      </div>

      <Skills />
      <Statement />
      <Experience />
      <Achievements />
      <CTA />
    </main>
  );
}

export default Home;
