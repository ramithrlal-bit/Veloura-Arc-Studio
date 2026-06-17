import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ScrollTypography from '../components/ScrollTypography';
import InterstitialMedia from '../components/InterstitialMedia';
import About from '../components/About';
import Showroom from '../components/Showroom';
import FeaturedProjects from '../components/FeaturedProjects';
import Testimonials from '../components/Testimonials';
import ClosingCTA from '../components/ClosingCTA';
import Footer from '../components/Footer';
import CookieBanner from '../components/CookieBanner';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const Home = () => {
  useScrollReveal();

  return (
    <motion.div 
      className="app-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <Header />
      <main>
        <Hero />
        <About />
        <ScrollTypography text="MODERN MINIMALISM MEETS TIMELESS ELEGANCE." />
        <InterstitialMedia 
          imageSrc="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
        />
        <Showroom />
        <FeaturedProjects />
        <InterstitialMedia 
          isDual={true}
          imageSrc="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
          imageSrc2="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
        />
        <Testimonials />
        <ClosingCTA />
      </main>
      <Footer />
      <CookieBanner />
    </motion.div>
  );
};

export default Home;
