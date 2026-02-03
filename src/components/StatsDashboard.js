import React from 'react';
import StatsCard from './StatsCard';

const StatsDashboard = ({ user }) => {
  const userStats = [
    {
      title: 'Total Products',
      value: '40',
      change: '+12.5%',
      icon: 'package',
      color: { from: '#ff6b8b', to: '#9d4edd' },
    },
    {
      title: 'Active Customers',
      value: '5,421',
      change: '+5.7%',
      icon: 'users',
      color: { from: '#3b82f6', to: '#1d4ed8' },
    },
    {
      title: 'Total Revenue',
      value: '$42,580',
      change: '+8.2%',
      icon: 'dollar',
      color: { from: '#10b981', to: '#059669' },
    },
    {
      title: 'Conversion Rate',
      value: '4.8%',
      change: '+2.3%',
      icon: 'trending',
      color: { from: '#f59e0b', to: '#d97706' },
    },
  ];

  const adminStats = [
    {
      title: 'Total Profit',
      value: '$18,450',
      change: '+15.2%',
      icon: 'dollar',
      color: { from: '#8b5cf6', to: '#7c3aed' },
      adminOnly: true,
    },
    {
      title: 'Profit Margin',
      value: '43.3%',
      change: '+3.1%',
      icon: 'trending',
      color: { from: '#06b6d4', to: '#0891b2' },
      adminOnly: true,
    },
  ];

  return (
    <div className="stats-grid">
      {userStats.map((stat, index) => (
        <StatsCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
          color={stat.color}
          index={index}
          user={user}
        />
      ))}
      {adminStats.map((stat, index) => (
        <StatsCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
          color={stat.color}
          index={index + userStats.length}
          adminOnly={stat.adminOnly}
          user={user}
        />
      ))}
    </div>
  );
};

export default StatsDashboard;