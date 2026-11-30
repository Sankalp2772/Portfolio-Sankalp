import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const flagshipData = [
  {
    title: 'SOCIAL IMPACT',
    feature: 'Voices for Vision',
    desc: 'Bridging educational gaps for blind students through curated audio resources and future AI-powered accessibility solutions.',
    img: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?q=80&w=2000&auto=format&fit=crop', // Abstract headphones/audio
    tags: ['Accessibility', 'Inclusive Education', 'AI Assistance']
  },
  {
    title: 'INNOVATION',
    feature: 'Svabhumi',
    desc: 'A social venture focused on rebuilding Indian farming with dignity. Selected for IIM Indore Pitch, TIDE 2.0, and KLE CTIE.',
    img: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=2000&auto=format&fit=crop', // Abstract agriculture tech
    tags: ['Agriculture Tech', 'Rural Innovation', 'Sustainability']
  },
  {
    title: 'INTELLIGENCE',
    feature: 'AI PCB Inspection System',
    desc: 'Computer vision powered quality inspection platform for electronics manufacturing, automating defect detection with AI.',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop', // Tech board/PCB
    tags: ['Computer Vision', 'Deep Learning', 'Manufacturing']
  },
  {
    title: 'PRODUCT BUILDING',
    feature: 'Career Path Navigator',
    desc: 'AI-assisted career exploration platform featuring mindmaps, roadmaps, comparisons, and intelligent guidance.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop', // Dashboard/Data
    tags: ['Full Stack', 'AI Integration', 'UX Design']
  }
];

const FlagshipCard = ({ data, index, progress, targetScale }: any) => {
  const scale = useTransform(progress, [index * 0.25, 1], [1, targetScale]);
  
  return (
    <div className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, top: `calc(-10% + ${index * 40}px)` }}
        className="w-full max-w-6xl h-[70vh] rounded-[3rem] relative overflow-hidden flex flex-col justify-end p-12 md:p-20 shadow-2xl origin-top"
      >
        {/* Background Image with Overlays */}
        <div className="absolute inset-0 z-0">
          <img src={data.img} alt={data.feature} className="w-full h-full object-cover scale-110 filter brightness-[0.4] contrast-125 saturate-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-accent-blue/10 mix-blend-overlay" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-accent-blue font-black tracking-[0.3em] uppercase text-sm md:text-base block mb-4"
          >
            {data.title}
          </motion.span>
          
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight"
          >
            {data.feature}
          </motion.h3>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-10"
          >
            {data.desc}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            {data.tags.map((tag: string, i: number) => (
              <span key={i} className="px-6 py-2 rounded-full glass-card text-white text-sm font-semibold tracking-wide border-white/20 backdrop-blur-md">
                {tag}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export const Flagship: React.FC = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={container} className="relative z-20 pb-32 mt-32" style={{ height: '400vh' }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center items-center pointer-events-none z-0">
        <h2 className="text-[12vw] font-black text-white/5 uppercase leading-none tracking-tighter">
          IDEAS TO IMPACT
        </h2>
      </div>
      
      <div className="absolute top-0 w-full">
        {flagshipData.map((data, i) => {
          const targetScale = 1 - ((flagshipData.length - i) * 0.05);
          return (
            <FlagshipCard key={i} index={i} data={data} progress={scrollYProgress} targetScale={targetScale} />
          );
        })}
      </div>
    </section>
  );
};
