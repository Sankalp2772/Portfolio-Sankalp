import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { num: '9+', label: 'Major Projects' },
  { num: '6+', label: 'Leadership & Internship Roles' },
  { num: '7+', label: 'Recognitions & Certifications' },
  { num: '3+', label: 'National-Level Competitions' },
];

export const Stats: React.FC = () => {
  return (
    <section className="py-24 bg-background border-t border-white/5 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 mb-4">
                {stat.num}
              </div>
              <div className="text-sm md:text-base font-semibold text-secondary uppercase tracking-widest max-w-[150px]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
