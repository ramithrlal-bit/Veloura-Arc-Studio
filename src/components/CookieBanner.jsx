import React, { useState, useEffect } from 'react';
import './CookieBanner.css';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('fluid_cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('fluid_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDeny = () => {
    localStorage.setItem('fluid_cookie_consent', 'denied');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-banner reveal active">
      <div className="cookie-content">
        <p className="text-body-sm text-muted">
          We use cookies to enhance site navigation, analyze site usage, and assist in our marketing efforts. View our Privacy Policy for more details.
        </p>
        <div className="cookie-actions">
          <button className="pill-btn pill-btn-ghost" onClick={handleDeny}>Deny</button>
          <button className="pill-btn pill-btn-primary" onClick={handleAccept}>Accept</button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
