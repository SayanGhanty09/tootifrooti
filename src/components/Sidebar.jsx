import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Boxes, FilePlus2, Apple, Settings, UserCheck } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ totalStock }) {
  return (
    <aside className="sidebar-container glass-panel">
      <div className="brand-header">
        <div className="logo-glow-wrapper">
          <Apple className="brand-icon float-effect" size={32} />
        </div>
        <div className="brand-text">
          <h2>Tooti Frooti</h2>
          <span>INVENTORY HUB</span>
        </div>
      </div>

      <nav className="nav-links">
        <NavLink 
          to="/" 
          className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
        >
          <LayoutDashboard className="nav-icon" size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink 
          to="/inventory" 
          className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
        >
          <Boxes className="nav-icon" size={20} />
          <span>Inventory Directory</span>
        </NavLink>

        <NavLink 
          to="/add" 
          className={({ isActive }) => `nav-link-item ${isActive ? 'active' : ''}`}
        >
          <FilePlus2 className="nav-icon" size={20} />
          <span>Add & Generate ID</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="live-badge">
          <span className="pulse-dot"></span>
          <span>SYSTEM ONLINE</span>
        </div>
        <div className="user-profile">
          <div className="avatar">
            <UserCheck size={18} />
          </div>
          <div className="user-details">
            <h4>Frooti Admin</h4>
            <p>Total Stock: {totalStock}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
