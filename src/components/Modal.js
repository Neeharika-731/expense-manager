import React from 'react';
import { X } from 'lucide-react';
import { iconBtn } from '../utils/constants';

export default function Modal({ children, onClose }) {
  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: 16 }}
      onClick={onClose}
    >
      <div
        style={{ background: '#fff', borderRadius: 12, padding: 20, maxWidth: 400, width: '100%', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} style={{ ...iconBtn, float: 'right' }} aria-label="Close"><X size={16} /></button>
        <div style={{ clear: 'both' }} />
        {children}
      </div>
    </div>
  );
}