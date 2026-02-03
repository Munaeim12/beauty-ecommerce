import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Package, Lock } from 'lucide-react';

const StatsCard = ({ title, value, change, icon, color, index, adminOnly = false, user }) => {
  const IconComponent = {
    trending: TrendingUp,
    users: Users,
    dollar: DollarSign,
    package: Package,
    lock: Lock,
  }[icon] || TrendingUp;

  if (adminOnly && (!user || user.role !== 'admin')) {
    return null;
  }

  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: "spring" }}
      whileHover={{ 
        y: -5,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
    >
      <div className="stat-header">
        <div className="stat-icon" style={{ background: `linear-gradient(135deg, ${color.from}, ${color.to})` }}>
          <IconComponent size={24} color="white" />
        </div>
        <span className={`stat-change ${change.startsWith('+') ? 'positive' : 'negative'}`}>
          {change}
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-title">{title}</div>
      {adminOnly && (
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: 'rgba(157, 78, 221, 0.1)',
          padding: '2px 8px',
          borderRadius: '10px',
          fontSize: '0.7rem',
          fontWeight: '600',
          color: 'var(--primary-purple)'
        }}>
          Admin
        </div>
      )}
    </motion.div>
  );
};

export default StatsCard;