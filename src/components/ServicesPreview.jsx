import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, 
  Briefcase, 
  User, 
  Globe, 
  Rocket, 
  Layout, 
  RefreshCw, 
  Code 
} from 'lucide-react';

const services = [
  {
    title: "Enterprise E-Commerce",
    desc: "High-velocity commerce engines optimized for global scale and frictionless conversion.",
    icon: <ShoppingCart size={40} className="text-primary-blue" />,
  },
  {
    title: "Corporate Identity",
    desc: "Immersive digital presences that command authority and establish institutional trust.",
    icon: <Briefcase size={40} className="text-primary-purple" />,
  },
  {
    title: "Elite Portfolios",
    desc: "Curated personal branding platforms engineered to showcase visionary work.",
    icon: <User size={40} className="text-primary-blue" />,
  },
  {
    title: "SaaS & Web Systems",
    desc: "Mission-critical platforms powered by high-performance, distributed MERN architecture.",
    icon: <Globe size={40} className="text-primary-purple" />,
  },
  {
    title: "Strategic MVP Launch",
    desc: "Accelerated engineering cycles to transform visionary concepts into market-ready products.",
    icon: <Rocket size={40} className="text-primary-blue" />,
  },
  {
    title: "Immersive UI/UX",
    desc: "Cinematic interfaces that harmonize sensory experience with functional precision.",
    icon: <Layout size={40} className="text-primary-purple" />,
  },
  {
    title: "Digital Evolution",
    desc: "Legacy system modernization through cutting-edge technology and aesthetic refinement.",
    icon: <RefreshCw size={40} className="text-primary-blue" />,
  },
  {
    title: "Bespoke Engineering",
    desc: "Tailor-made algorithmic solutions engineered for unprecedented business challenges.",
    icon: <Code size={40} className="text-primary-purple" />,
  },
];

const ServicesPreview = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-black font-outfit mb-6 tracking-tighter"
          >
            Core <span className="gradient-text">Capabilities</span>
          </motion.h2>
          <p className="max-w-2xl mx-auto text-lg font-light leading-relaxed" style={{ color: 'var(--text-alt)' }}>
            We engineer bespoke digital infrastructures designed to scale with your ambition 
            and dominate the digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.05, 
                rotateY: 10,
                rotateX: -10,
                boxShadow: "0px 0px 30px rgba(37,99,235,0.4)"
              }}
              style={{ transformStyle: "preserve-3d" }}
              className="glass p-8 rounded-3xl border border-[var(--surface-border)] hover:border-primary-blue/50 transition-colors group relative overflow-hidden flex flex-col items-center text-center"
              aria-label={`Service: ${service.title}`}
            >
              {/* Animated Icon Container */}
              <motion.div 
                className="mb-6 relative"
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 bg-primary-blue/20 blur-xl rounded-full scale-150 group-hover:bg-primary-blue/40 transition-colors" />
                <div className="relative z-10 p-4 bg-inherit rounded-2xl border border-[var(--surface-border)]">
                  {service.icon}
                </div>
              </motion.div>
              
              <h3 className="text-xl font-bold mb-3 tracking-tight">{service.title}</h3>
              <p className="text-sm leading-relaxed font-light" style={{ color: 'var(--text-alt)' }}>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
