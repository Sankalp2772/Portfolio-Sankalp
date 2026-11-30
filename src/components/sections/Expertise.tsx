import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Shield, Box, Users, HeartHandshake } from 'lucide-react';

const expertises = [
  {
    num: '01',
    title: 'Artificial Intelligence',
    desc: 'Designing intelligent systems, AI-powered applications, recommendation systems, and automation solutions.',
    icon: Brain,
    color: 'group-hover:text-accent-blue',
  },
  {
    num: '02',
    title: 'Full Stack Development',
    desc: 'Building scalable web applications using React, Node.js, APIs, databases, and cloud-ready architectures.',
    icon: Code,
    color: 'group-hover:text-accent-purple',
  },
  {
    num: '03',
    title: 'Cybersecurity',
    desc: 'Network security, security fundamentals, ethical hacking labs, and cybersecurity awareness.',
    icon: Shield,
    color: 'group-hover:text-accent-pink',
  },
  {
    num: '04',
    title: 'Product Development',
    desc: 'Transforming ideas into products through design thinking, user-centric development, and execution.',
    icon: Box,
    color: 'group-hover:text-accent-orange',
  },
  {
    num: '05',
    title: 'Leadership & Management',
    desc: 'Managing teams, organizing events, coordinating initiatives, and driving impactful outcomes.',
    icon: Users,
    color: 'group-hover:text-accent-blue',
  },
  {
    num: '06',
    title: 'Social Innovation',
    desc: 'Using technology to solve accessibility, education, and social-impact challenges.',
    icon: HeartHandshake,
    color: 'group-hover:text-primary',
  },
];

export const Expertise: React.FC = () => {
  return (
    <section className="py-32 bg-white text-background relative rounded-t-[3rem] -mt-12 z-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-6xl md:text-8xl font-black text-background">
            EXPERTISE
          </h2>
          <div className="w-full h-[1px] bg-background/10 mt-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertises.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-background/5 hover:bg-background/10 transition-all duration-300 group cursor-none"
            >
              <div className="flex justify-between items-start mb-8">
                <span className="text-xl font-black text-background/30 group-hover:text-background/50 transition-colors">
                  {item.num}
                </span>
                <item.icon className={`w-8 h-8 text-background/40 transition-colors duration-300 ${item.color}`} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-background/70 font-medium leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
