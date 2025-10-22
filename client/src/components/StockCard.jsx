import React from 'react';

export default function StockCard({ item, onChangeQty }) {
  const status = item.quantity === 0 ? 'Out of Stock' : item.quantity <= item.lowThreshold ? 'Low Stock' : 'In Stock';
  const statusClass = item.quantity === 0 ? 'badge-status' : item.quantity <= item.lowThreshold ? 'badge-status' : 'badge-status';

  return (
    <div className="stock-card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div className="title">{item.name}</div>
          <div className="muted">{item.category}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className={statusClass} style={{
            background: item.quantity === 0 ? 'rgba(255,99,132,0.12)' : item.quantity <= item.lowThreshold ? 'rgba(250,204,21,0.12)' : 'rgba(16,185,129,0.06)',
            padding:'6px 10px',
            borderRadius:8,
            fontWeight:700
          }}>{status}</div>
        </div>
      </div>

      <div className="kv">
        <div>
          <div className="small">Current Stocks</div>
          <div style={{fontWeight:700,fontSize:18}}>{item.quantity} units</div>
        </div>
        <div>
          <div className="small">Weekly Sales</div>
          <div style={{fontWeight:700,fontSize:18}}>{item.weeklySales ?? 0}</div>
        </div>
      </div>

      <div style={{marginTop:12, display:'flex', gap:8}}>
        <button onClick={() => onChangeQty(item.id, Math.max(0, item.quantity - 1))}>-1</button>
        <button onClick={() => onChangeQty(item.id, item.quantity + 1)}>+1</button>
        <button onClick={() => onChangeQty(item.id, 0)}>Set to 0</button>
      </div>
    </div>
  );
}
