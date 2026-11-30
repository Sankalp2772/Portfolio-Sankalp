import React from 'react';
import { motion } from 'framer-motion';
import { Database, Layout, Cpu, Terminal, Sparkles } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages & Core',
    icon: Terminal,
    skills: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'SQL'],
    color: 'text-accent-blue'
  },
  {
    title: 'Web Development',
    icon: Layout,
    skills: ['React', 'Node.js', 'HTML5', 'CSS3', 'Tailwind'],
    color: 'text-accent-purple'
  },
  {
    title: 'AI & Data Science',
    icon: Sparkles,
    skills: ['PyTorch', 'Machine Learning', 'Data Analysis', 'Survival Analysis'],
    color: 'text-accent-pink'
  },
  {
    title: 'Systems & Hardware',
    icon: Cpu,
    skills: ['Linux', 'ESP32', 'Arduino IDE', 'IoT', 'Embedded Systems'],
    color: 'text-accent-orange'
  },
  {
    title: 'Tools & Databases',
    icon: Database,
    skills: ['Git', 'GitHub', 'MySQL', 'VS Code'],
    color: 'text-primary'
  }
];

export const Skills: React.FC = () => {
  return (
    <section className="py-32 bg-background relative border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple tracking-tighter">
            TECHNICAL ARSENAL
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl border-white/5 hover:border-white/20 transition-all duration-300 group cursor-none"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-white/5 group-hover:scale-110 transition-transform">
                  <category.icon className={`w-8 h-8 ${category.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-primary">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 rounded-full bg-black/40 border border-white/10 text-secondary text-sm font-medium hover:text-primary hover:border-white/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
