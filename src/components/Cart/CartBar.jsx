import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartBar.css';

const CartBar = () => {
  const { cartItems, getCartTotal, getCartCount } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) return null;

  return (
    <div className="cart-bar-fixed">
      <div className="cart-bar-content">
        <div className="cart-bar-left">
          <span className="cart-bar-count">{getCartCount()} Items</span>
          <span className="cart-bar-sep">|</span>
          <span className="cart-bar-total">₹{getCartTotal()}</span>
        </div>
        <button className="cart-bar-btn" onClick={() => navigate('/customize', { state: { item: cartItems[0] } })}>
          VIEW CART <span className="cart-bar-icon">🛒</span>
        </button>
      </div>
    </div>
  );
};

export default CartBar;
