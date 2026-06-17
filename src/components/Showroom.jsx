import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Showroom.css';

const Showroom = () => {
  return (
    <section className="showroom" id="showroom">
      <div className="showroom-bg">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="showroom-video"
          poster="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
        >
          <source src="https://player.vimeo.com/external/494252666.hd.mp4?s=2f0b4d45d81c3c9c614b138e6fb11794b1509355&profile_id=175" type="video/mp4" />
        </video>
        <div className="showroom-gradient"></div>
      </div>
      
      <div className="container showroom-content">
        <div className="showroom-text-block reveal">
          <h2 className="text-heading-lg">Showroom</h2>
          <p className="text-body text-secondary mt-16">
            A place where precision and creativity connect.
          </p>
          
          <div className="address-block mt-32">
            <span className="text-caption text-secondary text-uppercase" style={{ letterSpacing: '0.1em' }}>Address</span>
            <address className="text-heading mt-8">
              Orbital 25 Business Park, Unit 11<br />
              Watford WD18 9DA, UK
            </address>
          </div>
          
          <div className="mt-40">
            <button className="pill-btn pill-btn-primary">
              Book a visit
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showroom;
