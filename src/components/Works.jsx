import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: '01', title: 'Emergency Home Services Platform', role: 'Fullstack Dev', tools: 'React.ts, Node, MongoDB', bg: 'rgba(0, 30, 80, 0.3)' },
  { id: '02', title: ' MovieMate – Movie Discovery Web App', role: 'Fullstack Dev', tools: 'React.ts, Node, MongoDB', bg: 'rgba(10, 20, 60, 0.3)' },
  { id: '03', title: 'NEXUS UI', role: 'Design Systems', tools: 'Framer Motion', bg: 'rgba(0, 40, 70, 0.3)' },
  { id: '04', title: 'LUMINA', role: 'Creative Dev', tools: 'GSAP, WebGL', bg: 'rgba(20, 30, 50, 0.3)' }
];

const Works = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const scrollWidth = containerRef.current?.scrollWidth || 0;
      const windowWidth = window.innerWidth;

      gsap.to(containerRef.current, {
        x: -(scrollWidth - windowWidth + 200), // extra padding
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${scrollWidth}`
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{
        height: '100vh',
        width: '100%',
        overflow: 'hidden',
        position: 'relative',
        background: 'transparent',
        paddingTop: '10vh'
      }}
    >
      <div style={{ position: 'absolute', top: '10%', left: '5%', zIndex: 10 }}>
        <h2 className="heading-font text-stroke" style={{ fontSize: '6rem', margin: 0, opacity: 0.3 }}>MY WORK</h2>
      </div>

      <div
        ref={containerRef}
        style={{
          display: 'flex',
          gap: '50px',
          padding: '20vh 5vw 0',
          width: 'max-content',
          height: '100%'
        }}
      >
        {projects.map((project, i) => (
          <div
            key={i}
            className="hoverable"
            style={{
              width: '60vw',
              minWidth: '400px',
              maxWidth: '800px',
              height: '60vh',
              background: project.bg,
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderRadius: '24px',
              padding: '40px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
              transition: 'transform 0.4s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.6)', fontFamily: "'Geist Sans', system-ui, sans-serif" }}>
                {project.id}
              </span>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '5px', fontFamily: "'Geist Sans', system-ui, sans-serif" }}>{project.role}</p>
                <p style={{ fontSize: '14px', color: '#ffffff', fontFamily: "'Geist Sans', system-ui, sans-serif", fontWeight: '500' }}>{project.tools}</p>
              </div>
            </div>

            <h3 className="heading-font" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', margin: 0, position: 'relative', zIndex: 10, color: '#ffffff', maxWidth: '45%', lineHeight: '1.1' }}>{project.title}</h3>

            {/* Premium visual placeholder for project image */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              right: '40px',
              width: '45%',
              height: '75%',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
              borderRadius: '24px 24px 0 0',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderBottom: 'none',
              boxShadow: 'inset 0 0 20px rgba(255,255,255,0.02), 0 -10px 40px rgba(0,0,0,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              {/* Premium Inner Glow */}
              <div style={{
                position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1), transparent 70%)'
              }}></div>

              {/* Elegant Image Icon */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'relative', zIndex: 2 }}>
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Works;
