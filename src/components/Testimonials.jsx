import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import MagneticButton from './MagneticButton';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    quote: "VELOURA ARC STUDIO provided an unparalleled level of service. Their attention to detail on the bespoke glazing for our heritage project was extraordinary.",
    author: "Vaidas Vileikis",
    title: "Founder, Name Architects",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    quote: "The seamless integration of the sliding doors transformed the entire living space. A truly exceptional product from a dedicated team.",
    author: "Owen Davies-Small",
    title: "Founder, Davies-Small Architects",
    image: "https://randomuser.me/api/portraits/men/44.jpg"
  },
  {
    id: 3,
    quote: "Precision and beauty are rarely found in equal measure, but VELOURA ARC STUDIO delivers both effortlessly. A vital partner for our studio.",
    author: "Andreja Beric",
    title: "Founder, Twist In Architecture",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    id: 4,
    quote: "We couldn't be happier with the structural glass roof. It brings so much natural light into our home while maintaining incredible thermal efficiency.",
    author: "Devon Mothersille",
    title: "Homeowner",
    image: "https://randomuser.me/api/portraits/women/45.jpg"
  },
  {
    id: 5,
    quote: "From initial consultation to final installation, the process was flawless. The craftsmanship speaks for itself.",
    author: "Steven Goode",
    title: "Homeowner",
    image: "https://randomuser.me/api/portraits/men/22.jpg"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const handleNext = () => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 2) % testimonials.length);
      setIsFading(false);
    }, 400);
  };

  const handlePrev = () => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 2 + testimonials.length) % testimonials.length);
      setIsFading(false);
    }, 400);
  };

  return (
    <section className="testimonials" style={{ paddingTop: '0', paddingBottom: '48px' }}>
      <div className="container testimonials-container">
        <h2 className="text-display mb-64 reveal" style={{ textTransform: 'uppercase', marginTop: '20px' }}>Client stories</h2>
        
        <div className="carousel-wrapper reveal delay-100">
          <div className="carousel-header">
            <span className="text-body-sm text-secondary">
              {String(currentIndex + 1).padStart(2, '0')}-{String(((currentIndex + 1) % testimonials.length) + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>
            <div className="carousel-controls">
              <MagneticButton>
                <button className="control-btn" onClick={handlePrev} aria-label="Previous testimonials">
                  <ArrowLeft size={20} />
                </button>
              </MagneticButton>
              <MagneticButton>
                <button className="control-btn" onClick={handleNext} aria-label="Next testimonials">
                  <ArrowRight size={20} />
                </button>
              </MagneticButton>
            </div>
          </div>
          
          <div className={`testimonials-grid ${isFading ? 'fade-out' : 'fade-in'}`}>
            {[0, 1].map((offset) => {
              const itemIndex = (currentIndex + offset) % testimonials.length;
              const testimonial = testimonials[itemIndex];
              return (
                <div key={testimonial.id} className="testimonial-card glass-panel">
                  <blockquote className="testimonial-quote text-heading-md">
                    "{testimonial.quote}"
                  </blockquote>
                  
                  <div className="testimonial-author-block mt-32">
                    <img src={testimonial.image} alt={testimonial.author} className="author-img" />
                    <div className="author-info">
                      <span className="author-name text-body-sm" style={{ fontWeight: 500 }}>{testimonial.author}</span>
                      <span className="author-title text-caption text-secondary">{testimonial.title}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="google-rating reveal delay-200 mt-64">
          <div className="stars">
            {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
          </div>
          <a href="#" className="rating-text">
            <span className="text-body-sm" style={{ fontWeight: 500 }}>5.0 of 5</span>
            <span className="text-caption text-secondary" style={{ marginLeft: '8px' }}>Google review score</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
