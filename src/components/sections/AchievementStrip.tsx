import React from 'react';
import { Brain, Cpu, Zap } from 'lucide-react';

const rows = [
  {
    items: ['Artificial Intelligence', 'Computer Vision', 'Cybersecurity', 'Product Development', 'Data Science', 'Innovation', 'Leadership', 'Entrepreneurship'],
    speed: 'animate-marquee',
    color: 'text-accent-blue',
    icon: Brain
  },
  {
    items: ['Career Path Navigator', 'Voices for Vision', 'Svabhumi', 'PCB Inspection', 'Smart Home Security', 'ESP32 Arcade', 'WIDS Datathon'],
    speed: 'animate-marquee-reverse',
    color: 'text-accent-purple',
    icon: Cpu
  },
  {
    items: ['Google Ambassador', 'IIM Indore', 'IIT Bombay', 'IIIT Dharwad', 'Cisco', 'NIIT Foundation', 'KLE Tech'],
    speed: 'animate-marquee',
    color: 'text-primary',
    icon: Zap
  }
];

export const AchievementStrip: React.FC = () => {
  return (
    <div className="w-full overflow-hidden bg-background py-16 border-y border-white/5 relative flex flex-col gap-6">
      {/* Left/Right Gradients for smooth fade */}
      <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex whitespace-nowrap overflow-hidden">
          <div className={`flex ${row.speed}`}>
            {/* Render 3 times for seamless loop */}
            {[...row.items, ...row.items, ...row.items].map((item, i) => (
              <div key={i} className="flex items-center mx-4">
                <div className="px-8 py-4 glass-card rounded-2xl font-bold tracking-wider text-xl hover:scale-105 transition-transform flex items-center gap-4 cursor-none">
                  <span className={`text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70`}>
                    {item}
                  </span>
                </div>
                {/* Visual Separator */}
                <div className="mx-6 text-white/20">
                  {i % 2 === 0 ? <row.icon className="w-6 h-6" /> : <div className={`w-3 h-3 rounded-full bg-current ${row.color} blur-[2px]`} />}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
