import React from 'react';
import TiltCard from './TiltCard';
import './FeaturedProjects.css';

const projects = [
  { id: 1, name: 'Ashmead Barn', tags: 'Sliding Door', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' },
  { id: 2, name: 'Keepers Cottage', tags: 'Pivot Door', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 3, name: 'Sea Breeze', tags: 'Structural Glazing', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 4, name: 'Rusty House', tags: 'Window System', image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' },
];

const FeaturedProjects = () => {
  return (
    <section className="projects section-gap" id="projects">
      <div className="container" style={{ paddingBottom: '64px' }}>
        <h2 className="text-display reveal" style={{ textTransform: 'uppercase', textAlign: 'center' }}>Featured Works</h2>
      </div>
      <div className="container projects-grid">
        {projects.map((project, index) => (
          <TiltCard className={`project-card glass-panel reveal delay-${(index % 2 + 1) * 100}`} key={project.id} style={{ padding: '16px', transformStyle: 'preserve-3d' }}>
            <div className="project-img-container" style={{ borderRadius: 'var(--radius-md)' }}>
              <img src={project.image} alt={project.name} className="project-img" />
              <div className="project-badge-wrapper">
                <span className="pill-badge">{project.tags}</span>
              </div>
              <div className="project-info">
                <h3 className="project-name text-heading-md" style={{ textTransform: 'uppercase' }}>{project.name}</h3>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
