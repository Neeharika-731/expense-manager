import React from 'react';
import { Check } from 'lucide-react';
import Modal from './Modal';
import FormField from './FormField';
import { btnPrimary, btnSecondary, inputStyle } from '../utils/constants';

export default function BudgetModal({ tempBudget, setTempBudget, onCancel, onSave }) {
  return (
    <Modal onClose={onCancel}>
      <h3 style={{ fontSize: 16, fontWeight: 600, margin: '0 0 16px' }}>Set monthly budget</h3>

      <FormField label="Monthly income (₹)">
        <input type="number" value={tempBudget.income} onChange={(e) => setTempBudget({ ...tempBudget, income: e.target.value })} style={inputStyle} />
      </FormField>
      <FormField label="Monthly budget (₹)">
        <input type="number" value={tempBudget.budget} onChange={(e) => setTempBudget({ ...tempBudget, budget: e.target.value })} style={inputStyle} />
      </FormField>

      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <button onClick={onCancel} style={{ ...btnSecondary, flex: 1, justifyContent: 'center' }}>Cancel</button>
        <button onClick={onSave} style={{ ...btnPrimary, flex: 1, justifyContent: 'center' }}>
          <Check size={16} /> Save
        </button>
      </div>
    </Modal>
  );
}