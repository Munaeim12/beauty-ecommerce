import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Search, Heart, Bell, User, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = ({ 
  cartItemCount, 
  wishlistItems, 
  searchTerm, 
  setSearchTerm, 
  user, 
  onLogout,
  categories,
  activeCategory,
  setActiveCategory
}) => {
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: '🏠' },
    { label: 'Products', path: '/products', icon: '💄' },
    { label: 'Categories', path: '/categories', icon: '🏷️' },
    { label: 'Orders', path: '/orders', icon: '📦' },
    { label: 'Customers', path: '/customers', icon: '👥' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ label: 'Analytics', path: '/admin', icon: '📊' });
  }

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <motion.div 
            className="logo-container"
            onClick={handleLogoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ cursor: 'pointer' }}
          >
            <div className="logo-icon">B</div>
            <span className="logo-text">BeautyGlow</span>
          </motion.div>

          {/* Navigation Menu */}
          <nav className="nav-menu">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.path}
                className="nav-item"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.path);
                }}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </motion.a>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Header Actions */}
          <div className="header-actions">
            <motion.button 
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/notifications')}
            >
              <Bell size={20} />
            </motion.button>

            <motion.button 
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/wishlist')}
            >
              <Heart size={20} />
              {wishlistItems > 0 && <span className="badge">{wishlistItems}</span>}
            </motion.button>

            <motion.button 
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/cart')}
            >
              <ShoppingBag size={20} />
              {cartItemCount > 0 && <span className="badge">{cartItemCount}</span>}
            </motion.button>

            {/* User Profile */}
            {user ? (
              <motion.div 
                className="user-profile"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/profile')}
              >
                <div 
                  className="user-avatar"
                  style={{ background: user.avatarColor || '#9D4EDD' }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                  <span className="user-name">{user.name.split(' ')[0]}</span>
                  <span className="user-role">{user.role}</span>
                </div>
              </motion.div>
            ) : (
              <motion.button 
                className="action-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate('/login')}
              >
                <User size={20} />
              </motion.button>
            )}

            {/* Logout Button */}
            {user && (
              <motion.button 
                className="action-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut size={20} />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;