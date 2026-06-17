import React from 'react';
import './InterstitialMedia.css';

const InterstitialMedia = ({ imageSrc, isDual = false, imageSrc2 = null }) => {
  return (
    <section className={`interstitial ${isDual ? 'dual' : 'single'}`}>
      <div className="interstitial-media">
        <img src={imageSrc} alt="Architectural space" className="parallax-img" />
      </div>
      {isDual && imageSrc2 && (
        <div className="interstitial-media">
          <img src={imageSrc2} alt="Architectural space interior" className="parallax-img" />
        </div>
      )}
    </section>
  );
};

export default InterstitialMedia;
