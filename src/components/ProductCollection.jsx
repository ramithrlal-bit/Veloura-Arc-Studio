import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import TiltCard from './TiltCard';
import MagneticButton from './MagneticButton';
import './ProductCollection.css';

const products = [
  { id: 1, category: 'Doors', name: 'VELOURA Pivot Door', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, category: 'Windows', name: 'VELOURA Casement Window', image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, category: 'Structural', name: 'VELOURA Glass Roof', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, category: 'Accessories', name: 'VELOURA Blind Box', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

const ProductCollection = () => {
  const scrollRef = useRef(null);

  const handleWheel = (e) => {
    if (scrollRef.current && window.innerWidth > 768) {
      e.preventDefault();
      scrollRef.current.scrollBy({
        left: e.deltaY * 2,
        behavior: 'auto'
      });
    }
  };

  return (
    <section className="collection section-gap" id="collection">
      <div className="container collection-header">
        <div className="collection-header-left">
          <h2 className="text-display reveal" style={{ textTransform: 'uppercase' }}>Product collection</h2>
        </div>
        <div className="collection-header-right reveal delay-100">
          <p className="text-body text-secondary" style={{ maxWidth: '480px' }}>
            Our glazing collection is defined by exceptional craftsmanship, refined design, and enduring quality. Made for bold architecture and uncompromising vision.
          </p>
          <div className="mt-32">
            <MagneticButton>
              <button className="pill-btn pill-btn-ghost">
                Product overview
                <ArrowRight size={16} />
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>

      <div 
        className="collection-row reveal delay-200" 
        ref={scrollRef}
        onWheel={handleWheel}
      >
        {products.map((product) => (
          <TiltCard className="product-card glass-panel" key={product.id}>
            <div className="product-img-wrapper" style={{ borderRadius: 'var(--radius-md)' }}>
              <img src={product.image} alt={product.name} className="product-img" />
              <div className="product-badge-wrapper">
                <span className="pill-badge">{product.category}</span>
              </div>
            </div>
            <div className="product-info mt-24">
              <h3 className="product-name text-heading-sm" style={{ textTransform: 'uppercase' }}>{product.name}</h3>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};

export default ProductCollection;
