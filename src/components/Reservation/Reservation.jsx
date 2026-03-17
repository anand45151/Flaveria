import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Reservation.css';

/* ── Data ── */
const tableConcepts = [
  { id: 1, name: 'Candle Light', emoji: '🕯️', image: 'https://images.unsplash.com/photo-1549488344-c2763ff44a30?auto=format&fit=crop&w=500&q=80', desc: 'Romantic dinner for two' },
  { id: 2, name: 'Family Table', emoji: '👨‍👩‍👧‍👦', image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=500&q=80', desc: 'Spacious & comfortable' },
  { id: 3, name: 'Birthday Party', emoji: '🎉', image: 'https://images.unsplash.com/photo-1530103862676-de8892bf309c?auto=format&fit=crop&w=500&q=80', desc: 'Festive decorations' },
  { id: 4, name: 'Rooftop Lounge', emoji: '🌇', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80', desc: 'Stunning city views' },
  { id: 5, name: 'VIP Private', emoji: '🍾', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=500&q=80', desc: 'Exclusive service' },
  { id: 6, name: 'Corporate', emoji: '🤝', image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=500&q=80', desc: 'Business meetings' },
];

/* ── Reusable Slider ── */
const Slider = ({ items, renderItem, sectionRef }) => {
  const trackRef = useRef(null);
  const [canScrollLeft,  setCanScrollLeft]  = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (el) el.addEventListener('scroll', updateArrows, { passive: true });
    updateArrows();
    return () => el && el.removeEventListener('scroll', updateArrows);
  }, []);

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="res-slider-wrapper" ref={sectionRef}>
      {canScrollLeft && (
        <button className="res-slider-btn res-slider-btn-left" onClick={() => scroll(-1)} aria-label="Scroll left">
          ‹
        </button>
      )}
      <div className="res-slider-track" ref={trackRef}>
        {items.map((item, idx) => (
          <div
            className="res-slider-item bounce-item"
            key={item.id}
            style={{ animationDelay: `${idx * 0.07}s` }}
          >
            {renderItem(item)}
          </div>
        ))}
      </div>
      {canScrollRight && (
        <button className="res-slider-btn res-slider-btn-right" onClick={() => scroll(1)} aria-label="Scroll right">
          ›
        </button>
      )}
    </div>
  );
};

/* ── Reservation Component ── */
const Reservation = () => {
  const navigate = useNavigate();
  const tableRef = useRef(null);

  /* IntersectionObserver — triggers bounce animation on scroll-in */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.bounce-item').forEach((el, idx) => {
              el.style.animationDelay = `${idx * 0.07}s`;
              el.classList.add('bounce-visible');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (tableRef.current) observer.observe(tableRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="reservation-section">
      <div className="reservation-inner">
        <div className="res-heading-row">
          <div>
            <h2>Book Your Experience <span role="img" aria-label="sparkles">✨</span></h2>
            <p className="reservation-sub">Choose a table format for your occasion</p>
          </div>
          <span className="res-see-all" onClick={() => navigate('/all-tables', { state: { category: 'All' } })}>
            See All Tables →
          </span>
        </div>

        <Slider
          sectionRef={tableRef}
          items={tableConcepts}
          renderItem={(item) => (
            <div className="table-card" onClick={() => navigate('/all-tables', { state: { category: item.name } })}>
              <div className="table-img" style={{ backgroundImage: `url(${item.image})` }}>
                <div className="table-overlay">
                  <span className="table-emoji">{item.emoji}</span>
                  <p className="table-name">{item.name}</p>
                </div>
              </div>
              <p className="table-desc">{item.desc}</p>
            </div>
          )}
        />
      </div>
    </section>
  );
};

export default Reservation;