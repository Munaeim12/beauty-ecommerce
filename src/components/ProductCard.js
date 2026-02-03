import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Heart, Zap } from 'lucide-react';

const ProductCard = ({ product, index, onClick, onAddToCart }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleWishlist = (e) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };

  const handleAddToCartClick = (e) => {
    e.stopPropagation();
    onAddToCart(product);
  };

const handleCardClick = (e) => {
  console.log('ProductCard clicked:', product.title);
  
  // Don't trigger if clicking on buttons
  if (e.target.closest('button') || e.target.tagName === 'BUTTON') {
    console.log('Button clicked, ignoring card click');
    return;
  }
  console.log('Calling onClick with product:', product.id, product.title);
  onClick(product);
};

  const getDiscountedPrice = () => {
    if (product.discount) {
      const discountAmount = (product.price * product.discount) / 100;
      return (product.price - discountAmount).toFixed(2);
    }
    return product.price.toFixed(2);
  };

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ 
        y: -8,
        transition: { type: "spring", stiffness: 300, damping: 25 }
      }}
      onClick={handleCardClick}
      style={{ cursor: 'pointer' }}
    >
      {/* Image Container */}
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.title}
          className="product-image"
        />
        
        {/* Badges */}
        <div className="product-badges">
          {product.featured && (
            <span className="product-badge badge-featured">🔥 Featured</span>
          )}
          {product.discount > 0 && (
            <span className="product-badge badge-discount">-{product.discount}% OFF</span>
          )}
          {product.tags?.map(tag => (
            <span key={tag} className="product-badge badge-tag">{tag}</span>
          ))}
        </div>
        
        {/* Wishlist Button */}
        <motion.button 
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleWishlist}
        >
          <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
        </motion.button>
      </div>

      {/* Product Content */}
      <div className="product-content">
        <div className="product-header">
          <div className="product-category">{product.category.toUpperCase()}</div>
          <h3 className="product-title">{product.title}</h3>
        </div>
        
        <p className="product-description">{product.description}</p>
        
        {/* Rating */}
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i}
                className="star"
                size={16}
                fill={i < Math.floor(product.rating.rate) ? "currentColor" : "none"}
              />
            ))}
          </div>
          <span className="rating-text">
            {product.rating.rate} ({product.rating.count})
          </span>
        </div>
        
        {/* Price & Add to Cart */}
        <div className="product-footer">
          <div className="price-container">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="current-price">${getDiscountedPrice()}</span>
              {product.discount > 0 && (
                <>
                  <span className="original-price">${product.price.toFixed(2)}</span>
                  <span className="discount-percent">Save {product.discount}%</span>
                </>
              )}
            </div>
            {product.stock < 30 && product.stock > 0 && (
              <div style={{ 
                fontSize: '12px', 
                color: '#FF6B8B', 
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <Zap size={12} /> Only {product.stock} left!
              </div>
            )}
          </div>
          
          <motion.button
            className="add-to-cart-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCartClick}
          >
            <ShoppingBag size={18} />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;