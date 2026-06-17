import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer reveal" id="contact">
      <div className="footer-bg">
        <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" alt="Footer background" className="footer-img" />
        <div className="footer-overlay"></div>
      </div>
      
      <div className="container footer-content">
        <div className="footer-top" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <img src="/veloura_logo.png" alt="Veloura Arc Studio Logo" style={{ height: '48px', width: 'auto', filter: 'invert(1)' }} />
          <a href="#" className="logo text-heading">VELOURA ARC STUDIO</a>
        </div>
        
        <div className="footer-bottom text-caption">
          <div className="footer-col copyright">
            &copy; 2026, VELOURA ARC STUDIO
          </div>
          
          <div className="footer-col social-links">
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="YouTube">YouTube</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="#" aria-label="X (Twitter)">X</a>
          </div>
          
          <div className="footer-col legal-links">
            <a href="#">Privacy policy</a>
            <span className="divider">|</span>
            <a href="#">Terms & conditions</a>
          </div>
          
          <div className="footer-col credit">
            <a href="https://exoape.com" target="_blank" rel="noopener noreferrer">Crafted by Exo Ape</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
