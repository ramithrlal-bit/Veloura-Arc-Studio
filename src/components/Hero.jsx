import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <img src="/veloura_office_bg.png" alt="Office Space with Veloura Logo" className="hero-img" />
        <div className="hero-overlay" style={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}></div>
      </div>
      
      <div className="hero-content container">
        
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
        >
          <MagneticButton>
            <a href="#projects" className="pill-btn pill-btn-primary">
              Explore Selected Works
              <ArrowRight size={16} />
            </a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
