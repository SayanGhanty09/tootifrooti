import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Cpu, 
  Copy, 
  Check, 
  Plus, 
  X,
  FileCheck,
  TrendingUp,
  Tag
} from 'lucide-react';
import './AddInventory.css';

export default function AddInventory({ categories, onAddCategory, onAddItem }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  
  // Custom Category Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatColor, setNewCatColor] = useState('#10b981');
  const [newCatShelf, setNewCatShelf] = useState(7);
  const [newCatCode, setNewCatCode] = useState('');

  // Step 2 Form States
  const [quantity, setQuantity] = useState(100);
  const [supplier, setSupplier] = useState('');
  const [quality, setQuality] = useState(5);
  const [customShelfLife, setCustomShelfLife] = useState(null);

  // Step 3 Scanner States
  const [isScanning, setIsScanning] = useState(false);
  const [generatedItem, setGeneratedItem] = useState(null);
  const [copied, setCopied] = useState(false);

  // Expiry date helper
  const getExpiryDate = (shelfDays) => {
    const d = new Date();
    d.setDate(d.getDate() + shelfDays);
    return d.toISOString().split('T')[0];
  };

  // Helper to generate dynamic ID
  const generateFruitId = (catCode, supplierName) => {
    const code = (catCode || 'FRU').toUpperCase().substring(0, 3);
    const sup = (supplierName || 'GEN').replaceAll(/\s/g, '').toUpperCase().substring(0, 3);
    const dateStr = new Date().toISOString().split('T')[0].replaceAll('-', '');
    const rand = Math.floor(1000 + Math.random() * 9000).toString(16).toUpperCase();
    return `FR-${code}-${sup}-${dateStr}-${rand}`;
  };

  const handleSelectFruit = (category) => {
    setSelectedCategory(category);
    setCustomShelfLife(category.baseShelfLife);
    setStep(2);
  };

  const handleCustomCategorySubmit = (e) => {
    e.preventDefault();
    if (!newCatName || !newCatCode) return;
    
    const newCat = {
      id: newCatName.toLowerCase().replace(/\s+/g, '-'),
      name: newCatName,
      code: newCatCode.toUpperCase().substring(0, 3),
      color: newCatColor,
      baseShelfLife: parseInt(newCatShelf),
      icon: '🍎' // default placeholder emoji
    };
    
    onAddCategory(newCat);
    setIsModalOpen(false);
    // Reset modal form
    setNewCatName('');
    setNewCatCode('');
    setNewCatColor('#10b981');
    setNewCatShelf(7);
    
    // Automatically select the new fruit category
    handleSelectFruit(newCat);
  };

  const handleGenerateID = () => {
    setIsScanning(true);
    
    // Generate barcode array values (visual representation only)
    const barCodes = Array.from({ length: 42 }, () => Math.floor(Math.random() * 4) + 1);

    const targetShelf = customShelfLife || selectedCategory.baseShelfLife;
    const finalExpiryDate = getExpiryDate(targetShelf);
    const uniqueId = generateFruitId(selectedCategory.code, supplier);

    const newItem = {
      id: uniqueId,
      category: selectedCategory.id,
      quantity: parseInt(quantity),
      supplier: supplier || 'Global Fresh Organic',
      quality: parseInt(quality),
      expiryDate: finalExpiryDate,
      addedDate: new Date().toISOString().split('T')[0],
      barCodePattern: barCodes
    };

    setTimeout(() => {
      setIsScanning(false);
      setGeneratedItem(newItem);
      setStep(3);
    }, 2800); // scanner animation timer
  };

  const handleConfirmAndAdd = () => {
    onAddItem(generatedItem);
    setStep(4);
  };

  const handleCopyToClipboard = () => {
    if (!generatedItem) return;
    navigator.clipboard.writeText(generatedItem.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="add-inventory-container animate-fade-in">
      <header className="page-header">
        <div className="header-left">
          <h1>Smart Batch Provisioning</h1>
          <p>Select varieties, adjust parameters, and print unique batch credentials</p>
        </div>
        <div className="wizard-stepper">
          <div className={`step-dot ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>1</div>
          <div className="step-connector"></div>
          <div className={`step-dot ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}>2</div>
          <div className="step-connector"></div>
          <div className={`step-dot ${step >= 3 ? 'active' : ''} ${step > 3 ? 'done' : ''}`}>3</div>
          <div className="step-connector"></div>
          <div className={`step-dot ${step >= 4 ? 'active' : ''} ${step > 4 ? 'done' : ''}`}>4</div>
        </div>
      </header>

      {/* STEP 1: FRUIT SELECTION GRID */}
      {step === 1 && (
        <section className="wizard-step-section selection-section">
          <div className="step-title-row">
            <h2><Tag size={20} className="step-icon" /> Step 1: Select Fruit Variety</h2>
            <p>Choose a standard category, or launch a custom variety into the pipeline.</p>
          </div>

          <div className="fruit-cards-grid">
            {categories.map((cat) => (
              <div 
                className="fruit-card glass-panel" 
                key={cat.id}
                onClick={() => handleSelectFruit(cat)}
                style={{ 
                  '--card-glow-color': cat.color,
                  borderBottom: `3px solid ${cat.color}`
                }}
              >
                <div className="fruit-card-glow"></div>
                <div className="fruit-emoji" style={{ filter: `drop-shadow(0 0 10px ${cat.color})` }}>
                  {cat.icon}
                </div>
                <h3>{cat.name}</h3>
                <span className="fruit-code">CODE: {cat.code}</span>
                <span className="fruit-shelf">Shelf Life: {cat.baseShelfLife} Days</span>
              </div>
            ))}

            {/* CREATE CUSTOM CARD */}
            <div 
              className="fruit-card create-custom-card glass-panel"
              onClick={() => setIsModalOpen(true)}
            >
              <div className="create-custom-icon">
                <Plus size={28} />
              </div>
              <h3>Custom Variety</h3>
              <p>Register new type</p>
            </div>
          </div>
        </section>
      )}

      {/* STEP 2: CONFIGURE BATCH */}
      {step === 2 && selectedCategory && (
        <section className="wizard-step-section form-section">
          <div className="form-split-layout">
            <div className="form-inputs-panel glass-panel">
              <div className="step-title-row">
                <h2><Cpu size={20} className="step-icon" /> Step 2: Configure Batch Parameters</h2>
                <p>Register stock counts, tracking source, and adjust shelf health metrics.</p>
              </div>

              <div className="form-group">
                <label>Selected Variety</label>
                <div className="selected-variety-pill" style={{ '--pill-color': selectedCategory.color }}>
                  <span className="selected-emoji">{selectedCategory.icon}</span>
                  <span>{selectedCategory.name} ({selectedCategory.code})</span>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label htmlFor="quantity">Stock Quantity (Units)</label>
                  <input 
                    type="number" 
                    id="quantity" 
                    min="1" 
                    max="10000"
                    value={quantity} 
                    onChange={(e) => setQuantity(e.target.value)} 
                  />
                  <input 
                    type="range" 
                    min="10" 
                    max="2000" 
                    step="10"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="supplier">Supplier / Grower Hub</label>
                <input 
                  type="text" 
                  id="supplier" 
                  placeholder="e.g. Tooti Fresh Organic, Valley Orchards"
                  value={supplier} 
                  onChange={(e) => setSupplier(e.target.value)} 
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label htmlFor="quality">Freshness & Quality Check (1 - 5 Stars)</label>
                  <div className="star-slider-container">
                    <input 
                      type="range" 
                      id="quality" 
                      min="1" 
                      max="5" 
                      value={quality}
                      onChange={(e) => setQuality(e.target.value)}
                    />
                    <div className="star-indicator">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span 
                          key={i} 
                          className={`star-char ${i < quality ? 'filled' : 'empty'}`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="quality-rating-text">({quality}.0 / 5.0)</span>
                    </div>
                  </div>
                </div>

                <div className="form-group flex-1">
                  <label htmlFor="shelf">Shelf Expiry Adjuster (Days)</label>
                  <input 
                    type="number" 
                    id="shelf" 
                    min="1"
                    value={customShelfLife} 
                    onChange={(e) => setCustomShelfLife(parseInt(e.target.value) || 0)} 
                  />
                  <p className="shelf-date-hint">Will expire on: {getExpiryDate(customShelfLife || selectedCategory.baseShelfLife)}</p>
                </div>
              </div>

              <div className="form-actions-row">
                <button className="btn-secondary" onClick={() => setStep(1)}>
                  <ArrowLeft size={16} />
                  <span>Back to Selection</span>
                </button>
                <button className="btn-primary" onClick={handleGenerateID} disabled={isScanning}>
                  <Sparkles size={16} />
                  <span>Generate Fruit ID</span>
                </button>
              </div>
            </div>

            <div className="live-preview-panel glass-panel">
              <h3>Real-time Payload Blueprint</h3>
              <p>Live generation schema ready to commit</p>
              
              <div className="blueprint-card">
                <div className="blueprint-row">
                  <span>ROOT TYPE</span>
                  <strong>{selectedCategory.name.toUpperCase()}</strong>
                </div>
                <div className="blueprint-row">
                  <span>QUANTITY</span>
                  <strong>{quantity} Units</strong>
                </div>
                <div className="blueprint-row">
                  <span>EXPIRY CALCULATION</span>
                  <strong>{customShelfLife || selectedCategory.baseShelfLife} Days</strong>
                </div>
                <div className="blueprint-row">
                  <span>SUPPLIER HUB</span>
                  <strong>{supplier || 'Global Fresh Organic'}</strong>
                </div>
                <div className="blueprint-row">
                  <span>HEALTH INDEX</span>
                  <strong style={{ color: quality >= 4 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                    {quality >= 4 ? 'PREMIUM FRESH' : 'STANDARD'}
                  </strong>
                </div>
              </div>

              <div className="preview-barcode-placeholder">
                <div className="visual-barcode-lines">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="barcode-bar" 
                      style={{ width: `${(i % 3 === 0 ? 3 : i % 2 === 0 ? 1 : 2)}px` }}
                    ></div>
                  ))}
                </div>
                <span>CREDENTIAL PASSPORT BLOCK</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SCANNING MODAL */}
      {isScanning && (
        <div className="scanning-overlay">
          <div className="scanning-modal">
            <div className="scanner-spinner"></div>
            <h2>Processing Batch Details</h2>
            <p className="scanner-feedback">Generating secure asset tracking ID for {selectedCategory.name}...</p>
          </div>
        </div>
      )}

      {/* STEP 3: PASSPORT CARD AND PRINT CONFIRM */}
      {step === 3 && generatedItem && (
        <section className="wizard-step-section passport-section">
          <div className="step-title-row text-center">
            <h2><FileCheck size={24} className="step-icon text-glow" /> Fruit ID Successfully Minted</h2>
            <p>Your unique tracer passport is ready. Confirm details to inject this batch into system records.</p>
          </div>

          <div className="passport-wrapper">
            {/* The actual dynamic glass card passport */}
            <div className="passport-card-glass" style={{ '--fruit-accent': selectedCategory.color }}>
              <div className="passport-card-glow"></div>
              <div className="passport-header">
                <div className="passport-badge">
                  <span>FRUITS CREATION PORTAL</span>
                </div>
                <span className="passport-logo">TF</span>
              </div>

              <div className="passport-main">
                <div className="passport-graphic">
                  <div className="passport-emoji-frame" style={{ filter: `drop-shadow(0 0 15px ${selectedCategory.color})` }}>
                    {selectedCategory.icon}
                  </div>
                  <span className="passport-badge-sub" style={{ backgroundColor: selectedCategory.color + '22', color: selectedCategory.color }}>
                    {selectedCategory.name.toUpperCase()}
                  </span>
                </div>

                <div className="passport-info-grid">
                  <div className="info-cell">
                    <span>UNIQUE GENERATED ID</span>
                    <div className="info-id-row">
                      <code className="passport-id-code">{generatedItem.id}</code>
                      <button className="copy-btn" onClick={handleCopyToClipboard} title="Copy Unique ID">
                        {copied ? <Check size={14} className="text-ok" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="info-sub-grid">
                    <div className="info-cell">
                      <span>BATCH VOLUME</span>
                      <strong>{generatedItem.quantity} UNITS</strong>
                    </div>
                    <div className="info-cell">
                      <span>SUPPLIER ORIGIN</span>
                      <strong>{generatedItem.supplier}</strong>
                    </div>
                    <div className="info-cell">
                      <span>FRESHNESS CHECKS</span>
                      <strong>{generatedItem.quality}.0 / 5.0 RATING</strong>
                    </div>
                    <div className="info-cell">
                      <span>CALCULATED EXPIRY</span>
                      <strong>{generatedItem.expiryDate}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Genuine visual barcodes */}
              <div className="passport-footer">
                <div className="barcode-layout">
                  <div className="barcode-beams">
                    {generatedItem.barCodePattern.map((width, idx) => (
                      <div 
                        key={idx} 
                        className="barcode-beam" 
                        style={{ width: `${width}px`, opacity: idx % 6 === 0 ? 0.3 : 1 }}
                      ></div>
                    ))}
                  </div>
                  <span className="barcode-subtitle">TRACER CORE KEY PROCESSED</span>
                </div>
              </div>
            </div>
          </div>

          <div className="form-actions-row justify-center mt-30">
            <button className="btn-secondary" onClick={() => setStep(2)}>
              <ArrowLeft size={16} />
              <span>Modify Parameters</span>
            </button>
            <button className="btn-primary" onClick={handleConfirmAndAdd}>
              <span>Commit & Add to Inventory</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>
      )}

      {/* STEP 4: SUCCESS PORTAL */}
      {step === 4 && (
        <section className="wizard-step-section success-section text-center animate-fade-in">
          <div className="success-particles">
            <div className="particle color1"></div>
            <div className="particle color2"></div>
            <div className="particle color3"></div>
          </div>
          
          <div className="success-icon-box float-effect">
            <FileCheck size={48} className="success-check-icon" />
          </div>

          <h2 className="success-headline">Batch Committed Successfully</h2>
          <p className="success-message">
            Unique fruit tracer passport has been verified and registered. The credentials are now active under the directory.
          </p>

          <div className="success-actions-row">
            <button className="btn-secondary" onClick={() => { setSelectedCategory(null); setStep(1); setSupplier(''); setQuantity(100); }}>
              <span>Provision Another Batch</span>
            </button>
            <button className="btn-primary" onClick={() => navigate('/inventory')}>
              <span>View Inventory Directory</span>
            </button>
          </div>
        </section>
      )}

      {/* DYNAMIC MODAL FOR REGISTERING CUSTOM FRUIT TYPES */}
      {isModalOpen && (
        <div className="modal-overlay">
          <form className="modal-content glass-panel animate-fade-in" onSubmit={handleCustomCategorySubmit}>
            <div className="modal-header">
              <h3>Create Custom Fruit Category</h3>
              <button type="button" className="close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label htmlFor="new-name">Fruit Name</label>
                <input 
                  type="text" 
                  id="new-name" 
                  required
                  placeholder="e.g. Dragon Fruit, Passion Fruit"
                  value={newCatName}
                  onChange={(e) => {
                    setNewCatName(e.target.value);
                    // Autofill short code
                    if (!newCatCode || newCatCode.length <= 3) {
                      setNewCatCode(e.target.value.substring(0, 3).toUpperCase());
                    }
                  }}
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label htmlFor="new-code">Tracer Category Code (3 chars)</label>
                  <input 
                    type="text" 
                    id="new-code" 
                    required
                    maxLength="3"
                    placeholder="e.g. DGN, PSS"
                    value={newCatCode}
                    onChange={(e) => setNewCatCode(e.target.value.toUpperCase())}
                  />
                </div>
                <div className="form-group flex-1">
                  <label htmlFor="new-shelf">Base Shelf Life (Days)</label>
                  <input 
                    type="number" 
                    id="new-shelf" 
                    required
                    min="1"
                    value={newCatShelf}
                    onChange={(e) => setNewCatShelf(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Glow Highlight Color</label>
                <div className="color-selectors-grid">
                  {['#ff6b4a', '#a855f7', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#eab308'].map((color) => (
                    <div 
                      key={color} 
                      className={`color-selector-dot ${newCatColor === color ? 'selected' : ''}`}
                      style={{ backgroundColor: color }}
                      onClick={() => setNewCatColor(color)}
                    ></div>
                  ))}
                  <input 
                    type="color" 
                    value={newCatColor} 
                    onChange={(e) => setNewCatColor(e.target.value)} 
                    className="custom-color-picker"
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Add Variety</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
