import React from 'react';
import './StatsCard.css';

export default function StatsCard({ title, value, icon: Icon, description, trend, trendType, color = 'primary' }) {
  return (
    <div className={`stats-card glass-panel theme-${color}`}>
      <div className="card-top">
        <span className="card-title">{title}</span>
        <div className="card-icon-container">
          <Icon className="card-icon" size={22} />
        </div>
      </div>
      <div className="card-middle">
        <h3 className="card-value">{value}</h3>
      </div>
      <div className="card-bottom-info">
        {trend && (
          <span className={`trend-indicator trend-${trendType}`}>
            {trend}
          </span>
        )}
        <span className="card-description">{description}</span>
      </div>
      <div className="card-glow-overlay"></div>
    </div>
  );
}
