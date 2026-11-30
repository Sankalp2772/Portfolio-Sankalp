import React from 'react';
import { motion } from 'framer-motion';

const journeySteps = [
  {
    year: '2010 - 2022',
    title: 'Carmel Vidya Vikas School',
    desc: 'Completed early education, culminating in SSLC with an outstanding 99.36% and securing the State 5th Rank.',
  },
  {
    year: '2022 - 2024',
    title: 'EXPERT PU College, Mangalore',
    desc: 'Completed Pre-University Course (PUC) with an excellent score of 94%.',
  },
  {
    year: '2024',
    title: 'KLE Technological University',
    desc: 'Started B.E. in Computer Science & Artificial Intelligence. Became an Office Bearer for the KLE Tech UPSC Aspirants Club.',
  },
  {
    year: '2025',
    title: 'Innovation & Leadership Expansion',
    desc: 'Completed "Voices for Vision". Earned Intro to Cybersecurity & Cybersecurity Essentials certifications. Built ESP32 Smart Arcade. Served as Management Lead & elevated to Vice President & Lead at UPSC Aspirants Club, and Media Secretary for the Association of Computer Science & AI Engineering. Appointed Google Student Ambassador. Participated in IIIT Blockchain competition. Built Plagiarism Detector (DAA) and Smart Home Security (Face Recognition IoT). Became IIM Indore Campus Finalist.',
  },
  {
    year: '2026',
    title: 'Advanced Engineering & ML',
    desc: 'Developed Smart Railway Ticket Reservation (OOP). Built WIDS ML Project (Predicting time-to-threat of Wildfires for evacuation zones). Deployed Career Path Navigator (Full Stack Software Engineering).',
  },
  {
    year: 'Future',
    title: 'Management & Administration',
    desc: 'Aspiring to merge deep technical expertise in AI and Software Engineering with high-level Management and Administration to create large-scale social impact.',
  }
];

export const Journey: React.FC = () => {
  return (
    <section id="journey" className="py-32 bg-background relative z-10">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 tracking-tighter">
            THE JOURNEY
          </h2>
        </motion.div>

        <div className="relative border-l border-white/10 pl-8 md:pl-12 space-y-16">
          {journeySteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-5 h-5 rounded-full bg-background border-2 border-accent-blue group-hover:bg-accent-blue transition-colors shadow-[0_0_15px_rgba(0,209,255,0.5)]" />
              
              <div className="glass-card p-8 rounded-2xl border-white/5 hover:border-accent-blue/30 transition-colors cursor-none">
                <span className="text-accent-blue font-bold tracking-widest text-sm uppercase mb-2 block">
                  {step.year}
                </span>
                <h3 className="text-2xl font-black text-primary mb-4">
                  {step.title}
                </h3>
                <p className="text-secondary leading-relaxed font-light text-sm md:text-base">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
