import React from 'react';
import { Check } from 'lucide-react';
import Modal from './Modal';
import FormField from './FormField';
import { CATEGORIES, btnPrimary, btnSecondary, inputStyle } from '../utils/constants';

export default function ExpenseForm({ form, setForm, formError, editingId, onCancel, onSubmit }) {
  return (
    <Modal onClose={onCancel}>
      <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px' }}>{editingId ? 'Edit expense' : 'Add expense'}</h3>

      <FormField label="Title">
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Grocery shopping" style={inputStyle} />
      </FormField>
      <FormField label="Amount (₹)">
        <input type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="0" style={inputStyle} />
      </FormField>
      <FormField label="Category">
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} style={inputStyle}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </FormField>
      <FormField label="Date">
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} style={inputStyle} />
      </FormField>
      <FormField label="Note (optional)">
        <input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Add a note" style={inputStyle} />
      </FormField>

      {formError && <p style={{ color: '#E24B4A', fontSize: 12, margin: '4px 0 12px' }}>{formError}</p>}

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button onClick={onCancel} style={{ ...btnSecondary, flex: 1, justifyContent: 'center' }}>Cancel</button>
        <button onClick={onSubmit} style={{ ...btnPrimary, flex: 1, justifyContent: 'center' }}>
          <Check size={16} /> {editingId ? 'Save changes' : 'Add expense'}
        </button>
      </div>
    </Modal>
  );
}