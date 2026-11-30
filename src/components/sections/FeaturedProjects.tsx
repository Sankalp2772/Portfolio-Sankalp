import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Smart EV Battery Management Using AI-Assisted SDLC',
    category: 'AI & Systems',
    problem: 'EV batteries demand precise real-time telemetry, predictive monitoring, and thermal safety controls to prevent degradation and failures.',
    impact: 'Engineered telemetry ingestion, real-time monitoring, temperature forecasting, range estimation, and hybrid anomaly detection.',
    tech: ['FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'MQTT', 'ESP32'],
    img: 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Automatic CUDA Kernel Tuning for AI Workloads',
    category: 'GPU & AI Performance',
    problem: 'AI workloads require tailored CUDA kernel configurations to avoid memory bandwidth bottlenecks and compute underutilization.',
    impact: 'Automated optimization and tuning of CUDA kernel configurations for maximum execution efficiency and peak GPU performance.',
    tech: ['CUDA', 'C++', 'GPU Optimization', 'Deep Learning'],
    img: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Forecast-Aware & SLO-Constrained DAG Microservices Placement',
    category: 'Cloud & AI Agents',
    problem: 'Deploying DAG-based microservices across geo-distributed Kubernetes clusters while meeting strict SLO deadlines under variable loads.',
    impact: 'Implemented cooperative AI agents for forecast-aware resource allocation, SLO-constrained scheduling, and Service Function Chain (SFC) orchestration.',
    tech: ['Kubernetes', 'Multi-Agent AI', 'Distributed Systems', 'SLO Scheduling'],
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Incremental Build Dependency Resolution Tool',
    category: 'Systems & Developer Tools',
    problem: 'Full recompilation cycles in large codebases waste critical developer time and compute resources.',
    impact: 'Formulated intelligent dependency graph analysis, change propagation, and minimal-overhead efficient incremental rebuilds.',
    tech: ['Dependency Graphs', 'Build Systems', 'Graph Algorithms', 'C++ / Python'],
    img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Traffic Forecasting Using STGNN',
    category: 'Deep Learning & Graphs',
    problem: 'Urban traffic flows exhibit complex spatial interdependencies and dynamic temporal variations difficult to model with standard time series.',
    impact: 'Deployed Spatio-Temporal Graph Neural Networks (STGNN) to accurately capture spatial topologies and temporal traffic rhythms.',
    tech: ['STGNN', 'PyTorch Geometric', 'Graph Neural Networks', 'Deep Learning'],
    img: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Industrial Brain – FastAPI Project',
    category: 'Backend & Industrial AI',
    problem: 'Industrial operations lack resilient, low-latency microservices for high-throughput sensor telemetry ingestion and intelligence.',
    impact: 'Developed a robust FastAPI-based backend architecture delivering high-performance APIs for intelligent industrial automation.',
    tech: ['FastAPI', 'Python', 'Asynchronous Architecture', 'REST APIs'],
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'TravelAgent – AI Agent-Based Travel Assistant',
    category: 'Agentic AI',
    problem: 'Travel planning involves fragmented workflows across booking, itinerary formulation, and dynamic real-time changes.',
    impact: 'Built an autonomous AI agent capable of multi-step travel coordination, dynamic itinerary planning, and intelligent task execution.',
    tech: ['Agentic AI', 'LLMs', 'Python', 'Tool Calling'],
    img: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'TalentHub – Placement Coordination Platform',
    category: 'Web Platform',
    problem: 'Campus placement workflows are often fragmented across multiple disparate communication channels and spreadsheets.',
    impact: 'Constructed a centralized placement management platform streamlining student profiles, company drives, and hiring workflows.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Workflow Automation'],
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Q-SIGN GUARD – Quantum-Based Cryptography',
    category: 'Security & Quantum',
    problem: 'Modern digital signature algorithms remain vulnerable to emerging quantum computing attacks and Shor’s algorithm.',
    impact: 'Researched and built post-quantum secure cryptographic signatures resilient against quantum cryptanalysis.',
    tech: ['Quantum Cryptography', 'Post-Quantum Algorithms', 'Information Security'],
    img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Career Path Navigator',
    category: 'Product Building',
    problem: 'Students lack personalized, data-driven guidance for career exploration.',
    impact: 'Provides visual roadmaps and AI guidance for clear decision making.',
    tech: ['React', 'Node.js', 'AI Integration'],
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    link: 'https://cpn-se.onrender.com/',
  },
  {
    title: 'Voices for Vision',
    category: 'Social Innovation',
    problem: 'Visually impaired students face barriers in accessing standard educational materials.',
    impact: 'Delivers curated audio resources ensuring inclusive education.',
    tech: ['AI Assistance', 'Accessibility Tech', 'Audio Processing'],
    img: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?q=80&w=1000&auto=format&fit=crop',
    link: 'https://sites.google.com/kletech.ac.in/sankalppatil554?usp=sharing',
  },
  {
    title: 'WIDS Wildfire Threat Prediction',
    category: 'Machine Learning',
    problem: 'Predicting the time-to-threat of wildfires for evacuation zones.',
    impact: 'Generated high-accuracy ML models for disaster management and evacuation.',
    tech: ['Machine Learning', 'Data Analysis', 'Python'],
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    link: 'https://sites.google.com/view/mlbcit07?usp=sharing',
  },
  {
    title: 'ESP32 Smart Arcade',
    category: 'Embedded Systems',
    problem: 'Traditional arcade machines lack IoT connectivity and remote control.',
    impact: 'Built a fully connected, WiFi/Bluetooth controlled arcade experience.',
    tech: ['ESP32', 'C++', 'Mechanical Systems'],
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    link: 'https://sites.google.com/kletech.ac.in/exploration27?usp=sharing',
  },
  {
    title: 'Plagiarism Detector',
    category: 'Algorithms',
    problem: 'Manual plagiarism detection is inefficient and inaccurate.',
    impact: 'Implemented string matching and hashing for accurate similarity analysis.',
    tech: ['Algorithms', 'String Matching', 'Hashing'],
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Smart Home Security (Face Rec.)',
    category: 'IoT & AI',
    problem: 'Traditional security systems lack intelligent facial recognition.',
    impact: 'Real-time face detection and automated alerts for enhanced security.',
    tech: ['Sensors', 'Face Recognition', 'IoT'],
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
  {
    title: 'Smart Railway Reservation',
    category: 'Software Engineering',
    problem: 'Railway booking systems are complex and hard to manage.',
    impact: 'Developed an object-oriented system for efficient passenger management.',
    tech: ['Object-Oriented Design', 'Databases', 'Workflows'],
    img: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?q=80&w=1000&auto=format&fit=crop',
    link: '#',
  },
];

export const FeaturedProjects: React.FC = () => {
  return (
    <section id="projects" className="py-32 bg-background relative z-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center md:text-left"
        >
          <h2 className="text-6xl md:text-8xl font-black text-primary tracking-tighter">
            ALL PROJECTS
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10 }}
              className="glass-card rounded-3xl overflow-hidden group cursor-none border-white/10 flex flex-col relative"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 filter brightness-75 group-hover:brightness-100"
                />
              </div>
              
              <div className="p-8 relative flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-accent-blue font-bold tracking-widest text-xs uppercase block">
                    {project.category}
                  </span>
                  <a href={project.link} className="p-2 bg-white/5 hover:bg-accent-blue/20 rounded-full transition-colors group/link cursor-none relative z-20">
                    <ExternalLink className="w-4 h-4 text-white/50 group-hover/link:text-accent-blue" />
                  </a>
                </div>
                
                <h3 className="text-3xl font-black text-primary mb-4 group-hover:text-accent-blue transition-colors">
                  {project.title}
                </h3>
                
                <div className="space-y-4 mb-8 flex-1">
                  <div>
                    <span className="text-white/40 text-xs uppercase font-bold tracking-wider">Problem</span>
                    <p className="text-secondary text-sm leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <span className="text-white/40 text-xs uppercase font-bold tracking-wider">Impact</span>
                    <p className="text-primary text-sm font-medium leading-relaxed">{project.impact}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 pt-6 border-t border-white/10 mt-auto">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 bg-white/5 rounded text-xs font-semibold text-white/60">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
