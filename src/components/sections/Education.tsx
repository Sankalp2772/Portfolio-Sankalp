import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Trophy, BookOpen, User } from 'lucide-react';

const educationData = [
  {
    level: 'B.E. – Computer Science & AI',
    institute: 'KLE Technological University, Hubballi',
    duration: '2024 – 2028',
    icon: GraduationCap,
    details: 'Pursuing undergraduate studies with a focus on AI, Systems, and Product Building.'
  },
  {
    level: 'Pre-University Course (PUC)',
    institute: 'Expert Pre-University College, Mangalore',
    duration: '2022 - 2024',
    icon: BookOpen,
    details: 'Achieved an outstanding score of 94%.'
  },
  {
    level: 'SSLC - STATE 5TH RANK',
    institute: 'Carmel Vidya Vikas School, Bailhongal',
    duration: '2010 - 2022',
    icon: Trophy,
    details: 'Achieved a stellar score of 99.36% and secured the 5th Rank in the State.'
  }
];

const credentials = [
  { label: 'Name', value: 'Sankalp Prakash Patil' },
  { label: 'USN', value: '01FE24BCI095' },
  { label: 'Roll No', value: '223' },
  { label: 'Email', value: 'sankalppatil2772@gmail.com' },
  { label: 'Inst. Email', value: '01fe24bci095@kletech.ac.in' },
  { label: 'Phone', value: '+91 9108802772' },
];

export const Education: React.FC = () => {
  return (
    <section className="py-32 bg-background relative border-t border-white/5 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[500px] bg-accent-purple/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-pink tracking-tighter">
            ACADEMIC EXCELLENCE
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Education Timeline */}
          <div className="lg:col-span-2 space-y-8">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-8 rounded-3xl relative group cursor-none overflow-hidden"
              >
                <div className="absolute right-0 top-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-accent-purple/20 transition-colors duration-500" />
                <div className="flex gap-6 relative z-10">
                  <div className="shrink-0 mt-2">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 group-hover:bg-accent-purple/20 transition-all">
                      <item.icon className="w-7 h-7 text-white/70 group-hover:text-accent-purple" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-accent-purple transition-colors">
                      {item.level}
                    </h3>
                    <div className="text-accent-blue font-semibold text-sm mb-2 uppercase tracking-wide">
                      {item.institute} • {item.duration}
                    </div>
                    <p className="text-secondary leading-relaxed">
                      {item.details}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Credentials */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6 md:p-8 rounded-3xl h-full flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <User className="w-8 h-8 text-accent-orange" />
                <h3 className="text-xl md:text-2xl font-bold text-primary">Credentials</h3>
              </div>
              
              <div className="grid gap-3 flex-1">
                {credentials.map((cred, i) => (
                  <div key={i} className="p-3 rounded-xl bg-black/40 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-1 md:gap-4 group hover:border-accent-orange/30 transition-colors">
                    <span className="text-secondary text-sm font-medium whitespace-nowrap">{cred.label}</span>
                    <span className="text-sm font-bold text-primary group-hover:text-accent-orange transition-colors break-words md:text-right">
                      {cred.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
