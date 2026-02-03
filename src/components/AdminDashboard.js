import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, DollarSign, Users, Package, 
  BarChart, PieChart, ShoppingBag, AlertCircle,
  Eye, Clock, CheckCircle, XCircle, Activity,
  ArrowUpRight, ArrowDownRight, Filter, Download,
  Calendar, ChevronRight, Star, Crown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = ({ user, products = [] }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('monthly');
  const [loading, setLoading] = useState(false);

  // Mock analytics data
  const analyticsData = {
    revenue: {
      monthly: [6500, 7200, 8200, 8900, 9500, 10500, 12500, 14200, 13500, 15200, 16800, 18400],
      quarterly: [21900, 28200, 35500, 48400],
      yearly: [184500]
    },
    orders: {
      monthly: [45, 52, 68, 74, 82, 95, 110, 125, 118, 132, 145, 160],
      quarterly: [165, 245, 345, 480],
      yearly: [1240]
    },
    customers: {
      monthly: [120, 135, 148, 165, 182, 195, 210, 225, 240, 255, 270, 285],
      quarterly: [403, 615, 855, 1140],
      yearly: [2590]
    }
  };

  const adminStats = [
    {
      title: 'TOTAL REVENUE',
      value: '$42,580',
      change: '+12.5%',
      icon: <DollarSign size={24} />,
      color: 'from-green-400 to-emerald-600',
      trend: 'up'
    },
    {
      title: 'TOTAL PROFIT',
      value: '$18,450',
      change: '+15.2%',
      icon: <TrendingUp size={24} />,
      color: 'from-blue-400 to-cyan-600',
      trend: 'up'
    },
    {
      title: 'TOTAL ORDERS',
      value: '1,248',
      change: '+8.2%',
      icon: <ShoppingBag size={24} />,
      color: 'from-purple-400 to-pink-600',
      trend: 'up'
    },
    {
      title: 'ACTIVE USERS',
      value: '5,421',
      change: '+5.7%',
      icon: <Users size={24} />,
      color: 'from-orange-400 to-red-600',
      trend: 'up'
    },
    {
      title: 'AVG. ORDER VALUE',
      value: '$68.45',
      change: '+3.1%',
      icon: <Activity size={24} />,
      color: 'from-indigo-400 to-violet-600',
      trend: 'up'
    },
    {
      title: 'CONVERSION RATE',
      value: '4.8%',
      change: '+2.3%',
      icon: <TrendingUp size={24} />,
      color: 'from-teal-400 to-emerald-600',
      trend: 'up'
    },
  ];

  const recentOrders = [
    { id: '#ORD001', customer: 'Sarah Johnson', date: '2024-01-15', amount: '$89.99', status: 'completed', items: 3 },
    { id: '#ORD002', customer: 'Michael Chen', date: '2024-01-14', amount: '$145.50', status: 'pending', items: 5 },
    { id: '#ORD003', customer: 'Emma Wilson', date: '2024-01-14', amount: '$67.25', status: 'completed', items: 2 },
    { id: '#ORD004', customer: 'David Brown', date: '2024-01-13', amount: '$234.99', status: 'cancelled', items: 7 },
    { id: '#ORD005', customer: 'Lisa Taylor', date: '2024-01-13', amount: '$89.99', status: 'completed', items: 3 },
    { id: '#ORD006', customer: 'Robert Garcia', date: '2024-01-12', amount: '$156.75', status: 'pending', items: 4 },
    { id: '#ORD007', customer: 'Olivia Martinez', date: '2024-01-12', amount: '$98.50', status: 'completed', items: 2 },
    { id: '#ORD008', customer: 'James Wilson', date: '2024-01-11', amount: '$189.99', status: 'completed', items: 6 },
  ];

  const topProducts = [
    { name: 'Glow Serum Vitamin C', sales: 342, revenue: '$15,728.58', growth: '+25%' },
    { name: 'Luxe Perfume', sales: 421, revenue: '$37,878.79', growth: '+18%' },
    { name: 'CC Cream SPF 50+', sales: 278, revenue: '$10,564.00', growth: '+32%' },
    { name: 'Eyeshadow Palette', sales: 193, revenue: '$10,227.07', growth: '+15%' },
    { name: 'Hydra Matte Lipstick', sales: 189, revenue: '$4,723.11', growth: '+22%' },
  ];

  const categoryPerformance = [
    { category: 'Skincare', revenue: '$42,500', growth: '+28%', color: '#FF6B8B' },
    { category: 'Makeup', revenue: '$38,200', growth: '+22%', color: '#9D4EDD' },
    { category: 'Fragrance', revenue: '$52,800', growth: '+35%', color: '#4ECDC4' },
    { category: 'Haircare', revenue: '$18,900', growth: '+18%', color: '#FFD166' },
  ];

  // Calculate metrics
  const totalRevenue = adminStats[0].value;
  const totalProfit = adminStats[1].value;
  const profitMargin = ((parseFloat(totalProfit.replace('$', '').replace(',', '')) / parseFloat(totalRevenue.replace('$', '').replace(',', ''))) * 100).toFixed(1);

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin-only-warning">
        <div className="warning-icon">
          <AlertCircle size={40} />
        </div>
        <h2 className="warning-title">Admin Access Required</h2>
        <p className="warning-text">
          You need administrator privileges to access this dashboard. 
          Please contact your system administrator or login with an admin account.
        </p>
        <motion.button
          className="btn-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          style={{ padding: '12px 30px' }}
        >
          Go to Home
        </motion.button>
      </div>
    );
  }

  const renderChart = (data, title, color) => {
    const maxValue = Math.max(...data);
    return (
      <div className="chart-container">
        <div className="chart-title">{title}</div>
        <div className="chart-bars">
          {data.map((value, index) => (
            <div key={index} className="chart-bar-container">
              <div 
                className="chart-bar" 
                style={{ 
                  height: `${(value / maxValue) * 100}%`,
                  background: color
                }}
              />
              <div className="chart-label">
                {timeRange === 'monthly' ? ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][index] :
                 timeRange === 'quarterly' ? ['Q1', 'Q2', 'Q3', 'Q4'][index] : 'Year'}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="admin-header-content">
          <div className="admin-welcome">
            <h1 className="admin-title">Analytics Dashboard</h1>
            <p className="admin-subtitle">
              Welcome back, <span className="admin-name">{user.name}</span>! Here's what's happening with your store today.
            </p>
          </div>
          <div className="admin-actions">
            <div className="time-filter">
              <button 
                className={`time-btn ${timeRange === 'daily' ? 'active' : ''}`}
                onClick={() => setTimeRange('daily')}
              >
                Daily
              </button>
              <button 
                className={`time-btn ${timeRange === 'weekly' ? 'active' : ''}`}
                onClick={() => setTimeRange('weekly')}
              >
                Weekly
              </button>
              <button 
                className={`time-btn ${timeRange === 'monthly' ? 'active' : ''}`}
                onClick={() => setTimeRange('monthly')}
              >
                Monthly
              </button>
              <button 
                className={`time-btn ${timeRange === 'yearly' ? 'active' : ''}`}
                onClick={() => setTimeRange('yearly')}
              >
                Yearly
              </button>
            </div>
            <button className="export-btn">
              <Download size={18} />
              Export Report
            </button>
          </div>
        </div>
      </div>

      <div className="admin-tabs">
        <button 
          className={`admin-tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <Activity size={18} />
          Overview
        </button>
        <button 
          className={`admin-tab ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <Package size={18} />
          Products
        </button>
        <button 
          className={`admin-tab ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <ShoppingBag size={18} />
          Orders
        </button>
        <button 
          className={`admin-tab ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          <BarChart size={18} />
          Analytics
        </button>
        <button 
          className={`admin-tab ${activeTab === 'customers' ? 'active' : ''}`}
          onClick={() => setActiveTab('customers')}
        >
          <Users size={18} />
          Customers
        </button>
      </div>

      {activeTab === 'overview' && (
        <>
          {/* Stats Grid */}
          <div className="admin-stats-grid">
            {adminStats.map((stat, index) => (
              <motion.div
                key={stat.title}
                className="admin-stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="stat-header">
                  <div className="stat-title-wrapper">
                    <div className="stat-title">{stat.title}</div>
                    <div className={`stat-change ${stat.trend}`}>
                      {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {stat.change}
                    </div>
                  </div>
                  <div 
                    className="stat-icon-wrapper"
                    style={{ background: `linear-gradient(135deg, ${stat.color.split(' ')[1]}, ${stat.color.split(' ')[3]})` }}
                  >
                    {stat.icon}
                  </div>
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-footer">
                  <span className="stat-period">Last 30 days</span>
                  {stat.trend === 'up' ? (
                    <span className="trend-badge positive">
                      <TrendingUp size={12} />
                      Increasing
                    </span>
                  ) : (
                    <span className="trend-badge negative">
                      <TrendingUp size={12} />
                      Decreasing
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="charts-section">
            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">
                  <BarChart size={20} />
                  Revenue Overview
                </h3>
                <select 
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="chart-select"
                >
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
              {renderChart(analyticsData.revenue[timeRange], 'Revenue', '#9D4EDD')}
            </div>

            <div className="chart-card">
              <div className="chart-header">
                <h3 className="chart-title">
                  <PieChart size={20} />
                  Category Performance
                </h3>
                <div className="chart-legend">
                  {categoryPerformance.map(cat => (
                    <div key={cat.category} className="legend-item">
                      <span className="legend-color" style={{ background: cat.color }} />
                      <span className="legend-label">{cat.category}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pie-chart-container">
                {categoryPerformance.map((cat, index) => (
                  <div key={cat.category} className="pie-segment">
                    <div 
                      className="segment"
                      style={{
                        background: cat.color,
                        width: `${(index + 1) * 25}%`,
                        height: `${(index + 1) * 25}%`
                      }}
                    />
                    <div className="segment-info">
                      <span className="segment-name">{cat.category}</span>
                      <span className="segment-value">{cat.revenue}</span>
                      <span className="segment-growth">{cat.growth}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Orders & Top Products */}
          <div className="tables-section">
            <div className="table-card">
              <div className="table-header">
                <h3 className="table-title">
                  <Clock size={20} />
                  Recent Orders
                </h3>
                <button className="view-all" onClick={() => setActiveTab('orders')}>
                  View All <ChevronRight size={16} />
                </button>
              </div>
              <div className="orders-table">
                <div className="table-row header">
                  <div className="cell">Order ID</div>
                  <div className="cell">Customer</div>
                  <div className="cell">Date</div>
                  <div className="cell">Amount</div>
                  <div className="cell">Status</div>
                </div>
                {recentOrders.map((order) => (
                  <div key={order.id} className="table-row">
                    <div className="cell order-id">{order.id}</div>
                    <div className="cell customer">
                      <div className="customer-avatar" style={{ background: user.avatarColor }}>
                        {order.customer.charAt(0)}
                      </div>
                      <span>{order.customer}</span>
                    </div>
                    <div className="cell date">{order.date}</div>
                    <div className="cell amount">{order.amount}</div>
                    <div className="cell">
                      <span className={`status ${order.status}`}>
                        {order.status === 'completed' ? <CheckCircle size={14} /> : 
                         order.status === 'pending' ? <Clock size={14} /> : 
                         <XCircle size={14} />}
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="table-card">
              <div className="table-header">
                <h3 className="table-title">
                  <Crown size={20} />
                  Top Products
                </h3>
                <button className="view-all" onClick={() => setActiveTab('products')}>
                  View All <ChevronRight size={16} />
                </button>
              </div>
              <div className="products-table">
                {topProducts.map((product, index) => (
                  <div key={product.name} className="product-row">
                    <div className="product-rank">
                      <span className="rank-number">#{index + 1}</span>
                      <div className="product-info">
                        <span className="product-name">{product.name}</span>
                        <span className="product-sales">{product.sales} sales</span>
                      </div>
                    </div>
                    <div className="product-metrics">
                      <span className="product-revenue">{product.revenue}</span>
                      <span className="product-growth positive">
                        <ArrowUpRight size={12} />
                        {product.growth}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Profit Analysis */}
          <div className="profit-analysis">
            <h3 className="analysis-title">
              <DollarSign size={24} />
              Profit Analysis
            </h3>
            <div className="analysis-grid">
              <div className="analysis-card">
                <div className="analysis-icon" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
                  <DollarSign size={24} color="#10B981" />
                </div>
                <div className="analysis-content">
                  <div className="analysis-label">Gross Profit</div>
                  <div className="analysis-value">{totalProfit}</div>
                  <div className="analysis-change positive">+15.2% from last month</div>
                </div>
              </div>
              
              <div className="analysis-card">
                <div className="analysis-icon" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
                  <TrendingUp size={24} color="#3B82F6" />
                </div>
                <div className="analysis-content">
                  <div className="analysis-label">Profit Margin</div>
                  <div className="analysis-value">{profitMargin}%</div>
                  <div className="analysis-change positive">+3.1% from last month</div>
                </div>
              </div>
              
              <div className="analysis-card">
                <div className="analysis-icon" style={{ background: 'rgba(139, 92, 246, 0.1)' }}>
                  <Activity size={24} color="#8B5CF6" />
                </div>
                <div className="analysis-content">
                  <div className="analysis-label">Avg. Order Value</div>
                  <div className="analysis-value">$68.45</div>
                  <div className="analysis-change positive">+2.3% from last month</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'products' && (
        <div className="products-management">
          <div className="management-header">
            <h2>Product Management</h2>
            <div className="management-actions">
              <button className="filter-btn">
                <Filter size={18} />
                Filter
              </button>
              <button className="add-btn" onClick={() => alert('Add product form would open')}>
                <span>+</span> Add New Product
              </button>
            </div>
          </div>
          
          <div className="products-table-container">
            <div className="table-row header">
              <div className="cell">Product</div>
              <div className="cell">Category</div>
              <div className="cell">Price</div>
              <div className="cell">Stock</div>
              <div className="cell">Status</div>
              <div className="cell">Actions</div>
            </div>
            
            {products.map((product) => (
              <div key={product.id} className="table-row product">
                <div className="cell product-info">
                  <div className="product-image">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div>
                    <div className="product-title">{product.title}</div>
                    <div className="product-description">{product.description.substring(0, 50)}...</div>
                  </div>
                </div>
                <div className="cell category">
                  <span className="category-badge">{product.category}</span>
                </div>
                <div className="cell price">
                  <div className="current-price">${product.price.toFixed(2)}</div>
                  {product.discount > 0 && (
                    <div className="discount-price">-{product.discount}%</div>
                  )}
                </div>
                <div className="cell stock">
                  <div className={`stock-indicator ${product.stock > 20 ? 'high' : product.stock > 0 ? 'medium' : 'low'}`}>
                    {product.stock > 20 ? 'High' : product.stock > 0 ? 'Medium' : 'Low'}
                  </div>
                  <div className="stock-count">{product.stock} units</div>
                </div>
                <div className="cell status">
                  <span className={`status-badge ${product.featured ? 'featured' : 'normal'}`}>
                    {product.featured ? 'Featured' : 'Normal'}
                  </span>
                </div>
                <div className="cell actions">
                  <button className="action-btn edit">
                    <Eye size={16} />
                  </button>
                  <button className="action-btn edit">
                    <CheckCircle size={16} />
                  </button>
                  <button className="action-btn delete">
                    <XCircle size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="analytics-dashboard">
          <div className="analytics-header">
            <h2>Advanced Analytics</h2>
            <div className="analytics-filters">
              <select className="analytics-select">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last quarter</option>
                <option>Last year</option>
              </select>
            </div>
          </div>
          
          <div className="analytics-grid">
            <div className="analytics-card large">
              <h3>Revenue Trends</h3>
              <div className="chart-placeholder">
                <BarChart size={48} color="#9D4EDD" />
                <p>Revenue trend visualization would appear here</p>
              </div>
            </div>
            
            <div className="analytics-card">
              <h3>Conversion Funnel</h3>
              <div className="funnel">
                <div className="funnel-stage">
                  <span className="stage-name">Visitors</span>
                  <span className="stage-value">10,542</span>
                </div>
                <div className="funnel-stage">
                  <span className="stage-name">Add to Cart</span>
                  <span className="stage-value">2,148</span>
                </div>
                <div className="funnel-stage">
                  <span className="stage-name">Checkout</span>
                  <span className="stage-value">1,248</span>
                </div>
                <div className="funnel-stage">
                  <span className="stage-name">Purchased</span>
                  <span className="stage-value">1,048</span>
                </div>
              </div>
            </div>
            
            <div className="analytics-card">
              <h3>Customer Segmentation</h3>
              <div className="segmentation">
                <div className="segment">
                  <span className="segment-label">New Customers</span>
                  <span className="segment-value">42%</span>
                </div>
                <div className="segment">
                  <span className="segment-label">Returning</span>
                  <span className="segment-value">35%</span>
                </div>
                <div className="segment">
                  <span className="segment-label">VIP</span>
                  <span className="segment-value">23%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats Footer */}
      <div className="quick-stats">
        <div className="quick-stat">
          <span className="stat-label">Total Products</span>
          <span className="stat-value">{products.length}</span>
        </div>
        <div className="quick-stat">
          <span className="stat-label">Active Orders</span>
          <span className="stat-value">48</span>
        </div>
        <div className="quick-stat">
          <span className="stat-label">New Customers Today</span>
          <span className="stat-value">24</span>
        </div>
        <div className="quick-stat">
          <span className="stat-label">Revenue Today</span>
          <span className="stat-value">$2,458</span>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;