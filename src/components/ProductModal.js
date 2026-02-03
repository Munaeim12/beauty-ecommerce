import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Star, ShoppingBag, Heart, Truck, Shield, 
  RefreshCw, Package, Clock, CheckCircle, Tag, 
  TrendingUp, Users, Award
} from 'lucide-react';

const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!product) return null;

  const features = [
    { icon: <Truck size={20} />, title: 'Free Shipping', desc: 'On orders over $50', color: '#FF6B8B' },
    { icon: <Shield size={20} />, title: '1 Year Warranty', desc: 'Quality guaranteed', color: '#9D4EDD' },
    { icon: <RefreshCw size={20} />, title: 'Easy Returns', desc: '30-day policy', color: '#4ECDC4' },
    { icon: <Package size={20} />, title: 'In Stock', desc: 'Ready to ship', color: '#FFD166' },
    { icon: <Clock size={20} />, title: 'Fast Delivery', desc: '2-3 business days', color: '#4361EE' },
    { icon: <Award size={20} />, title: 'Premium Quality', desc: 'Certified products', color: '#FF6B8B' },
  ];

  const handleAddToCart = () => {
    onAddToCart(product);
    onClose();
  };

  const handleBuyNow = () => {
    handleAddToCart();
    alert('Redirecting to checkout...');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose}>
              <X size={20} />
            </button>
            
            <div className="modal-body">
              {/* Product Images */}
              <div className="modal-image-section">
                <div className="main-image-container">
                  <div className="main-image">
                    <motion.img
                      src={product.image}
                      alt={product.title}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  {product.discount > 0 && (
                    <div className="discount-badge">
                      <Tag size={16} />
                      <span>{product.discount}% OFF</span>
                    </div>
                  )}
                  {product.featured && (
                    <div className="featured-badge">
                      <TrendingUp size={16} />
                      <span>Featured</span>
                    </div>
                  )}
                </div>
                
                <div className="image-thumbnails">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="thumbnail">
                      <img src={product.image} alt={`${product.title} ${i}`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Details */}
              <div className="modal-details">
                <div className="product-header">
                  <div className="product-category-badge">
                    {product.category.toUpperCase()}
                  </div>
                  <h2 className="product-modal-title">{product.title}</h2>
                  
                  <div className="rating-stock">
                    <div className="modal-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i}
                            size={20}
                            fill={i < Math.floor(product.rating.rate) ? "currentColor" : "none"}
                            color="#FFD166"
                          />
                        ))}
                      </div>
                      <span className="rating-value">{product.rating.rate}</span>
                      <span className="rating-count">({product.rating.count} reviews)</span>
                    </div>
                    
                    <div className="stock-status">
                      <CheckCircle size={16} color="#10B981" />
                      <span className={product.stock > 20 ? "in-stock" : "low-stock"}>
                        {product.stock > 20 ? 'In Stock' : `Only ${product.stock} left`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Price Section */}
                <div className="price-section">
                  <div className="price-container">
                    <span className="current-price">${product.price.toFixed(2)}</span>
                    {product.discount > 0 && (
                      <>
                        <span className="original-price">${(product.price * (1 + product.discount/100)).toFixed(2)}</span>
                        <span className="discount-amount">Save ${(product.price * product.discount/100).toFixed(2)}</span>
                      </>
                    )}
                  </div>
                  <div className="price-savings">
                    <span className="savings-text">
                      <Users size={16} />
                      {Math.floor(product.rating.count / 10)}+ people bought this
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="description-section">
                  <h3 className="section-title">Description</h3>
                  <p className="product-description-full">{product.description}</p>
                  
                  <div className="product-highlights">
                    <h4 className="highlight-title">✨ Highlights</h4>
                    <ul className="highlight-list">
                      <li>Premium quality ingredients</li>
                      <li>Dermatologically tested</li>
                      <li>Cruelty-free & vegan friendly</li>
                      <li>Hypoallergenic formula</li>
                    </ul>
                  </div>
                </div>

                {/* Features */}
                <div className="features-section">
                  <h3 className="section-title">Features & Benefits</h3>
                  <div className="features-grid">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        className="feature-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                      >
                        <div 
                          className="feature-icon-container"
                          style={{ background: `${feature.color}15` }}
                        >
                          <div 
                            className="feature-icon"
                            style={{ background: feature.color }}
                          >
                            {feature.icon}
                          </div>
                        </div>
                        <div className="feature-content">
                          <h4 className="feature-title">{feature.title}</h4>
                          <p className="feature-desc">{feature.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="action-section">
                  <div className="quantity-selector">
                    <span className="quantity-label">Quantity:</span>
                    <div className="quantity-controls">
                      <button className="quantity-btn">-</button>
                      <span className="quantity-value">1</span>
                      <button className="quantity-btn">+</button>
                    </div>
                  </div>
                  
                  <div className="action-buttons">
                    <motion.button
                      className="add-to-cart-btn large"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleAddToCart}
                    >
                      <ShoppingBag size={20} />
                      Add to Cart
                    </motion.button>
                    
                    <motion.button
                      className="wishlist-btn large"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Heart size={20} />
                      Add to Wishlist
                    </motion.button>
                  </div>
                  
                  <motion.button
                    className="buy-now-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleBuyNow}
                  >
                    Buy Now • ${product.price.toFixed(2)}
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductModal;