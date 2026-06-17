import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from './MagneticButton';
import './Intro.css';

const Intro = () => {
  const text = "We bring architecture to life through craft and innovation. Trusted by architects who demand precision, beauty, and care.";
  
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 40,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 100,
      },
    },
  };

  return (
    <section className="intro-section" id="about">
      <div className="container flex-center flex-col">
        <div className="intro-header">
          <span>♦ ABOUT VELOURA ARC STUDIO</span>
        </div>
        
        <div className="intro-content text-center">
          <motion.h2 
            className="intro-display"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            {words.map((word, index) => (
              <motion.span variants={child} key={index} className="word">
                {word}
              </motion.span>
            ))}
          </motion.h2>

          <div className="intro-actions mt-40">
            <MagneticButton>
              <button className="intro-btn">
                <span className="arrow">↳</span> WHO WE ARE
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
      
      <div className="intro-footer container">
        <div className="intro-divider" />
        <div className="intro-next-section">
          <span>♦ PRODUCT COLLECTION</span>
        </div>
      </div>
    </section>
  );
};

export default Intro;
