import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import './AboutPage.css';

const AboutPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll Lock
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <motion.div 
      className="about-page-container"
      layoutId="about-container"
      initial={{ borderRadius: '20px' }}
      animate={{ borderRadius: '0px' }}
      exit={{ borderRadius: '20px' }}
    >
      <div className="about-page-content">
        <MagneticButton style={{ marginBottom: '64px' }}>
          <button className="back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={24} /> Back
          </button>
        </MagneticButton>
        
        <motion.div className="about-page-header" layoutId="about-text-container">
          <motion.h1 className="text-display" layoutId="about-title" style={{ margin: 0, textTransform: 'uppercase' }}>
            About Veloura
          </motion.h1>
          <motion.p className="text-body-lg text-carbon mt-32" layoutId="about-desc" style={{ margin: '32px 0 0 0', maxWidth: '800px' }}>
            We bring architecture to life through craft and innovation. Trusted by architects who demand precision, beauty, and care.
          </motion.p>
        </motion.div>

        <motion.div 
          className="about-page-details mt-64"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-grid">
            <div className="about-col">
              <h3 className="text-heading-md">Our Philosophy</h3>
              <p className="text-body text-secondary mt-16" style={{ maxWidth: '480px' }}>
                For over a decade, we have been pushing the boundaries of what is possible with architectural glazing. We believe that glass is not just a building material—it is a medium for light, space, and connection.
              </p>
            </div>
            <div className="about-col">
              <h3 className="text-heading-md">Craftsmanship</h3>
              <p className="text-body text-secondary mt-16" style={{ maxWidth: '480px' }}>
                Every project we undertake is a testament to meticulous engineering and uncompromising quality. We partner with the world's leading architects to turn visionary concepts into breathtaking realities.
              </p>
            </div>
          </div>
          
          <div className="about-image-full mt-64">
            <img src="https://images.unsplash.com/photo-1600607687931-cebffa02c815?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Veloura Arc Studio Craftsmanship" />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AboutPage;
