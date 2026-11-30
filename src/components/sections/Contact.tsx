import React from 'react';
import { motion } from 'framer-motion';
import { Link, Mail, Phone } from 'lucide-react';

const links = [
  { icon: Link, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sankalp-patil-715520328/' },
  { icon: Link, label: 'GitHub', href: 'https://github.com/Sankalp2772' },
  { icon: Mail, label: 'Email', href: 'mailto:sankalppatil2772@gmail.com' },
  { icon: Phone, label: 'Phone', href: 'tel:+919108802772' },
];

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      {/* Animated Stars Background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-black text-primary mb-6">
            LET'S BUILD SOMETHING
          </h2>
          <h2 className="text-5xl md:text-7xl font-black text-gradient">
            MEANINGFUL
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6"
        >
          {links.map((link, index) => (
            <motion.a
              key={index}
              href={link.href}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-card rounded-full flex items-center gap-3 text-primary font-bold hover:bg-white/10 transition-colors cursor-none border-white/20"
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </motion.a>
          ))}
        </motion.div>
        
        <div className="mt-32 pt-8 border-t border-white/10 text-secondary text-sm">
          © {new Date().getFullYear()} Sankalp Patil. All rights reserved.
        </div>
      </div>
    </section>
  );
};
