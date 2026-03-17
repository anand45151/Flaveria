import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>🍔 FlavourHub</h4>
          <p>
            Premium fast-casual dining offering world-class food with exceptional
            service. Experience the future of dining in 2026.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><Link to="/reserve">Table Reservation</Link></li>
            <li><Link to="/menu">Online Ordering</Link></li>
            <li><span>Catering Services</span></li>
            <li><span>Private Events</span></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="#">📘 Facebook</a></li>
            <li><a href="#">📷 Instagram</a></li>
            <li><a href="#">🐦 Twitter</a></li>
            <li><a href="#">💼 LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 FlavourHub. All rights reserved. | Group 190 | B.Tech IT Project | Made with ❤️ in Surat</p>
      </div>
    </footer>
  );
};

export default Footer;