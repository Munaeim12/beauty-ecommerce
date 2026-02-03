import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Trash2, ChevronLeft, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = ({ cartItems, onUpdateQuantity, onRemoveItem, getCartTotal, user }) => {
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="auth-container" style={{ minHeight: 'calc(100vh - 80px)' }}>
        <motion.div 
          className="auth-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{
              width: '100px',
              height: '100px',
              background: 'linear-gradient(135deg, #fce7f3 0%, #f3e8ff 100%)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 30px'
            }}>
              <ShoppingBag size={40} color="#9d4edd" />
            </div>
            <h2 style={{ fontSize: '2rem', marginBottom: '15px', color: 'var(--dark-gray)' }}>
              Your Cart is Empty
            </h2>
            <p style={{ color: 'var(--medium-gray)', marginBottom: '30px' }}>
              Add some beautiful products to your cart
            </p>
            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              style={{ padding: '15px 40px' }}
            >
              <ChevronLeft size={20} />
              Continue Shopping
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="cart-header">
          <h1 className="page-title">Your Shopping Cart</h1>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/')}
          >
            <ChevronLeft size={20} />
            Continue Shopping
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          <div className="cart-items">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                className="cart-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.title}</h3>
                  <p style={{ color: 'var(--medium-gray)', fontSize: '0.9rem', marginBottom: '10px' }}>
                    {item.description.substring(0, 80)}...
                  </p>
                  <div className="cart-item-price">${item.price}</div>
                </div>
                <div className="quantity-control">
                  <button 
                    className="quantity-btn"
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button 
                    className="quantity-btn"
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary-purple)' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => onRemoveItem(item.id)}
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="cart-summary">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '25px', color: 'var(--dark-gray)' }}>
              Order Summary
            </h2>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>$5.99</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>${(getCartTotal() * 0.08).toFixed(2)}</span>
            </div>
            
            <div className="summary-row" style={{ borderBottom: 'none', marginTop: '20px' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: '600' }}>Total</span>
              <span className="summary-total">
                ${(getCartTotal() + 5.99 + (getCartTotal() * 0.08)).toFixed(2)}
              </span>
            </div>

            <motion.button
              className="btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ width: '100%', marginTop: '30px', padding: '18px' }}
              onClick={() => alert('Checkout functionality would be implemented here')}
            >
              <CreditCard size={20} />
              Proceed to Checkout
            </motion.button>

            {user && (
              <div style={{ marginTop: '20px', textAlign: 'center', color: 'var(--medium-gray)' }}>
                Logged in as: <strong>{user.name}</strong> ({user.role})
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Cart;