import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Package, TrendingUp, DollarSign, 
  ShoppingBag, Activity, Filter, Download,
  Eye, CheckCircle, XCircle, Clock, BarChart,
  PieChart, Grid, Settings, Bell
} from 'lucide-react';

const AdminDashboard = ({ user, products }) => {
  const [loading] = useState(false);
  
  // Mock data for charts and stats
  const monthlySales = [
    { month: 'Jan', sales: 45000, growth: 12 },
    { month: 'Feb', sales: 52000, growth: 8 },
    { month: 'Mar', sales: 48000, growth: -5 },
    { month: 'Apr', sales: 61000, growth: 15 },
    { month: 'May', sales: 58000, growth: -3 },
    { month: 'Jun', sales: 72000, growth: 25 },
  ];

  const topProducts = [
    { id: 3, name: 'Luxe Perfume', sales: 421, revenue: 37899, growth: 15 },
    { id: 1, name: 'Glow Serum', sales: 342, revenue: 15739, growth: 8 },
    { id: 9, name: 'Night Repair Cream', sales: 256, revenue: 17408, growth: 12 },
    { id: 5, name: 'CC Cream', sales: 278, revenue: 10564, growth: 5 },
    { id: 6, name: 'Eyeshadow Palette', sales: 193, revenue: 10227, growth: 20 },
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'Emma Wilson', date: '2024-01-15', amount: 129.99, status: 'completed' },
    { id: 'ORD-002', customer: 'James Miller', date: '2024-01-14', amount: 89.50, status: 'pending' },
    { id: 'ORD-003', customer: 'Sophia Chen', date: '2024-01-13', amount: 245.75, status: 'completed' },
    { id: 'ORD-004', customer: 'Liam Johnson', date: '2024-01-12', amount: 67.99, status: 'cancelled' },
    { id: 'ORD-005', customer: 'Olivia Davis', date: '2024-01-11', amount: 156.25, status: 'completed' },
  ];

  const stats = [
    { title: 'Total Revenue', value: '$124,560', change: '+12.5%', icon: <DollarSign size={24} />, color: '#9D4EDD' },
    { title: 'Total Orders', value: '1,245', change: '+8.2%', icon: <ShoppingBag size={24} />, color: '#FF6B8B' },
    { title: 'Active Users', value: '3,842', change: '+15.3%', icon: <Users size={24} />, color: '#4ECDC4' },
    { title: 'Conversion Rate', value: '4.8%', change: '+2.1%', icon: <TrendingUp size={24} />, color: '#FFD166' },
    { title: 'Avg. Order Value', value: '$102.45', change: '+5.7%', icon: <Activity size={24} />, color: '#4361EE' },
    { title: 'Products', value: products.length.toString(), change: '+3.2%', icon: <Package size={24} />, color: '#FF6B8B' },
  ];

  const categoryDistribution = [
    { name: 'Skincare', value: 35, color: '#FF6B8B' },
    { name: 'Makeup', value: 28, color: '#9D4EDD' },
    { name: 'Fragrance', value: 22, color: '#4ECDC4' },
    { name: 'Haircare', value: 15, color: '#FFD166' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="admin-header-content">
          <div className="admin-welcome">
            <h1 className="admin-title">Admin Dashboard</h1>
            <p className="admin-subtitle">
              Welcome back, <span className="admin-name">{user?.name}</span>
            </p>
          </div>
          <div className="admin-actions">
            <div className="time-filter">
              <button className="time-btn active">Today</button>
              <button className="time-btn">Week</button>
              <button className="time-btn">Month</button>
              <button className="time-btn">Year</button>
            </div>
            <button className="export-btn">
              <Download size={16} />
              Export Data
            </button>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="admin-tabs">
        <button className="admin-tab active">
          <BarChart size={18} />
          Overview
        </button>
        <button className="admin-tab">
          <Grid size={18} />
          Products
        </button>
        <button className="admin-tab">
          <Users size={18} />
          Customers
        </button>
        <button className="admin-tab">
          <ShoppingBag size={18} />
          Orders
        </button>
        <button className="admin-tab">
          <PieChart size={18} />
          Analytics
        </button>
        <button className="admin-tab">
          <Settings size={18} />
          Settings
        </button>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats-grid">
        {stats.map((stat, index) => (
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
                <h3 className="stat-title">{stat.title}</h3>
                <div className={`stat-change ${stat.change.startsWith('+') ? 'up' : 'down'}`}>
                  {stat.change.startsWith('+') ? '↑' : '↓'} {stat.change}
                </div>
              </div>
              <div className="stat-icon-wrapper" style={{ background: stat.color }}>
                {stat.icon}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-footer">
              <span className="stat-period">Compared to last month</span>
              <div className={`trend-badge ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                {stat.change.startsWith('+') ? '↑' : '↓'} {stat.change}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts & Tables */}
      <div className="charts-section">
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">
              <TrendingUp size={20} />
              Monthly Revenue
            </h3>
            <select className="chart-select">
              <option>Last 6 months</option>
              <option>Last year</option>
              <option>All time</option>
            </select>
          </div>
          <div className="chart-container">
            <div className="chart-bars">
              {monthlySales.map((item, index) => (
                <div key={item.month} className="chart-bar-container">
                  <div
                    className="chart-bar"
                    style={{
                      height: `${(item.sales / 80000) * 100}%`,
                      background: item.growth > 0 ? 'linear-gradient(to top, #9D4EDD, #FF6B8B)' : 'linear-gradient(to top, #FF6B8B, #FFD166)'
                    }}
                  />
                  <div className="chart-label">{item.month}</div>
                </div>
              ))}
            </div>
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color" style={{ background: '#9D4EDD' }} />
                <span>Growth</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ background: '#FF6B8B' }} />
                <span>Decline</span>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">
              <PieChart size={20} />
              Category Distribution
            </h3>
          </div>
          <div className="pie-chart-container">
            {categoryDistribution.map((segment) => (
              <div key={segment.name} className="pie-segment">
                <div
                  className="segment"
                  style={{
                    width: '40px',
                    height: '40px',
                    background: segment.color,
                  }}
                />
                <div className="segment-info">
                  <div className="segment-name">{segment.name}</div>
                  <div className="segment-value">{segment.value}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders & Products Tables */}
      <div className="tables-section">
        <div className="table-card">
          <div className="table-header">
            <h3 className="table-title">
              <Clock size={20} />
              Recent Orders
            </h3>
            <button className="view-all">
              <Eye size={16} />
              View All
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
                  <div className="customer-avatar" style={{ background: '#9D4EDD' }}>
                    {order.customer.charAt(0)}
                  </div>
                  {order.customer}
                </div>
                <div className="cell">{order.date}</div>
                <div className="cell">${order.amount.toFixed(2)}</div>
                <div className="cell">
                  <div className={`status ${order.status}`}>
                    {order.status === 'completed' ? <CheckCircle size={14} /> : 
                     order.status === 'pending' ? <Clock size={14} /> : 
                     <XCircle size={14} />}
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="table-card">
          <div className="table-header">
            <h3 className="table-title">
              <TrendingUp size={20} />
              Top Products
            </h3>
            <button className="view-all">
              <Eye size={16} />
              View All
            </button>
          </div>
          <div className="products-table">
            {topProducts.map((product) => (
              <div key={product.id} className="product-row">
                <div className="product-rank">
                  <div className="rank-number">
                    {topProducts.indexOf(product) + 1}
                  </div>
                  <div className="product-info">
                    <div className="product-name">{product.name}</div>
                    <div className="product-sales">{product.sales} units sold</div>
                  </div>
                </div>
                <div className="product-metrics">
                  <div className="product-revenue">${product.revenue}</div>
                  <div className={`product-growth ${product.growth > 0 ? 'positive' : 'negative'}`}>
                    {product.growth > 0 ? '↑' : '↓'} {Math.abs(product.growth)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profit Analysis */}
      <div className="profit-analysis">
        <h2 className="analysis-title">
          <DollarSign size={24} />
          Profit Analysis
        </h2>
        <div className="analysis-grid">
          <div className="analysis-card">
            <div className="analysis-icon" style={{ background: 'rgba(157, 78, 221, 0.1)' }}>
              <DollarSign size={32} color="#9D4EDD" />
            </div>
            <div className="analysis-content">
              <div className="analysis-label">Gross Profit</div>
              <div className="analysis-value">$89,450</div>
              <div className="analysis-change positive">+14.2%</div>
            </div>
          </div>
          <div className="analysis-card">
            <div className="analysis-icon" style={{ background: 'rgba(255, 107, 139, 0.1)' }}>
              <ShoppingBag size={32} color="#FF6B8B" />
            </div>
            <div className="analysis-content">
              <div className="analysis-label">Net Margin</div>
              <div className="analysis-value">28.5%</div>
              <div className="analysis-change positive">+3.8%</div>
            </div>
          </div>
          <div className="analysis-card">
            <div className="analysis-icon" style={{ background: 'rgba(78, 205, 196, 0.1)' }}>
              <Users size={32} color="#4ECDC4" />
            </div>
            <div className="analysis-content">
              <div className="analysis-label">Customer LTV</div>
              <div className="analysis-value">$245</div>
              <div className="analysis-change positive">+9.1%</div>
            </div>
          </div>
          <div className="analysis-card">
            <div className="analysis-icon" style={{ background: 'rgba(255, 209, 102, 0.1)' }}>
              <Activity size={32} color="#FFD166" />
            </div>
            <div className="analysis-content">
              <div className="analysis-label">ROI</div>
              <div className="analysis-value">42.8%</div>
              <div className="analysis-change positive">+6.3%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Management */}
      <div className="products-management">
        <div className="management-header">
          <h2>Products Management</h2>
          <div className="management-actions">
            <button className="filter-btn">
              <Filter size={16} />
              Filter
            </button>
            <button className="add-btn">
              <Package size={16} />
              Add Product
            </button>
          </div>
        </div>
        <div className="products-table-container">
          {products.slice(0, 5).map((product) => (
            <div key={product.id} className="table-row product">
              <div className="cell">
                <div className="product-info">
                  <div className="product-image">
                    <img src={product.image} alt={product.title} />
                  </div>
                  <div>
                    <div className="product-title">{product.title}</div>
                    <div className="product-description">{product.description.substring(0, 60)}...</div>
                  </div>
                </div>
              </div>
              <div className="cell">
                <div className="category-badge">{product.category}</div>
              </div>
              <div className="cell">
                <div className="price">
                  <div className="current-price">${product.price}</div>
                  {product.discount > 0 && (
                    <div className="discount-price">-{product.discount}%</div>
                  )}
                </div>
              </div>
              <div className="cell">
                <div className="stock">
                  <div className={`stock-indicator ${product.stock > 50 ? 'high' : product.stock > 20 ? 'medium' : 'low'}`}>
                    {product.stock > 50 ? 'High' : product.stock > 20 ? 'Medium' : 'Low'}
                  </div>
                  <div className="stock-count">{product.stock} units</div>
                </div>
              </div>
              <div className="cell">
                <div className={`status-badge ${product.featured ? 'featured' : 'normal'}`}>
                  {product.featured ? 'Featured' : 'Normal'}
                </div>
              </div>
              <div className="cell">
                <div className="actions">
                  <button className="action-btn edit">
                    <Eye size={16} />
                  </button>
                  <button className="action-btn delete">
                    <Filter size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="quick-stat">
          <span className="stat-label">Avg. Session Duration</span>
          <span className="stat-value">4m 32s</span>
        </div>
        <div className="quick-stat">
          <span className="stat-label">Bounce Rate</span>
          <span className="stat-value">32.5%</span>
        </div>
        <div className="quick-stat">
          <span className="stat-label">New Customers</span>
          <span className="stat-value">248</span>
        </div>
        <div className="quick-stat">
          <span className="stat-label">Repeat Rate</span>
          <span className="stat-value">42.8%</span>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;