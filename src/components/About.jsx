import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MagneticButton from './MagneticButton';
import './About.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.16, 1, 0.3, 1]
    }
  }
};

const About = () => {
  const navigate = useNavigate();

  return (
    <section className="about-section" id="about">
      <div className="container about-container">
        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 className="about-title" variants={itemVariants}>
            Redefining <br/> Interior <br/> Spaces.
          </motion.h2>
          <motion.p className="about-desc" variants={itemVariants}>
            We are Veloura Arc Studio crafting environments that elevate the human experience. Where modern minimalism meets timeless elegance, we transform visions into tactile reality.
          </motion.p>
          <motion.div className="about-actions mt-32" variants={itemVariants}>
            <MagneticButton>
              <button 
                className="pill-btn about-btn"
                onClick={() => navigate('/about')}
              >
                Discover our studio
                <ArrowRight size={16} />
              </button>
            </MagneticButton>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
            alt="Modern Interior Design" 
            className="about-image"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
