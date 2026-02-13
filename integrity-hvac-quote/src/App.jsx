import { useQuoteCalculator } from './hooks/useQuoteCalculator';
import { TONNAGE_PRICING, DEFAULT_LABOR_RATE } from './pricingData';
import './App.css';

function App() {
  const {
    tonnage,
    setTonnage,
    equipmentCost,
    setEquipmentCost,
    laborRate,
    setLaborRate,
    ductCost,
    setDuctCost,
    materialsCost,
    setMaterialsCost,
    margin,
    setMargin,
    includeWarranty,
    setIncludeWarranty,
    warrantyCost,
    setWarrantyCost,
    breakdown
  } = useQuoteCalculator();

  const handleTonnageChange = (e) => {
    const newTonnage = e.target.value;
    setTonnage(newTonnage);
    // Reset equipment cost to min of new range when tonnage changes
    setEquipmentCost(TONNAGE_PRICING[newTonnage].min);
  };

  const currentPricing = TONNAGE_PRICING[tonnage];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Integrity HVAC</h1>
        <p className="subtitle">Premium Quote Builder</p>
      </header>

      <div className="quote-builder">
        {/* Input Section */}
        <section className="card input-section">
          <h2>Quote Details</h2>

          <div className="form-group">
            <label htmlFor="tonnage">Equipment Tonnage</label>
            <div className="input-wrapper">
              <select
                id="tonnage"
                value={tonnage}
                onChange={handleTonnageChange}
                className="no-icon"
              >
                {Object.keys(TONNAGE_PRICING).map((t) => (
                  <option key={t} value={t}>{t} Ton Unit</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="equipmentCost">Equipment Cost</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                id="equipmentCost"
                type="number"
                value={equipmentCost}
                onChange={(e) => setEquipmentCost(e.target.value)}
                min={currentPricing.min}
              />
            </div>
            <div className="range-display">
              <span>Min: {formatCurrency(currentPricing.min)}</span>
              <span>Max: {formatCurrency(currentPricing.max)}</span>
            </div>
            <input
              type="range"
              min={currentPricing.min}
              max={currentPricing.max}
              value={equipmentCost}
              onChange={(e) => setEquipmentCost(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="laborRate">Labor Rate ($/hr)</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                id="laborRate"
                type="number"
                value={laborRate}
                onChange={(e) => setLaborRate(e.target.value)}
              />
            </div>
          </div>

          {/* Warranty / Service Contract */}
          <div className="form-group">
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
              <input
                id="includeWarranty"
                type="checkbox"
                checked={includeWarranty}
                onChange={(e) => setIncludeWarranty(e.target.checked)}
                style={{ width: 'auto', marginRight: '0.5rem', height: '1.25rem', width: '1.25rem' }}
              />
              <label htmlFor="includeWarranty" style={{ marginBottom: 0 }}>Include Warranty / Service Contract?</label>
            </div>

            {includeWarranty && (
              <div className="input-wrapper" style={{ marginTop: '0.5rem', marginLeft: '1.75rem' }}>
                <label htmlFor="warrantyCost" style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>Estimated Labor Cost</label>
                <div className="input-wrapper">
                  <span className="currency-symbol">$</span>
                  <input
                    id="warrantyCost"
                    type="number"
                    value={warrantyCost}
                    onChange={(e) => setWarrantyCost(e.target.value)}
                    placeholder="0.00"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="ductCost">Duct Work Cost</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                id="ductCost"
                type="number"
                value={ductCost}
                onChange={(e) => setDuctCost(e.target.value)}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="materialsCost">Additional Direct Materials</label>
            <div className="input-wrapper">
              <span className="currency-symbol">$</span>
              <input
                id="materialsCost"
                type="number"
                value={materialsCost}
                onChange={(e) => setMaterialsCost(e.target.value)}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="form-group total-section-input" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem' }}>
            <label htmlFor="margin">Profit Margin (%)</label>
            <div className="input-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <input
                id="margin"
                type="number"
                value={margin}
                onChange={(e) => setMargin(e.target.value)}
                min="0"
                max="99"
                style={{ width: '100px' }}
              />
              <span style={{ color: 'var(--color-text-light)' }}>Target: 36%</span>
            </div>
          </div>

        </section>

        {/* Display Section */}
        <section className="card display-section">
          <h2>Quote Summary</h2>

          <div className="summary-row">
            <span className="summary-label">Equipment ({tonnage} Ton)</span>
            <span className="summary-value">{formatCurrency(breakdown.totalCost - breakdown.laborCost - breakdown.serviceLaborCost - parseFloat(ductCost) - parseFloat(materialsCost))} [Cost: {formatCurrency(equipmentCost)}]</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Direct Labor ({breakdown.laborHours} hrs)</span>
            <span className="summary-value">{formatCurrency(breakdown.laborCost)}</span>
          </div>

          {includeWarranty && (
            <div className="summary-row">
              <span className="summary-label">Warranty Labor Limit</span>
              <span className="summary-value">{formatCurrency(breakdown.serviceLaborCost)}</span>
            </div>
          )}

          <div className="summary-row">
            <span className="summary-label">Duct Work</span>
            <span className="summary-value">{formatCurrency(ductCost)}</span>
          </div>

          <div className="summary-row">
            <span className="summary-label">Materials</span>
            <span className="summary-value">{formatCurrency(materialsCost)}</span>
          </div>

          <div className="total-section">
            <div className="total-row" style={{ fontSize: '1rem', color: 'var(--color-text-light)' }}>
              <span>Total Cost</span>
              <span>{formatCurrency(breakdown.totalCost)}</span>
            </div>
            <div className="total-row">
              <span className="total-label">Final Quote Price</span>
              <span className="total-price">{formatCurrency(breakdown.salePrice)}</span>
            </div>
            <div className="profit-row">
              <span>Estimated Gross Profit</span>
              <span>{formatCurrency(breakdown.grossProfit)} <span className="badge">{margin}% Margin</span></span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
