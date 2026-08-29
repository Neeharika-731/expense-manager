import React from 'react';

export default function StatCard({ icon, label, value, negative }) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '0.5px solid #e5e4de', padding: '14px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#898781', fontSize: 12, marginBottom: 6 }}>
        {icon} {label}
      </div>
      <p style={{ fontSize: 20, fontWeight: 600, margin: 0, color: negative ? '#E24B4A' : '#1a1a1a' }}>
        {negative ? '-' : ''}{value}
      </p>
    </div>
  );
}