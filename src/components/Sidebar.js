import React from 'react';
import { motion } from 'framer-motion';
import { X, Home, Package, Users, BarChart, Settings, Tag, Award, Shield, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isOpen, onClose, categories, activeCategory, setActiveCategory, user }) => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: <Home size={20} />, label: 'Dashboard', path: '/' },
    { icon: <Package size={20} />, label: 'Products', path: '/products' },
    { icon: <Users size={20} />, label: 'Customers', path: '/customers' },
    { icon: <BarChart size={20} />, label: 'Analytics', path: '/analytics' },
    { icon: <Tag size={20} />, label: 'Discounts', path: '/discounts' },
  ];

  const adminItems = user?.role === 'admin' ? [
    { icon: <Lock size={20} />, label: 'Admin Dashboard', path: '/admin' },
    { icon: <Award size={20} />, label: 'Brands', path: '/brands' },
    { icon: <Shield size={20} />, label: 'Security', path: '/security' },
    { icon: <Settings size={20} />, label: 'Settings', path: '/settings' },
  ] : [];

  const handleItemClick = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div 
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}
      
      <motion.aside 
        className={`sidebar ${isOpen ? 'open' : ''}`}
        initial={{ x: -280 }}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="sidebar-header">
          <div className="sidebar-title">
            <div className="logo-icon" style={{ background: 'linear-gradient(45deg, var(--primary-teal), var(--primary-purple))' }}>
              <Package size={24} />
            </div>
            <span>Beauty Manager</span>
          </div>
          <button className="icon-button mobile-only" onClick={onClose} style={{ position: 'absolute', right: 20, top: 30 }}>
            <X size={20} />
          </button>
        </div>
        
        <div className="nav-section">
          <h3 className="nav-title">Navigation</h3>
          {menuItems.map((item, index) => (
            <motion.a
              key={item.label}
              onClick={() => handleItemClick(item.path)}
              className="nav-item"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
            >
              {item.icon}
              <span>{item.label}</span>
            </motion.a>
          ))}
          
          {adminItems.map((item, index) => (
            <motion.a
              key={item.label}
              onClick={() => handleItemClick(item.path)}
              className="nav-item"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: (index + menuItems.length) * 0.05 }}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              style={{ background: 'linear-gradient(90deg, rgba(157, 78, 221, 0.05), rgba(255, 107, 139, 0.05))' }}
            >
              {item.icon}
              <span>{item.label}</span>
            </motion.a>
          ))}
        </div>
        
        <div className="nav-section">
          <h3 className="nav-title">Categories</h3>
          {categories.map((category) => (
            <motion.div
              key={category.id}
              className={`category-item ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => {
                setActiveCategory(category.id);
                onClose();
              }}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <span>{category.name}</span>
              <span className="category-count">{category.count}</span>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="promo-card"
          style={{
            margin: 20,
            padding: 20,
            background: 'linear-gradient(135deg, rgba(255,107,139,0.1), rgba(157,78,221,0.1))',
            borderRadius: 'var(--radius)',
            border: '1px solid rgba(157,78,221,0.2)',
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h4 style={{ fontWeight: 700, marginBottom: 8, color: 'var(--dark-gray)' }}>
            {user ? `Welcome, ${user.name}!` : 'Welcome!'}
          </h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--medium-gray)', marginBottom: 16 }}>
            {user?.role === 'admin' 
              ? 'You have admin access to all features.' 
              : 'Browse our beauty collection.'}
          </p>
          {user?.role === 'admin' && (
            <motion.button
              style={{
                width: '100%',
                padding: '12px',
                background: 'linear-gradient(45deg, var(--primary-pink), var(--primary-purple))',
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.9rem',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/admin')}
            >
              Go to Admin Dashboard
            </motion.button>
          )}
        </motion.div>
      </motion.aside>
    </>
  );
};

export default Sidebar;