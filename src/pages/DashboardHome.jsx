import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  Plus, 
  Activity, 
  Calendar, 
  ChevronRight,
  Boxes,
  Percent,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import StatsCard from '../components/StatsCard';
import './DashboardHome.css';

export default function DashboardHome({ inventory, categories }) {
  const navigate = useNavigate();

  // Metrics Calculations
  const totalStock = inventory.reduce((sum, item) => sum + item.quantity, 0);
  const totalCategories = categories.length;
  
  // Calculate average quality
  const avgQuality = inventory.length > 0
    ? (inventory.reduce((sum, item) => sum + item.quality, 0) / inventory.length).toFixed(1)
    : 0;

  // Items needing attention (shelf life < 3 days)
  const lowShelfItems = inventory.filter(item => {
    const today = new Date();
    const expiry = new Date(item.expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 3;
  }).length;

  // Extract recent additions (last 4 items)
  const recentAdditions = [...inventory]
    .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
    .slice(0, 4);

  // Group inventory by category for SVG chart
  const categoryCounts = inventory.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.quantity;
    return acc;
  }, {});

  const chartData = Object.entries(categoryCounts).map(([cat, qty]) => {
    const matchedCat = categories.find(c => c.id === cat) || { name: cat, color: '#64748b' };
    return {
      name: matchedCat.name,
      quantity: qty,
      color: matchedCat.color,
    };
  }).sort((a, b) => b.quantity - a.quantity);

  const maxQty = chartData.length > 0 ? Math.max(...chartData.map(d => d.quantity)) : 100;

  return (
    <div className="dashboard-home-container animate-fade-in">
      <header className="page-header">
        <div className="header-left">
          <h1>Tooti Frooti Hub</h1>
          <p>Global Fruit Inventory & Smart Unique Code Tracer System</p>
        </div>
        <div className="header-right">
          <div className="date-display glass-panel">
            <Calendar size={16} />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <button className="btn-primary" onClick={() => navigate('/add')}>
            <Plus size={18} />
            <span>Add Fresh Batch</span>
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="stats-grid">
        <StatsCard 
          title="Total Stock Units"
          value={totalStock.toLocaleString()}
          icon={Boxes}
          description="Active physical fruits"
          trend="+12.4% today"
          trendType="up"
          color="primary"
        />
        <StatsCard 
          title="Fruit Varieties"
          value={totalCategories}
          icon={TrendingUp}
          description="Active custom categories"
          trend="+1 new variety"
          trendType="up"
          color="purple"
        />
        <StatsCard 
          title="Average Quality"
          value={`${avgQuality}/5.0`}
          icon={CheckCircle}
          description="Freshness rating average"
          trend="Superb health"
          trendType="up"
          color="success"
        />
        <StatsCard 
          title="Critical Shelf Warnings"
          value={lowShelfItems}
          icon={AlertTriangle}
          description="Batches expiring soon"
          trend={lowShelfItems > 0 ? "Needs inspection" : "Stable stock"}
          trendType={lowShelfItems > 0 ? "down" : "up"}
          color={lowShelfItems > 0 ? "warning" : "success"}
        />
      </section>

      {/* Main Analytics Rows */}
      <section className="dashboard-content-grid">
        {/* SVG Visualization Chart */}
        <div className="chart-panel glass-panel">
          <div className="panel-header">
            <div className="panel-title-wrapper">
              <Activity className="panel-icon" size={18} />
              <h3>Stock Distribution</h3>
            </div>
            <span className="panel-subtitle">By category unit count</span>
          </div>
          <div className="bar-chart-container">
            {chartData.length === 0 ? (
              <div className="empty-chart">
                <p>No inventory items registered. Add inventory to visualize.</p>
              </div>
            ) : (
              chartData.map((data, index) => {
                const percentage = ((data.quantity / maxQty) * 100).toFixed(0);
                return (
                  <div className="bar-row animate-fade-in" key={data.name} style={{ animationDelay: `${index * 80}ms` }}>
                    <div className="bar-label">
                      <span className="bar-name">{data.name}</span>
                      <span className="bar-value">{data.quantity} units</span>
                    </div>
                    <div className="bar-track">
                      <div 
                        className="bar-fill" 
                        style={{ 
                          width: `${percentage}%`,
                          background: `linear-gradient(90deg, ${data.color}, rgba(255,255,255,0.05))`
                        }}
                      >
                        <span className="bar-percentage">{percentage}%</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Recent Inventory Additions & Real-time ID logs */}
        <div className="activity-panel glass-panel">
          <div className="panel-header">
            <div className="panel-title-wrapper">
              <Activity className="panel-icon" size={18} />
              <h3>Smart Scanner Ledger</h3>
            </div>
            <button className="text-btn" onClick={() => navigate('/inventory')}>
              <span>View All</span>
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="ledger-list">
            {recentAdditions.length === 0 ? (
              <div className="empty-ledger">
                <p>No transactions registered in this cycle.</p>
              </div>
            ) : (
              recentAdditions.map((item, index) => {
                const matchedCat = categories.find(c => c.id === item.category);
                const expiry = new Date(item.expiryDate);
                const diffTime = expiry - new Date();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                
                return (
                  <div className="ledger-item" key={item.id}>
                    <div className="ledger-color-indicator" style={{ backgroundColor: matchedCat?.color || '#a855f7' }}></div>
                    <div className="ledger-details">
                      <div className="ledger-first-line">
                        <span className="ledger-fruit-name">{matchedCat?.name}</span>
                        <code className="ledger-id" title="Fruit Unique ID">{item.id}</code>
                      </div>
                      <div className="ledger-second-line">
                        <span>Quantity: <strong>{item.quantity}</strong></span>
                        <span className="ledger-divider">•</span>
                        <span className="ledger-supplier">{item.supplier}</span>
                        <span className="ledger-divider">•</span>
                        <span className={`ledger-status ${diffDays <= 3 ? 'text-warn' : 'text-ok'}`}>
                          {diffDays <= 0 ? 'Expired' : diffDays <= 3 ? `Expires in ${diffDays}d` : `Fresh (${diffDays}d)`}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
