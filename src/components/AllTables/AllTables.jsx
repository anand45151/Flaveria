import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './AllTables.css';

import { fetchTables, createReservation } from '../../api/api';

const TAG_COLORS = {
  Romantic: '#e23744', Quiet: '#6a1b9a', Spacious: '#1565c0',
  Popular: '#f57c00', Festive: '#00695c', Premium: '#fbc02d',
  Luxury: '#37474f', Professional: '#455a64'
};

const AllTables = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const passedCategory = location.state?.category || 'All';

  const [tables, setTables] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [activeFilter, setActiveFilter] = useState(passedCategory);
  const [search, setSearch] = useState('');
  const [pageVisible, setPageVisible] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null); // Controls the booking modal
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [form, setForm] = useState({ name: '', phone: '', email: '', date: '', time: '', guests: '', requests: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const loadTables = async () => {
      try {
        const data = await fetchTables();
        setTables(data);
        const cats = ['All', ...new Set(data.map(i => i.category))];
        setCategories(cats);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching tables:', error);
        setLoading(false);
      }
    };
    loadTables();
    
    const t = setTimeout(() => setPageVisible(true), 30);
    return () => clearTimeout(t);
  }, []);

  const filtered = tables
    .filter(item => activeFilter === 'All' || item.category === activeFilter)
    .filter(item => item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase()));

  const handleBookClick = (table) => {
    setSelectedTable(table);
  };

  const closeModal = () => {
    setSelectedTable(null);
    setSubmitted(false);
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      await createReservation({
        table: selectedTable._id,
        guestName: form.name,
        phone: form.phone,
        email: form.email,
        date: form.date,
        time: form.time,
        guests: parseInt(form.guests),
        requests: form.requests
      });
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSelectedTable(null);
        setForm({ name: '', phone: '', email: '', date: '', time: '', guests: '', requests: '' });
      }, 3000);
    } catch (error) {
      alert('Error creating reservation. Please try again.');
    }
  };

  return (
    <div className={`all-tables-page ${pageVisible ? 'page-enter' : ''}`}>
      
      {/* ── Top Bar (Shared Style Concept with AllFood) ── */}
      <div className="at-topbar">
        <button className="at-back" onClick={() => navigate('/')} aria-label="Go home">
          ← Home
        </button>
        <div className="at-topbar-center">
          <h1 className="at-title">🪑 Select Your Table</h1>
          <p className="at-subtitle">{filtered.length} perfect spots available</p>
        </div>
        <div className="at-search-wrap">
          <span className="at-search-icon">🔍</span>
          <input
            className="at-search"
            type="text"
            placeholder="Search tables…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="at-filters-strip">
        <div className="at-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`at-chip ${activeFilter === cat ? 'at-chip-active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat === 'All' ? 'All Table Types' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Grid ── */}
      {loading ? (
        <div className="at-empty"><p>Loading Tables...</p></div>
      ) : filtered.length > 0 ? (
        <div className="at-grid">
          {filtered.map((item, idx) => (
            <div 
              className="at-card bounce-item bounce-visible" 
              key={item._id}
              style={{ animationDelay: `${(idx % 8) * 0.06}s` }}
            >
              <div className="at-img-wrap">
                <img src={item.image} alt={item.name} className="at-img" />
                {item.tag && (
                  <span className="at-tag" style={{ background: TAG_COLORS[item.tag] || '#E23744' }}>
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="at-info">
                <h3 className="at-name">{item.name}</h3>
                <div className="at-meta">
                  <span className="at-rating">⭐ {item.rating}</span>
                  <span className="at-dot">·</span>
                  <span className="at-capacity">👥 {item.capacity}</span>
                </div>
                <div className="at-footer">
                  <span className="at-price">{item.price}</span>
                  <button className="at-book-btn" onClick={() => handleBookClick(item)}>Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="at-empty">
           <p>😕 No tables found for your search.</p>
        </div>
      )}

      {/* ── Booking Modal ── */}
      {selectedTable && (
        <div className="booking-modal-overlay" onClick={closeModal}>
          <div className="booking-modal" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={closeModal} aria-label="Close modal">✕</button>
            <div className="modal-header">
              <h3>Reserve {selectedTable.name}</h3>
              <p>Type: {selectedTable.category} • Capacity: {selectedTable.type}</p>
            </div>
            
            {submitted ? (
              <div className="success-banner modal-success">
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>✅</div>
                <h4>Table Reserved Successfully!</h4>
                <p>We've sent a confirmation to your email. We look forward to hosting you!</p>
                <button className="btn btn-submit" onClick={closeModal} style={{ marginTop: '1.5rem' }}>
                  Back to Tables
                </button>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleFormChange} required placeholder="Your name"/>
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleFormChange} required placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={handleFormChange} placeholder="your@email.com" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Date *</label>
                    <input type="date" name="date" value={form.date} onChange={handleFormChange} required />
                  </div>
                  <div className="form-group">
                    <label>Time *</label>
                    <input type="time" name="time" value={form.time} onChange={handleFormChange} required />
                  </div>
                </div>
                <div className="form-row">
                   <div className="form-group">
                     <label>Number of Guests *</label>
                     <input type="number" name="guests" min="1" max="50" value={form.guests} onChange={handleFormChange} required placeholder="e.g. 2" />
                   </div>
                   <div className="form-group">
                     <label>Booking Amount</label>
                     <input type="text" disabled value={selectedTable.price} className="price-input-disabled" />
                   </div>
                </div>
                <div className="form-group">
                  <label>Special Requests (Optional)</label>
                  <textarea name="requests" rows="2" value={form.requests} onChange={handleFormChange} placeholder="Any decorations, dietary needs?"></textarea>
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn-cancel" onClick={closeModal}>Cancel</button>
                  <button type="submit" className="btn btn-submit">Confirm Reservation</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllTables;
