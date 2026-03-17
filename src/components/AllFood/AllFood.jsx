import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './AllFood.css';

/* ─── Full food catalogue data ─── */
import { fetchFoodItems } from '../../api/api';

const TAG_COLORS = {
  Bestseller: '#e23744', Spicy: '#ff6b35', Veg: '#2e7d32',
  New: '#1565c0', Premium: '#6a1b9a', 'Must Try': '#e65100',
  Quick: '#00695c',
};

import { useCart } from '../../context/CartContext';

/* ── Single food card ── */
const FoodCard = ({ item, idx, navigate }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const { addToCart, updateQuantity, getItemQuantity } = useCart();
  
  const quantity = getItemQuantity(item._id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`food-card ${visible ? 'food-card-visible' : ''}`}
      style={{ animationDelay: `${(idx % 8) * 0.06}s` }}
    >
      <div className="food-img-wrap">
        <img src={item.image} alt={item.name} className="food-img" loading="lazy" />
        {item.tag && (
          <span className="food-tag" style={{ background: TAG_COLORS[item.tag] || '#E23744' }}>
            {item.tag}
          </span>
        )}
      </div>
      <div className="food-info">
        <h3 className="food-name">{item.name}</h3>
        <div className="food-meta">
          <span className="food-rating">⭐ {item.rating}</span>
          <span className="food-dot">·</span>
          <span className="food-time">🕐 {item.time}</span>
        </div>
        <div className="food-footer">
          <span className="food-price">₹{item.price}</span>
          
          <div className="food-add-container">
            {quantity > 0 ? (
              <div className="food-qty-selector">
                <button className="qty-btn" onClick={() => updateQuantity(item._id, quantity - 1)}>−</button>
                <span className="qty-count">{quantity}</span>
                <button className="qty-btn" onClick={() => updateQuantity(item._id, quantity + 1)}>+</button>
              </div>
            ) : (
              <button className="food-add-btn"
                onClick={() => addToCart(item)}
              >
                ADD
              </button>
            )}
            <p className="food-custom-text" onClick={() => navigate('/customize', { state: { item } })}>
              Customizable
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Main Page ── */
const AllFood = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const passedCategory = location.state?.category || 'All';

  const [foodItems, setFoodItems] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [activeFilter, setActiveFilter] = useState(passedCategory);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [pageVisible, setPageVisible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFood = async () => {
      try {
        const data = await fetchFoodItems();
        setFoodItems(data);
        const cats = ['All', ...new Set(data.map(i => i.category))];
        setCategories(cats);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching food:', error);
        setLoading(false);
      }
    };
    loadFood();

    const t = setTimeout(() => setPageVisible(true), 30);
    return () => clearTimeout(t);
  }, []);

  // Filter + sort
  const filtered = foodItems
    .filter(item => activeFilter === 'All' || item.category === activeFilter)
    .filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const handleFilterChange = (cat) => {
    setActiveFilter(cat);
  };

  return (
    <div className={`all-food-page ${pageVisible ? 'page-enter' : ''}`}>

      {/* ── Top Bar ── */}
      <div className="af-topbar">
        <button className="af-back" onClick={() => navigate(-1)} aria-label="Go back">
          ← Back
        </button>
        <div className="af-topbar-center">
          <h1 className="af-title">🍽️ Explore All Food</h1>
          <p className="af-subtitle">{filtered.length} delicious items waiting for you</p>
        </div>
        <div className="af-search-wrap">
          <span className="af-search-icon">🔍</span>
          <input
            className="af-search"
            type="text"
            placeholder="Search food…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ── Filter Chips ── */}
      <div className="af-filters-strip">
        <div className="af-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`af-chip ${activeFilter === cat ? 'af-chip-active' : ''}`}
              onClick={() => handleFilterChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          className="af-sort"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
        >
          <option value="default">Sort: Recommended</option>
          <option value="rating">Sort: Top Rated</option>
          <option value="price-asc">Sort: Price ↑</option>
          <option value="price-desc">Sort: Price ↓</option>
        </select>
      </div>

      {/* ── Grid ── */}
      {loading ? (
        <div className="af-empty"><p>Loading Delicious Menu...</p></div>
      ) : filtered.length > 0 ? (
        <div className="af-grid">
          {filtered.map((item, idx) => (
            <FoodCard key={item._id} item={item} idx={idx} navigate={navigate} />
          ))}

        </div>
      ) : (
        <div className="af-empty">
          <p>😕 No items found. Try a different filter or search term.</p>
        </div>
      )}
    </div>
  );
};

export default AllFood;
