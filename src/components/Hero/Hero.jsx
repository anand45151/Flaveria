import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-tag">🍽️ Table Booking Made Easy</span>
        <h1 className="hero-title">
          Taste the Finest,<br />
          <span className="hero-highlight">Reserve the Best</span>
        </h1>
        <p className="hero-desc">
          FlavourHub brings you an unforgettable dining experience. Select your table,
          pick your time, and let us take care of the rest.
        </p>
        <div className="hero-actions">
          <button className="hero-btn hero-btn-primary" onClick={() => scrollTo('reserve')}>
            🪑 Book a Table
          </button>
          <button className="hero-btn hero-btn-secondary" onClick={() => scrollTo('menu')}>
            📋 Explore Menu
          </button>
        </div>
        <div className="hero-badges">
          <div className="hero-badge">⭐ 5.0 Rating</div>
          <div className="hero-badge">🍕 50+ Dishes</div>
          <div className="hero-badge">🕐 Open 11AM–11PM</div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll" onClick={() => scrollTo('menu')}>
        <span>Scroll Down</span>
        <div className="hero-scroll-arrow">↓</div>
      </div>
    </section>
  );
};

export default Hero;