import React from 'react';
import './About.css';

const highlights = [
  { icon: '✅', text: 'Fresh Daily Ingredients' },
  { icon: '✅', text: 'Expert Chefs' },
  { icon: '✅', text: 'Modern Ambiance' },
  { icon: '✅', text: 'Premium Quality' },
];

const stats = [
  { number: '500+', label: 'Happy Customers Daily' },
  { number: '50+', label: 'Menu Items' },
  { number: '5★', label: 'Average Rating' },
  { number: '10+', label: 'Years of Excellence' },
];

const About = () => {
  return (
    <section className="about-page">
      <div className="section-padding">
        <h2 className="section-title">About FlavourHub</h2>

        <div className="about-grid">
          <div className="about-text">
            <h3>Premium Fast-Casual Dining</h3>
            <p>
              FlavourHub brings you the best of fast-casual dining with premium
              ingredients and innovative recipes. Our chefs create culinary
              masterpieces using only the freshest, locally-sourced ingredients.
            </p>
            <p>
              Founded in Surat, Gujarat, we've been serving exceptional food with
              warm hospitality since our very first day. Every dish is crafted with
              passion and plated with pride.
            </p>
            <div className="highlights">
              {highlights.map(({ icon, text }) => (
                <div className="highlight-item" key={text}>
                  <span>{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-image-wrap">
            <div
              className="about-image"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80')",
              }}
            />
            <div className="about-badge">Since 2016</div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row">
          {stats.map(({ number, label }) => (
            <div className="stat-card" key={label}>
              <div className="stat-number">{number}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;