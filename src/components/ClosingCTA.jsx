import React from 'react';
import './ClosingCTA.css';

const ClosingCTA = () => {
  return (
    <section className="closing-cta section-gap" id="approach">
      <div className="container cta-container reveal text-center">
        <h2 className="text-display cta-heading">Every great build begins with understanding</h2>
        
        <div className="cta-buttons mt-48">
          <button className="pill-btn pill-btn-ghost">Our approach</button>
          <button className="pill-btn pill-btn-primary">Get in touch</button>
        </div>
      </div>
    </section>
  );
};

export default ClosingCTA;
