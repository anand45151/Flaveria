import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './CustomizeFood.css';
import { useCart } from '../../context/CartContext';

const CustomizeFood = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const item = location.state?.item;
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState('regular');
  const [pageVisible, setPageVisible] = useState(false);

  // If no item was passed, redirect back to all-food to prevent crash
  useEffect(() => {
    if (!item) {
      navigate('/all-food', { replace: true });
    }
    const t = setTimeout(() => setPageVisible(true), 30);
    return () => clearTimeout(t);
  }, [item, navigate]);

  if (!item) return null;

  const variants = [
    { id: 'regular', name: 'Regular', price: item.price },
    { id: 'large', name: 'Large (Serves 2)', price: Math.floor(item.price * 1.5) },
  ];

  const currentPrice = variants.find(v => v.id === selectedVariant)?.price || item.price;
  const totalPrice = currentPrice * quantity;

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(q => q - 1);
  };

  const handleIncrease = () => {
    if (quantity < 10) setQuantity(q => q + 1);
  };

  const handleAddToCart = () => {
    addToCart({ ...item, price: currentPrice }, quantity, selectedVariant);
    navigate('/all-food');
  };

  return (
    <div className={`customize-page ${pageVisible ? 'page-enter' : ''}`}>
      
      {/* ── Top Bar ── */}
      <div className="cf-topbar">
        <button className="cf-back" onClick={() => navigate(-1)} aria-label="Go back">
          ✕
        </button>
        <h1 className="cf-title">Customize Item</h1>
        <div style={{ width: '24px' }}></div> {/* Empty spacer for flex alignment */}
      </div>

      <div className="cf-content-wrapper">
        {/* ── Item Header ── */}
        <div className="cf-item-header">
          <div className="cf-item-image-wrap">
            <img src={item.image} alt={item.name} className="cf-item-image" />
            {item.tag && (
               <span className="cf-item-tag">{item.tag}</span>
            )}
          </div>
          <div className="cf-item-info">
            <h2 className="cf-name">{item.name}</h2>
            <div className="cf-meta">
              <span className="cf-rating">⭐ {item.rating}</span>
              <span className="cf-dot">·</span>
              <span className="cf-time">🕐 {item.time}</span>
            </div>
            <p className="cf-base-price">Base Price: ₹{item.price}</p>
          </div>
        </div>

        <div className="cf-divider"></div>

        {/* ── Variants Section ── */}
        <div className="cf-section">
          <div className="cf-section-header">
            <h3>Portion Size</h3>
            <span className="cf-required-tag">Required</span>
          </div>
          
          <div className="cf-variants-list">
            {variants.map(variant => (
              <label 
                key={variant.id} 
                className={`cf-variant-option ${selectedVariant === variant.id ? 'active' : ''}`}
              >
                <div className="cf-variant-left">
                  <div className="cf-radio">
                    <div className="cf-radio-inner"></div>
                  </div>
                  <span className="cf-variant-name">{variant.name}</span>
                </div>
                <span className="cf-variant-price">₹{variant.price}</span>
                <input 
                  type="radio" 
                  name="portion" 
                  value={variant.id}
                  checked={selectedVariant === variant.id}
                  onChange={() => setSelectedVariant(variant.id)}
                  className="cf-hidden-input"
                />
              </label>
            ))}
          </div>
        </div>

      </div>

      {/* ── Sticky Bottom Cart Bar ── */}
      <div className="cf-bottom-bar">
        <div className="cf-qty-controls">
          <button className="cf-qty-btn minus" onClick={handleDecrease}>−</button>
          <span className="cf-qty-count">{quantity}</span>
          <button className="cf-qty-btn plus" onClick={handleIncrease}>+</button>
        </div>
        
        <button className="cf-add-btn" onClick={handleAddToCart}>
          <span className="cf-add-text">Add item to cart</span>
          <span className="cf-add-price">₹{totalPrice}</span>
        </button>
      </div>

    </div>
  );
};

export default CustomizeFood;
