import React from 'react';

export default function HeaderStats({ stocks }) {
  const totalItems = stocks.length;
  const lowStockCount = stocks.filter(s => s.quantity <= s.lowThreshold && s.quantity > 0).length;
  const outOfStockCount = stocks.filter(s => s.quantity === 0).length;
  const highPref = stocks.filter(s => (s.preferredScore ?? 0) >= 66).length;

  return (
    <div className="stats-row">
      <div className="stat-card">
        <div className="small">Total Items</div>
        <div style={{fontSize:24,fontWeight:700}}>{totalItems}</div>
      </div>
      <div className="stat-card">
        <div className="small">Low Stock</div>
        <div style={{fontSize:24,fontWeight:700,color: lowStockCount>0 ? 'var(--warn)' : 'inherit'}}>{lowStockCount}</div>
      </div>
      <div className="stat-card">
        <div className="small">Out of Stock</div>
        <div style={{fontSize:24,fontWeight:700,color: outOfStockCount>0 ? 'var(--danger)' : 'inherit'}}>{outOfStockCount}</div>
      </div>
      <div className="stat-card">
        <div className="small">High Preference</div>
        <div style={{fontSize:24,fontWeight:700,color: 'var(--success)'}}>{highPref}</div>
      </div>
    </div>
  );
}
