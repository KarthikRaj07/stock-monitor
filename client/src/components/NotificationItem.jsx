import React from 'react';

export default function NotificationItem({ n, onMarkRead, onDismiss }) {
  return (
    <div className={`notification ${n.type === 'out-of-stock' ? 'out' : 'low'}`}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <div style={{fontWeight:700}}>{n.title}</div>
          <div className="small">{new Date(n.createdAt).toLocaleString()}</div>
        </div>
        <div style={{display:'flex',gap:8}}>
          {!n.read && <button onClick={() => onMarkRead(n.id)}>Mark Read</button>}
          <button onClick={() => onDismiss(n.id)}>Dismiss</button>
        </div>
      </div>
      <div style={{marginTop:8}}>{n.message}</div>
    </div>
  );
}
