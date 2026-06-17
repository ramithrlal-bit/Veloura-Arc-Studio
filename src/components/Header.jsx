import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Hexagon } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <>
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            {/* Empty for balance */}
          </div>
          <div className="header-center" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a href="#" className="logo">Veloura Arc Studio</a>
          </div>
          <div className="header-right">
            <a href="#quote" className="get-quote text-caption">
              <ArrowUpRight size={14} /> GET A QUOTE
            </a>
          </div>
        </div>
      </header>

      <div className="floating-nav-container">
        <div className="floating-nav">
          <div className="floating-nav-left">
            <Hexagon size={18} color="#ffffff" />
          </div>
          <div className="floating-nav-center text-caption">
            HOME
          </div>
          <div className="floating-nav-right">
            <button className="menu-btn" onClick={toggleMenu} aria-label="Toggle menu">
              {mobileMenuOpen ? <X size={18} color="#ffffff" /> : <Menu size={18} color="#ffffff" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Overlay */}
      <div className={`mobile-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="menu-panel">
          <div className="menu-header text-caption">MENU</div>
          
          <nav className="mobile-nav">
            <a href="#about" onClick={toggleMenu} className="text-heading">About</a>
            <a href="#collection" onClick={toggleMenu} className="text-heading">Collection</a>
            <a href="#projects" onClick={toggleMenu} className="text-heading">Projects</a>
            <a href="#approach" onClick={toggleMenu} className="text-heading">Approach</a>
            <a href="#contact" onClick={toggleMenu} className="text-heading">Contact</a>
          </nav>
          
          <div className="menu-info text-body-sm text-muted">
            <div className="info-col">
              <a href="#">News</a>
              <a href="#">Showroom</a>
            </div>
            <div className="info-col">
              <a href="tel:02081567290">020 8156 7290</a>
              <a href="mailto:sales@velouraarc.studio">sales@velouraarc.studio</a>
            </div>
          </div>
          
          <button className="menu-quote-btn text-caption">
            <ArrowUpRight size={14} /> GET A QUOTE
          </button>
        </div>
        
        <button className="menu-close-btn" onClick={toggleMenu} aria-label="Close menu">
          <X size={20} color="#ffffff" />
        </button>
      </div>
    </>
  );
};

export default Header;
