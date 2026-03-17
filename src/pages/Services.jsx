import React from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import ServicesPreview from '../components/ServicesPreview';
import { CheckCircle } from 'lucide-react';

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      <Helmet>
        <title>Services | CodeRise</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 text-balance">
          <h1 className="text-5xl md:text-7xl font-bold font-outfit mb-6">
            Architectural <span className="gradient-text">Solutions</span>
          </h1>
          <p className="max-w-3xl mx-auto text-xl italic" style={{ color: 'var(--text-alt)' }}>
            We engineer a comprehensive suite of digital solutions designed for 
            mission-critical scalability and global market dominance.
          </p>
        </div>

        <ServicesPreview />

        {/* Workflow Section */}
        <div className="mt-32">
          <h2 className="text-4xl font-bold font-outfit text-center mb-16">The Lifecycle of <span className="gradient-text">Excellence</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {['Architectural Discovery', 'Visual Engineering', 'Robust Development', 'Global Deployment'].map((step, index) => (
              <div key={index} className="relative p-8 glass rounded-3xl border-[var(--surface-border)] hover:border-primary-blue/30 transition-colors">
                <div className="text-6xl font-bold absolute top-4 right-4 opacity-10" style={{ color: 'var(--text-main)' }}>{index + 1}</div>
                <h3 className="text-xl font-bold mb-4 text-primary-purple tracking-tight uppercase text-[12px]">{step}</h3>
                <p className="text-sm italic" style={{ color: 'var(--text-alt)' }}>A meticulously refined engineering cycle that transforms visionary ideas into industry-leading digital assets.</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Services;
