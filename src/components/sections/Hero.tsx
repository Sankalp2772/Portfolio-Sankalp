import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Shield, Target, Heart, Sparkles, LayoutDashboard } from 'lucide-react';

const coreOrbits = [
  { label: 'Artificial Intelligence', icon: Brain, color: 'text-accent-blue' },
  { label: 'Cybersecurity', icon: Shield, color: 'text-accent-purple' },
  { label: 'Leadership', icon: Target, color: 'text-accent-pink' },
  { label: 'Innovation', icon: Sparkles, color: 'text-accent-orange' },
  { label: 'Product Building', icon: LayoutDashboard, color: 'text-primary' },
  { label: 'Social Impact', icon: Heart, color: 'text-accent-blue' },
];

const floatingCards = [
  { text: '₹1 Lakh Grant Selected', delay: 0, x: -150, y: -100 },
  { text: 'TIDE 2.0 Support', delay: 1, x: 180, y: -60 },
  { text: 'IIM Indore Finalist', delay: 2, x: -120, y: 150 },
  { text: 'Cisco CyberOps', delay: 0.5, x: 160, y: 120 },
  { text: 'Google Ambassador', delay: 1.5, x: 0, y: -180 },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background Dynamic Lighting & Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent-blue/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent-purple/10 blur-[150px] rounded-full" />
        
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Visual Content - Background 3D Floating Grid */}
      <div className="absolute inset-0 z-0 flex items-center justify-center perspective-[1200px] pointer-events-none opacity-40 md:opacity-60">
        <motion.div 
          className="relative w-full h-full transform-style-3d flex items-center justify-center"
          initial={{ rotateX: 25, rotateY: -25 }}
          animate={{ 
            rotateX: [25, 30, 25],
            rotateY: [-25, -20, -25],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Core Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-gradient-to-tr from-accent-blue via-accent-purple to-accent-pink blur-[120px] opacity-30 rounded-full" style={{ transform: 'translateZ(-100px)' }} />

          {/* Floating Core Skills */}
          {coreOrbits.map((orb, i) => {
            const angle = (i * Math.PI * 2) / coreOrbits.length;
            const radius = 220;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const z = (i % 2 === 0 ? 40 : 80);

            return (
              <motion.div
                key={`orb-${i}`}
                className="absolute top-1/2 left-1/2 glass-card px-5 py-3 rounded-2xl flex flex-col items-center gap-2 border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] backdrop-blur-md bg-black/40"
                style={{
                  x: `calc(-50% + ${x}px)`,
                  y: `calc(-50% + ${y}px)`,
                  z: z,
                }}
                animate={{
                  z: [z, z + 30, z],
                  y: [`calc(-50% + ${y}px)`, `calc(-50% + ${y - 15}px)`, `calc(-50% + ${y}px)`]
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3
                }}
              >
                <div className={`p-2 rounded-xl bg-white/5 ${orb.color} shadow-inner`}>
                  <orb.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold text-primary tracking-wide">{orb.label}</span>
              </motion.div>
            );
          })}

          {/* Floating Achievement Cards */}
          {floatingCards.map((card, i) => (
            <motion.div
              key={`card-${i}`}
              className="absolute top-1/2 left-1/2 glass-card px-4 py-2 rounded-xl border border-white/20 flex items-center shadow-[0_0_30px_rgba(255,255,255,0.1)] backdrop-blur-xl bg-black/60"
              style={{
                x: `calc(-50% + ${card.x}px)`,
                y: `calc(-50% + ${card.y}px)`,
                z: 160 + (i * 25),
              }}
              animate={{
                y: [`calc(-50% + ${card.y}px)`, `calc(-50% + ${card.y - 20}px)`, `calc(-50% + ${card.y}px)`],
                rotateZ: [0, 2, -2, 0]
              }}
              transition={{
                duration: 6 + (i % 3),
                repeat: Infinity,
                ease: "easeInOut",
                delay: card.delay
              }}
            >
              <div className="w-2 h-2 rounded-full bg-accent-blue animate-pulse mr-2 shadow-[0_0_10px_rgba(0,195,255,0.8)]" />
              <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 whitespace-nowrap">{card.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Main Centered Content */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center mt-[-10vh]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="mb-6 md:mb-8 max-w-4xl"
        >
          <span className="text-accent-blue font-bold tracking-[0.15em] uppercase text-xs md:text-sm lg:text-base leading-relaxed drop-shadow-md">
            Creating Intelligent Solutions, Leading Meaningful Change, and Exploring the Future of Technology.
          </span>
        </motion.div>
        
        <motion.h1 
          className="font-black uppercase tracking-tighter w-full flex flex-col items-center select-none"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, type: "spring", stiffness: 100 }}
        >
          <span 
            className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-400 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] pb-2 lg:pb-4"
            style={{ fontSize: 'clamp(4rem, 12vw, 11rem)', lineHeight: '0.85' }}
          >
            SANKALP
          </span>
          <span 
            className="block text-transparent bg-clip-text bg-gradient-to-b from-gray-300 via-gray-400 to-gray-600 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]"
            style={{ fontSize: 'clamp(4rem, 12vw, 11rem)', lineHeight: '0.85' }}
          >
            PATIL
          </span>
        </motion.h1>
      </div>

      {/* Bottom Layout Layer */}
      <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 bg-gradient-to-t from-background via-background/80 to-transparent">
        
        {/* Left Info Block */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="border-l-2 border-accent-purple pl-4 text-left max-w-2xl backdrop-blur-sm"
        >
          <h3 className="text-white font-bold text-lg md:text-xl mb-1">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">Sankalp Patil</span>
          </h3>
          <p className="text-secondary text-xs md:text-sm lg:text-base font-medium leading-relaxed uppercase tracking-wider">
            Building Technology for Social Impact <span className="text-accent-purple mx-1">|</span> 
            Computer Science & AI Student <span className="text-accent-purple mx-1">|</span> 
            Exploring Management & Entrepreneurship <span className="text-accent-purple mx-1">|</span> 
            Passionate about Strategy, Leadership
          </p>
        </motion.div>

        {/* Right Action Button */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="w-full md:w-auto flex justify-start md:justify-end shrink-0"
        >
          <button className="px-8 py-4 bg-gradient-to-r from-accent-purple to-accent-blue text-white font-black tracking-widest text-sm rounded-full hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] w-full md:w-auto group">
            GET IN TOUCH
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
        
      </div>
    </section>
  );
};
