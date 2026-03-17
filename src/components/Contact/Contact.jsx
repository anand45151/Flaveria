import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className="contact-page">
      <div className="section-padding">
        <h2 className="section-title contact-heading">Contact Us</h2>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info">
            <h3>Get In Touch</h3>
            <div className="info-items">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Surat, Gujarat</strong>
                  <p>Shop No. 12, Premium Food Street</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>+91 98765 43210</div>
              </div>
              <div className="info-item">
                <span className="info-icon">✉️</span>
                <div>hello@flavourhub.com</div>
              </div>
              <div className="info-item">
                <span className="info-icon">🕒</span>
                <div>Open 11AM – 11PM Daily</div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted && (
              <div className="contact-success">
                ✅ Message sent! We'll get back to you within 24 hours.
              </div>
            )}
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send Message</h3>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help?"
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  required
                  placeholder="Your message..."
                />
              </div>
              <button type="submit" className="btn btn-primary contact-btn">
                Send Message ✉️
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3670.396!2d72.5714!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8499f5b6c5d9%3A0x6c0b9f2e7e9e4f4e!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1634567890123"
            title="FlavourHub Location"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;