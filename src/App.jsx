import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardHome from './pages/DashboardHome';
import InventoryList from './pages/InventoryList';
import AddInventory from './pages/AddInventory';

// Pre-seeded standard categories
const initialCategories = [
  { id: 'mango', name: 'Mango', code: 'MNG', color: '#f59e0b', baseShelfLife: 10, icon: '🥭' }
];

// Pre-seeded mock inventory
const initialInventory = [
  {
    id: 'FR-MNG-GLO-20260528-A1B2',
    category: 'mango',
    quantity: 150,
    supplier: 'Global Fresh Organic',
    quality: 5,
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 8)).toISOString().split('T')[0],
    addedDate: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString().split('T')[0],
    barCodePattern: [1, 2, 1, 3, 2, 1, 1, 4, 1, 2]
  }
];

function App() {
  const [categories, setCategories] = useState(initialCategories);
  const [inventory, setInventory] = useState(initialInventory);

  const handleAddCategory = (newCat) => {
    setCategories(prev => [...prev, newCat]);
  };

  const handleAddItem = (newItem) => {
    setInventory(prev => [newItem, ...prev]);
  };

  const totalStock = inventory.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <div className="app-container">
        <Sidebar totalStock={totalStock.toLocaleString()} />
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={<DashboardHome inventory={inventory} categories={categories} />} 
            />
            <Route 
              path="/inventory" 
              element={<InventoryList inventory={inventory} categories={categories} />} 
            />
            <Route 
              path="/add" 
              element={
                <AddInventory 
                  categories={categories} 
                  onAddCategory={handleAddCategory}
                  onAddItem={handleAddItem}
                />
              } 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
