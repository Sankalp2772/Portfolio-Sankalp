import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const Vision: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section 
      className="h-screen bg-background relative overflow-hidden flex flex-col justify-center items-center text-center z-10"
      ref={containerRef}
      onMouseMove={handleMouseMove}
    >
      {/* Cinematic Starfield & Horizon */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Stars */}
        {Array.from({ length: 100 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Digital Horizon Light Beams */}
        <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-gradient-to-t from-accent-blue/10 to-transparent blur-3xl opacity-50" />
        <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[150%] h-[50vh] rounded-[100%] bg-accent-purple/20 blur-[100px] border-t border-accent-blue/30" />
      </div>

      {/* Spotlight Effect */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.03), transparent 40%)`
        }}
      />

      <div className="container mx-auto px-6 relative z-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-black leading-tight mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-white/30 uppercase max-w-6xl mx-auto tracking-tighter"
        >
          BUILDING TECHNOLOGY FOR HUMAN PROGRESS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xl md:text-3xl font-light text-secondary max-w-4xl mx-auto leading-relaxed"
        >
          Combining artificial intelligence, innovation, leadership, entrepreneurship, and social impact to create meaningful solutions for the future.
        </motion.p>
      </div>
    </section>
  );
};
