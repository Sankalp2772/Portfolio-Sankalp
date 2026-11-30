import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Code, Zap, BookOpen, Star, ExternalLink } from 'lucide-react';

const certs = [
  { name: 'Introduction to Cybersecurity', icon: Shield, org: 'Cisco', link: '#' },
  { name: 'Cybersecurity Essentials', icon: Shield, org: 'Cisco', link: '#' },
  { name: 'Junior Cybersecurity Analyst Path', icon: Target, org: 'Cisco', link: '#' },
  { name: 'CyberOps Associate', icon: Shield, org: 'Cisco', link: '#' },
  { name: 'Ignite 180', icon: Zap, org: 'Innovation', link: '#' },
  { name: 'Jack of All Trades', icon: Code, org: 'Tech', link: '#' },
  { name: 'IIM Indore Finalist', icon: Star, org: 'Business', link: '#' },
  { name: 'IIIT Dharwad Participant', icon: BookOpen, org: 'Education', link: '#' },
];

export const Certifications: React.FC = () => {
  return (
    <section className="py-32 bg-background relative border-t border-white/5 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-accent-blue/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 tracking-tighter">
            CERTIFICATION WALL
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {certs.map((cert, index) => (
            <motion.a
              href={cert.link}
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass-card p-6 rounded-2xl group cursor-none relative overflow-hidden block"
            >
              {/* Glowing border trace effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/0 via-accent-blue/20 to-accent-blue/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ transform: 'translateX(-100%)', animation: 'marquee 2s linear infinite' }} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-accent-blue/10 transition-colors">
                    <cert.icon className="w-6 h-6 text-white/50 group-hover:text-accent-blue transition-colors" />
                  </div>
                  <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-accent-blue transition-colors" />
                </div>
                
                <span className="text-xs font-bold text-white/30 uppercase tracking-widest mb-2 block">{cert.org}</span>
                <h3 className="text-lg font-bold text-primary leading-snug mt-auto group-hover:text-accent-blue transition-colors">
                  {cert.name}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
