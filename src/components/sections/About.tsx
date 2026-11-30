import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-4xl md:text-6xl font-black text-primary mb-8 tracking-tighter">
              WHO AM I?
            </h2>
            <div className="space-y-6 text-secondary text-lg leading-relaxed font-light">
              <p>
                I am Sankalp Prakash Patil, a Bachelor of Engineering student in Computer Science and Artificial Intelligence at KLE Technological University. I am driven by curiosity, leadership, and the desire to create meaningful impact through technology and innovation.
              </p>
              <p>
                My journey spans technical development, student leadership, social innovation, and community building. I enjoy exploring diverse domains including artificial intelligence, cybersecurity, software development, embedded systems, entrepreneurship, and strategic problem-solving. Beyond academics, I actively contribute to student organizations, innovation competitions, and initiatives that aim to solve real-world challenges.
              </p>
              <p>
                I believe in learning through execution—transforming ideas into projects, concepts into systems, and opportunities into experiences. Whether developing technology solutions, leading teams, participating in competitions, or building social-impact initiatives, I strive to combine analytical thinking with practical implementation.
              </p>
              <p>
                My long-term vision is to become a leader who can bridge technology, innovation, and societal needs, creating solutions that are scalable, sustainable, and beneficial to people at large.
              </p>
            </div>
          </motion.div>

          {/* Profile Photo Container */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 group">
              {/* Animated Glow Rings */}
              <div className="absolute inset-0 rounded-full border border-white/10 group-hover:border-accent-blue/30 transition-colors animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-[-20px] rounded-full border border-dashed border-white/5 group-hover:border-accent-purple/20 transition-colors animate-[spin_30s_linear_infinite_reverse]" />
              <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/20 to-accent-purple/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Image Frame */}
              <div className="absolute inset-4 rounded-full overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm shadow-2xl">
                <img 
                  src="/profile.jpeg" 
                  alt="Sankalp Patil" 
                  className="w-full h-full object-cover filter grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop';
                  }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
