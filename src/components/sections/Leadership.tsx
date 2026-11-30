import React from 'react';
import { motion } from 'framer-motion';

const roles = [
  { title: 'Vice President & Lead', org: 'KLE Tech UPSC Aspirants Club' },
  { title: 'Media Secretary', org: 'Association of Computer Science & Artificial Intelligence Engineering, KLE Tech' },
  { title: 'Google Student Ambassador', org: 'Google' },
  { title: 'Junior Head & Sec.', org: 'Student Secretary Council, KLETech', events: ['Kaladevi 24/25', 'Sapphire 2024', 'ISRO Space Week', 'Alumni Meet', 'Pleiades 2026'] },
  { title: 'Member', org: 'Kannada Nityotsava Balaga' },
  { title: 'Intern', org: 'NIIT Foundation' },
  { title: 'Intern', org: 'Agnirav' },
];

export const Leadership: React.FC = () => {
  return (
    <section className="py-32 bg-background relative overflow-hidden z-10">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-pink tracking-tighter">
            LEADING BEYOND THE CLASSROOM
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                rotateX: 5, 
                rotateY: 5,
                boxShadow: "0 25px 50px -12px rgba(123, 97, 255, 0.25)" 
              }}
              style={{ transformPerspective: 1000 }}
              className="glass-card p-10 rounded-3xl border-white/5 hover:border-accent-purple/30 transition-all duration-300 cursor-none flex flex-col justify-center items-center text-center min-h-[250px]"
            >
              <h3 className="text-2xl font-black text-primary mb-3">
                {role.title}
              </h3>
              <p className="text-secondary font-medium tracking-wide uppercase text-sm mb-4">
                {role.org}
              </p>
              {role.events && (
                <div className="flex flex-wrap justify-center gap-2 mt-2">
                  {role.events.map((event, i) => (
                    <span key={i} className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-white/50 border border-white/10 uppercase tracking-wider">
                      {event}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
