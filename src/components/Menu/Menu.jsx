import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Menu.css';

/* ── Data ── */
const categories = [
  { id: 1, name: 'Pizza',       emoji: '🍕', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80' },
  { id: 2, name: 'Burger',      emoji: '🍔', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80' },
  { id: 3, name: 'Cake',        emoji: '🎂', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80' },
  { id: 4, name: 'North Indian',emoji: '🍛', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=300&q=80' },
  { id: 5, name: 'Chicken',     emoji: '🍗', image: 'https://images.unsplash.com/photo-1604908176997-431c8f9a5c42?auto=format&fit=crop&w=300&q=80' },
  { id: 6, name: 'Sandwich',    emoji: '🥪', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=300&q=80' },
  { id: 7, name: 'Pasta',       emoji: '🍝', image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=300&q=80' },
  { id: 8, name: 'Sushi',       emoji: '🍱', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=300&q=80' },
  { id: 9, name: 'Desserts',    emoji: '🍨', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=300&q=80' },
  { id:10, name: 'Rolls',       emoji: '🌯', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=300&q=80' },
];

const brands = [
  { id: 1, name: "La Pino'z Pizza",  image: 'https://seeklogo.com/images/L/la-pinoz-pizza-logo-6C6A5C75C4-seeklogo.com.png',   tag: '30 min' },
  { id: 2, name: "McDonald's",       image: 'https://upload.wikimedia.org/wikipedia/commons/4/44/McDonald%27s_logo.svg',          tag: '25 min' },
  { id: 3, name: "Domino's Pizza",   image: 'https://upload.wikimedia.org/wikipedia/commons/7/74/Dominos_pizza_logo.svg',          tag: '35 min' },
  { id: 4, name: 'Radhe Dhokla',    image: 'https://cdn-icons-png.flaticon.com/512/5787/5787016.png',                              tag: '20 min' },
  { id: 5, name: 'Maakhan Bhog',    image: 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png',                              tag: '40 min' },
  { id: 6, name: 'Spice Garden',    image: 'https://cdn-icons-png.flaticon.com/512/2515/2515183.png',                              tag: '30 min' },
  { id: 7, name: 'Burger Hub',      image: 'https://cdn-icons-png.flaticon.com/512/3075/3075785.png',                              tag: '22 min' },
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
    <div className="slider-wrapper" ref={sectionRef}>
      {canScrollLeft && (
        <button className="slider-btn slider-btn-left" onClick={() => scroll(-1)} aria-label="Scroll left">
          ‹
        </button>
      )}
      <div className="slider-track" ref={trackRef}>
        {items.map((item, idx) => (
          <div
            className="slider-item bounce-item"
            key={item.id}
            style={{ animationDelay: `${idx * 0.07}s` }}
          >
            {renderItem(item)}
          </div>
        ))}
      </div>
      {canScrollRight && (
        <button className="slider-btn slider-btn-right" onClick={() => scroll(1)} aria-label="Scroll right">
          ›
        </button>
      )}
    </div>
  );
};

/* ── Main Menu Component ── */
const Menu = () => {
  const navigate = useNavigate();
  const catRef   = useRef(null);
  const brandRef = useRef(null);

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
    if (catRef.current)   observer.observe(catRef.current);
    if (brandRef.current) observer.observe(brandRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="menu-section">

      {/* ── Section 1: Categories ── */}
      <div className="menu-block">
        <div className="menu-heading-row">
          <h2 className="menu-section-title">Inspiration for your first order</h2>
          <span className="menu-see-all" onClick={() => navigate('/all-food', { state: { category: 'All' } })}>See All →</span>
        </div>
        <Slider
          sectionRef={catRef}
          items={categories}
          renderItem={(item) => (
            <div className="cat-card">
              <div
                className="cat-img"
                style={{ backgroundImage: `url(${item.image})` }}
              >
                <div className="cat-emoji">{item.emoji}</div>
              </div>
              <p className="cat-name">{item.name}</p>
            </div>
          )}
        />
      </div>

      {/* Divider */}
      <div className="menu-divider" />

      {/* ── Section 2: Top Brands ── */}
      <div className="menu-block">
        <div className="menu-heading-row">
          <h2 className="menu-section-title">Top brands for you</h2>
          <span className="menu-see-all" onClick={() => navigate('/all-food', { state: { category: 'All' } })}>See All →</span>
        </div>
        <Slider
          sectionRef={brandRef}
          items={brands}
          renderItem={(item) => (
            <div className="brand-card">
              <div className="brand-img-wrap">
                <div
                  className="brand-img"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
              </div>
              <p className="brand-name">{item.name}</p>
              <span className="brand-tag">🕐 {item.tag}</span>
            </div>
          )}
        />
      </div>

    </section>
  );
};

export default Menu;