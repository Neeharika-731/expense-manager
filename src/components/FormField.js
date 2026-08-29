import React from 'react';

export default function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{ fontSize: 12, color: '#6b6b68', display: 'block', marginBottom: 4 }}>{label}</label>
      {children}
    </div>
  );
}