import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, LogOut, Menu, X, Bell, Settings } from 'lucide-react';

const Header = ({ 
  cartItemCount, 
  wishlistItems, 
  searchTerm, 
  setSearchTerm, 
  user, 
  onLogout,
  categories,
  activeCategory,
  setActiveCategory,
  onToggleWishlist
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    setShowUserMenu(false);
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo-container">
            <div className="logo-icon">
              B
            </div>
            <div className="logo-text">
              BEAUTY<span style={{ color: 'var(--primary-pink)' }}>GLOW</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-menu">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`nav-item ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="search-container">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Header Actions */}
          <div className="header-actions">
            {/* Wishlist Button */}
            <motion.button
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/wishlist')}
            >
              <Heart size={20} />
              {wishlistItems > 0 && (
                <span className="badge">{wishlistItems}</span>
              )}
            </motion.button>

            {/* Cart Button */}
            <motion.button
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/cart')}
            >
              <ShoppingBag size={20} />
              {cartItemCount > 0 && (
                <span className="badge">{cartItemCount}</span>
              )}
            </motion.button>

            {/* Notifications */}
            <motion.button
              className="action-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Bell size={20} />
              <span className="badge">3</span>
            </motion.button>

            {/* User Profile */}
            {user ? (
              <div className="user-profile-container" style={{ position: 'relative' }}>
                <motion.div
                  className="user-profile"
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                >
                  <div 
                    className="user-avatar"
                    style={{ background: user.avatarColor }}
                  >
                    {user.name.charAt(0)}
                  </div>
                  <div className="user-info">
                    <div className="user-name">{user.name.split(' ')[0]}</div>
                    <div className="user-role">{user.role}</div>
                  </div>
                </motion.div>

                {/* User Dropdown Menu */}
                {showUserMenu && (
                  <motion.div
                    className="user-menu"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      position: 'absolute',
                      top: '100%',
                      right: 0,
                      marginTop: '10px',
                      background: 'var(--white)',
                      borderRadius: 'var(--radius-lg)',
                      boxShadow: 'var(--shadow-xl)',
                      minWidth: '200px',
                      zIndex: 1000,
                      overflow: 'hidden'
                    }}
                  >
                    <div style={{ padding: '16px' }}>
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '12px',
                        marginBottom: '16px',
                        paddingBottom: '16px',
                        borderBottom: '1px solid var(--light-gray)'
                      }}>
                        <div 
                          className="user-avatar"
                          style={{ background: user.avatarColor, width: '48px', height: '48px' }}
                        >
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--dark-gray)' }}>
                            {user.name}
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--medium-gray)' }}>
                            {user.email}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <button
                          className="menu-item"
                          onClick={() => {
                            navigate('/profile');
                            setShowUserMenu(false);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius-md)',
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--dark-gray)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            width: '100%',
                            textAlign: 'left'
                          }}
                        >
                          <User size={16} />
                          My Profile
                        </button>

                        <button
                          className="menu-item"
                          onClick={() => {
                            navigate('/wishlist');
                            setShowUserMenu(false);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius-md)',
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--dark-gray)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            width: '100%',
                            textAlign: 'left'
                          }}
                        >
                          <Heart size={16} />
                          My Wishlist
                          {wishlistItems > 0 && (
                            <span style={{
                              marginLeft: 'auto',
                              background: 'var(--primary-pink)',
                              color: 'white',
                              fontSize: '12px',
                              padding: '2px 6px',
                              borderRadius: 'var(--radius-full)',
                              minWidth: '20px',
                              textAlign: 'center'
                            }}>
                              {wishlistItems}
                            </span>
                          )}
                        </button>

                        <button
                          className="menu-item"
                          onClick={() => {
                            navigate('/orders');
                            setShowUserMenu(false);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius-md)',
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--dark-gray)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            width: '100%',
                            textAlign: 'left'
                          }}
                        >
                          <ShoppingBag size={16} />
                          My Orders
                        </button>

                        {user.role === 'admin' && (
                          <button
                            className="menu-item"
                            onClick={() => {
                              navigate('/admin');
                              setShowUserMenu(false);
                            }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '10px 12px',
                              borderRadius: 'var(--radius-md)',
                              background: 'transparent',
                              border: 'none',
                              color: 'var(--dark-gray)',
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                              width: '100%',
                              textAlign: 'left'
                            }}
                          >
                            <Settings size={16} />
                            Admin Panel
                          </button>
                        )}

                        <div style={{ height: '1px', background: 'var(--light-gray)', margin: '8px 0' }}></div>

                        <button
                          className="menu-item"
                          onClick={handleLogout}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            padding: '10px 12px',
                            borderRadius: 'var(--radius-md)',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: 'none',
                            color: '#EF4444',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            width: '100%',
                            textAlign: 'left',
                            fontWeight: 600
                          }}
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : (
              <button
                className="btn-primary"
                onClick={() => navigate('/login')}
                style={{ padding: '10px 20px' }}
              >
                <User size={16} />
                Login
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--dark-gray)',
                padding: '8px'
              }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'var(--white)',
            borderTop: '1px solid var(--light-gray)',
            boxShadow: 'var(--shadow-lg)',
            zIndex: 999
          }}
        >
          <div style={{ padding: '20px' }}>
            <div className="mobile-search" style={{ marginBottom: '20px' }}>
              <div className="search-container">
                <Search className="search-icon" size={20} />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="mobile-categories" style={{ marginBottom: '20px' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--medium-gray)', marginBottom: '12px' }}>
                CATEGORIES
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`category-chip ${activeCategory === category.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setIsMenuOpen(false);
                    }}
                    style={{
                      padding: '8px 16px',
                      border: '2px solid var(--light-gray)',
                      borderRadius: 'var(--radius-full)',
                      background: activeCategory === category.id ? 'var(--primary-gradient)' : 'var(--white)',
                      color: activeCategory === category.id ? 'var(--white)' : 'var(--medium-gray)',
                      fontSize: '14px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <span className="chip-icon">{category.icon}</span>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mobile-actions" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                className="mobile-action"
                onClick={() => {
                  navigate('/wishlist');
                  setIsMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  background: 'var(--light-gray)',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  color: 'var(--dark-gray)',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                <Heart size={18} />
                Wishlist
                {wishlistItems > 0 && (
                  <span style={{
                    marginLeft: 'auto',
                    background: 'var(--primary-pink)',
                    color: 'white',
                    fontSize: '12px',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    minWidth: '20px',
                    textAlign: 'center'
                  }}>
                    {wishlistItems}
                  </span>
                )}
              </button>

              <button
                className="mobile-action"
                onClick={() => {
                  navigate('/cart');
                  setIsMenuOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  background: 'var(--light-gray)',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  color: 'var(--dark-gray)',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                <ShoppingBag size={18} />
                Cart
                {cartItemCount > 0 && (
                  <span style={{
                    marginLeft: 'auto',
                    background: 'var(--primary-pink)',
                    color: 'white',
                    fontSize: '12px',
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    minWidth: '20px',
                    textAlign: 'center'
                  }}>
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;