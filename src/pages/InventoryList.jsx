import React, { useState } from 'react';
import { Search, Filter, AlertCircle, CheckCircle, PackageSearch } from 'lucide-react';
import './InventoryList.css';

export default function InventoryList({ inventory, categories }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredInventory = inventory.filter(item => {
    // Search match
    const cat = categories.find(c => c.id === item.category);
    const searchString = `${item.id} ${cat?.name} ${item.supplier}`.toLowerCase();
    const matchesSearch = searchString.includes(searchTerm.toLowerCase());

    // Status match
    const expiry = new Date(item.expiryDate);
    const today = new Date();
    const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    
    let matchesStatus = true;
    if (filterStatus === 'WARNING') {
      matchesStatus = diffDays > 0 && diffDays <= 3;
    } else if (filterStatus === 'EXPIRED') {
      matchesStatus = diffDays <= 0;
    } else if (filterStatus === 'FRESH') {
      matchesStatus = diffDays > 3;
    }

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="inventory-list-container animate-fade-in">
      <header className="page-header">
        <div className="header-left">
          <h1>Inventory Directory</h1>
          <p>Search, filter, and manage all active fruit batches in the system</p>
        </div>
      </header>

      <div className="directory-controls glass-panel">
        <div className="search-box">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search by ID, Category, or Supplier..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-group">
          <Filter size={18} className="filter-icon" />
          <div className="filter-pills">
            {['ALL', 'FRESH', 'WARNING', 'EXPIRED'].map(status => (
              <button 
                key={status}
                className={`filter-pill ${filterStatus === status ? 'active' : ''}`}
                onClick={() => setFilterStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="directory-table-container glass-panel">
        {filteredInventory.length === 0 ? (
          <div className="empty-state">
            <PackageSearch size={48} className="empty-icon" />
            <h3>No batches found</h3>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Batch ID / Tracer</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Supplier Origin</th>
                <th>Health Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map(item => {
                const cat = categories.find(c => c.id === item.category);
                const expiry = new Date(item.expiryDate);
                const diffDays = Math.ceil((expiry - new Date()) / (1000 * 60 * 60 * 24));
                
                let statusClass = 'status-fresh';
                let statusText = 'Fresh';
                let StatusIcon = CheckCircle;
                
                if (diffDays <= 0) {
                  statusClass = 'status-expired';
                  statusText = 'Expired';
                  StatusIcon = AlertCircle;
                } else if (diffDays <= 3) {
                  statusClass = 'status-warning';
                  statusText = `Expires (${diffDays}d)`;
                  StatusIcon = AlertCircle;
                }

                return (
                  <tr key={item.id} className="table-row">
                    <td>
                      <code className="batch-id">{item.id}</code>
                    </td>
                    <td>
                      <div className="table-category-cell">
                        <span className="cat-icon">{cat?.icon}</span>
                        <span className="cat-name">{cat?.name}</span>
                      </div>
                    </td>
                    <td>
                      <strong>{item.quantity}</strong> units
                    </td>
                    <td className="supplier-col">{item.supplier}</td>
                    <td>
                      <div className={`status-badge ${statusClass}`}>
                        <StatusIcon size={14} />
                        <span>{statusText}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
