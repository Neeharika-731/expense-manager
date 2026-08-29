import React from 'react';

export function ChartCard({ title, children, fullWidth }) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '0.5px solid #e5e4de', padding: '16px 20px', gridColumn: fullWidth ? '1 / -1' : 'auto' }}>
      <h3 style={{ fontSize: 14, fontWeight: 600, margin: '0 0 12px', color: '#1a1a1a' }}>{title}</h3>
      {children}
    </div>
  );
}

export function EmptyChart({ text }) {
  return (
    <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#898781', fontSize: 13 }}>
      {text}
    </div>
  );
}