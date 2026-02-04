import React, { useState, useEffect } from 'react';
import './styles/App.css';
import { motion, AnimatePresence } from 'framer-motion';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import StatsDashboard from './components/StatsDashboard';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard';
/* eslint-disable */

// Mock user data
const mockUsers = [
  { email: 'admin@beautyglow.com', password: 'admin123', name: 'Alexandra Chen', role: 'admin', avatarColor: '#FF6B8B' },
  { email: 'user@example.com', password: 'user123', name: 'Sophia Williams', role: 'user', avatarColor: '#9D4EDD' },
];

// Modern Beauty Products Data
const beautyProductsData = [
  {
    id: 1,
    title: "Glow Serum Vitamin C",
    price: 45.99,
    description: "Anti-aging serum with 20% Vitamin C for radiant, youthful skin. Reduces fine lines and dark spots.",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1556228578-9c360e0b8f3c?w=400&h=400&fit=crop",
    rating: { rate: 4.8, count: 342 },
    featured: true,
    stock: 45,
    tags: ["Bestseller", "New"],
    discount: 15,
  },
  {
    id: 2,
    title: "Hydra Matte Lipstick",
    price: 24.99,
    description: "Long-lasting matte lipstick with hydrating formula. 12-hour wear without drying.",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
    rating: { rate: 4.5, count: 189 },
    featured: false,
    stock: 120,
    tags: ["Trending"],
    discount: 0,
  },
  {
    id: 3,
    title: "Luxe Perfume Eau de Parfum",
    price: 89.99,
    description: "Signature fragrance with notes of jasmine, sandalwood, and bergamot. Lasts 24 hours.",
    category: "fragrance",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    rating: { rate: 4.9, count: 421 },
    featured: true,
    stock: 28,
    tags: ["Luxury", "Limited"],
    discount: 20,
  },
  {
    id: 4,
    title: "Repair Hair Mask",
    price: 32.50,
    description: "Deep conditioning treatment for damaged hair. Restores shine and strength.",
    category: "haircare",
    image: "https://images.unsplash.com/photo-1522338242990-e1b1c9fc6f62?w=400&h=400&fit=crop",
    rating: { rate: 4.6, count: 156 },
    featured: false,
    stock: 65,
    tags: ["Organic"],
    discount: 10,
  },
  {
    id: 5,
    title: "CC Cream SPF 50+",
    price: 38.00,
    description: "Color correcting cream with sun protection. Evens skin tone and reduces redness.",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=400&fit=crop",
    rating: { rate: 4.7, count: 278 },
    featured: true,
    stock: 89,
    tags: ["SPF", "Daily Use"],
    discount: 0,
  },
  {
    id: 6,
    title: "Eyeshadow Palette",
    price: 52.99,
    description: "16-color palette with matte and shimmer finishes. Highly pigmented and blendable.",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=400&h=400&fit=crop",
    rating: { rate: 4.4, count: 193 },
    featured: false,
    stock: 42,
    tags: ["Professional"],
    discount: 25,
  },
  {
    id: 7,
    title: "Aromatherapy Candle",
    price: 28.00,
    description: "Soy wax candle with lavender essential oil. Burns for 60 hours.",
    category: "fragrance",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400&h=400&fit=crop",
    rating: { rate: 4.8, count: 87 },
    featured: false,
    stock: 150,
    tags: ["Relaxation"],
    discount: 0,
  },
  {
    id: 8,
    title: "Volumizing Shampoo",
    price: 22.99,
    description: "Sulfate-free shampoo for volume and shine. Suitable for all hair types.",
    category: "haircare",
    image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=400&fit=crop",
    rating: { rate: 4.3, count: 134 },
    featured: false,
    stock: 76,
    tags: ["Vegan"],
    discount: 5,
  },
  {
    id: 9,
    title: "Night Repair Cream",
    price: 68.00,
    description: "Overnight cream that repairs skin while you sleep. With retinol and hyaluronic acid.",
    category: "skincare",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop",
    rating: { rate: 4.9, count: 256 },
    featured: true,
    stock: 32,
    tags: ["Anti-Aging", "Premium"],
    discount: 0,
  },
  {
    id: 10,
    title: "Liquid Foundation",
    price: 34.99,
    description: "Buildable coverage foundation with natural finish. 24 shades available.",
    category: "makeup",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop",
    rating: { rate: 4.6, count: 178 },
    featured: false,
    stock: 95,
    tags: ["Best Seller"],
    discount: 15,
  },
  {
    id: 11,
    title: "Essential Oil Set",
    price: 42.50,
    description: "Set of 6 essential oils for aromatherapy. Includes lavender, eucalyptus, and tea tree.",
    category: "fragrance",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop",
    rating: { rate: 4.7, count: 92 },
    featured: false,
    stock: 68,
    tags: ["Wellness"],
    discount: 10,
  },
  {
    id: 12,
    title: "Heat Protectant Spray",
    price: 18.99,
    description: "Protects hair from heat damage up to 450°F. Adds shine and reduces frizz.",
    category: "haircare",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=400&fit=crop",
    rating: { rate: 4.5, count: 167 },
    featured: false,
    stock: 120,
    tags: ["Essential"],
    discount: 0,
  },
];

// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const user = JSON.parse(localStorage.getItem('beautyUser'));
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/" />;
  }
  
  return children;
};

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('beautyUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const navigate = useNavigate();

  const categories = [
    { id: 'all', name: 'All Products', icon: '💄', count: beautyProductsData.length },
    { id: 'skincare', name: 'Skincare', icon: '✨', count: beautyProductsData.filter(p => p.category === 'skincare').length },
    { id: 'makeup', name: 'Makeup', icon: '💋', count: beautyProductsData.filter(p => p.category === 'makeup').length },
    { id: 'fragrance', name: 'Fragrance', icon: '🌸', count: beautyProductsData.filter(p => p.category === 'fragrance').length },
    { id: 'haircare', name: 'Haircare', icon: '💇‍♀️', count: beautyProductsData.filter(p => p.category === 'haircare').length },
  ];

  // Simulate API loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(beautyProductsData);
      setFilteredProducts(beautyProductsData);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Filter products
  useEffect(() => {
    let filtered = [...products];

    if (activeCategory !== 'all') {
      filtered = filtered.filter(product => product.category === activeCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      case 'featured':
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      case 'discount':
        filtered.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [activeCategory, searchTerm, products, sortBy]);

  // Auth functions
  const handleLogin = (email, password) => {
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('beautyUser', JSON.stringify(foundUser));
      navigate('/');
      return { success: true, user: foundUser };
    }
    return { success: false, message: 'Invalid email or password' };
  };

  const handleSignup = (name, email, password) => {
    const userExists = mockUsers.find(u => u.email === email);
    if (userExists) {
      return { success: false, message: 'User already exists' };
    }
    
    const avatarColors = ['#FF6B8B', '#9D4EDD', '#4ECDC4', '#FFD166', '#4361EE'];
    const randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];
    
    const newUser = { 
      email, 
      password, 
      name, 
      role: 'user', 
      avatarColor: randomColor 
    };
    setUser(newUser);
    localStorage.setItem('beautyUser', JSON.stringify(newUser));
    navigate('/');
    return { success: true, user: newUser };
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('beautyUser');
    navigate('/login');
  };

  // Cart functions
  const addToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Wishlist functions
  const toggleWishlist = (product) => {
    setWishlistItems(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  // Product functions
  const handleProductClick = (product) => {
    console.log('Product clicked:', product.title);
    setSelectedProduct(product);
  };

  const handleAddProduct = () => {
    if (!user || user.role !== 'admin') {
      alert('Only admins can add products');
      return;
    }
    alert('Add Product form would open here');
  };

  // Main dashboard component
  const Dashboard = () => (
    <div className="app-container">
      <Header
        cartItemCount={cartItemCount}
        wishlistItems={wishlistItems.length}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        user={user}
        onLogout={handleLogout}
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onToggleWishlist={toggleWishlist}
      />
      
      <main className="main-content">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="content-wrapper"
          >
            {/* Hero Section */}
            <div className="hero-section">
              <div className="hero-content">
                <h1 className="hero-title">
                  {user?.role === 'admin' ? 'Welcome Back, Admin!' : 'Discover Beauty Redefined'}
                </h1>
                <p className="hero-subtitle">
                  {user?.role === 'admin' 
                    ? 'Manage your beauty empire with powerful insights' 
                    : 'Premium beauty products curated just for you'}
                </p>
                {user?.role === 'admin' && (
                  <motion.button
                    className="admin-cta-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/admin')}
                  >
                    🚀 View Analytics Dashboard
                  </motion.button>
                )}
              </div>
              <div className="hero-stats">
                <div className="stat-bubble">
                  <span className="stat-number">{products.length}+</span>
                  <span className="stat-label">Premium Products</span>
                </div>
                <div className="stat-bubble">
                  <span className="stat-number">98%</span>
                  <span className="stat-label">Happy Customers</span>
                </div>
                <div className="stat-bubble">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Support</span>
                </div>
              </div>
            </div>

            {/* Stats Dashboard */}
            <StatsDashboard user={user} />

            {/* Category Filter */}
            <div className="category-filter">
              <div className="filter-header">
                <h2 className="section-title">Shop by Category</h2>
                <div className="filter-actions">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="modern-select"
                  >
                    <option value="featured">✨ Featured</option>
                    <option value="rating">⭐ Top Rated</option>
                    <option value="price-low">💰 Price: Low to High</option>
                    <option value="price-high">💎 Price: High to Low</option>
                    <option value="discount">🎯 Best Deals</option>
                  </select>
                  
                  {user?.role === 'admin' && (
                    <motion.button 
                      className="add-product-btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleAddProduct}
                    >
                      <span>+</span> Add New Product
                    </motion.button>
                  )}
                </div>
              </div>
              
              <div className="category-chips">
                {categories.map((category) => (
                  <motion.button
                    key={category.id}
                    className={`category-chip ${activeCategory === category.id ? 'active' : ''}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    <span className="chip-icon">{category.icon}</span>
                    <span className="chip-text">{category.name}</span>
                    <span className="chip-count">{category.count}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="products-section">
              <h2 className="section-title">
                {activeCategory === 'all' ? 'All Products' : 
                 categories.find(c => c.id === activeCategory)?.name + ' Products'}
                <span className="product-count"> ({filteredProducts.length})</span>
              </h2>
              
              <ProductGrid
                products={filteredProducts}
                loading={loading}
                onProductClick={handleProductClick}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
                wishlistItems={wishlistItems}
              />
            </div>
          </motion.div>
        </div>
      </main>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            isOpen={!!selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={addToCart}
            onToggleWishlist={toggleWishlist}
            isInWishlist={wishlistItems.some(item => item.id === selectedProduct.id)}
          />
        )}
      </AnimatePresence>

      {/* Floating Cart Button */}
      {cartItemCount > 0 && (
        <motion.button
          className="floating-cart-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/cart')}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          🛒 {cartItemCount}
        </motion.button>
      )}
    </div>
  );

  return (
    <Routes>
      <Route path="/login" element={
        user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />
      } />
      <Route path="/signup" element={
        user ? <Navigate to="/" /> : <Signup onSignup={handleSignup} />
      } />
      <Route path="/" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      <Route path="/cart" element={
        <ProtectedRoute>
          <Cart 
            cartItems={cartItems}
            onUpdateQuantity={updateQuantity}
            onRemoveItem={removeFromCart}
            getCartTotal={getCartTotal}
            user={user}
          />
        </ProtectedRoute>
      } />
      <Route path="/wishlist" element={
        <ProtectedRoute>
          <div className="cart-container">
            <h1>Wishlist Page</h1>
            {/* You can create a Wishlist component similar to Cart */}
          </div>
        </ProtectedRoute>
      } />
      <Route path="/admin" element={
        <ProtectedRoute requireAdmin>
          <AdminDashboard user={user} products={products} />
        </ProtectedRoute>
      } />
    </Routes>
  );
}

export default App;