import React from 'react';
import { Search, Edit2, Trash2 } from 'lucide-react';
import { CATEGORIES, CATEGORY_COLORS, iconBtn, inputStyle } from '../utils/constants';

export default function TransactionList({
  filteredExpenses, availableMonths, formatMoney, formatMonthLabel,
  searchTerm, setSearchTerm, filterCategory, setFilterCategory,
  filterMonth, setFilterMonth, onEdit, onDelete
}) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '0.5px solid #e5e4de', padding: '16px 20px', marginTop: 20 }}>
      <h3 style={{ fontSize: 15, fontWeight: 600, margin: '0 0 12px' }}>Transaction history</h3>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
        <div style={{ position: 'relative', flex: '1 1 200px' }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: '#898781' }} />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search transactions..."
            style={{ ...inputStyle, paddingLeft: 32, width: '100%' }}
          />
        </div>
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} style={inputStyle}>
          <option value="All">All categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filterMonth} onChange={(e) => setFilterMonth(e.target.value)} style={inputStyle}>
          <option value="All">All months</option>
          {availableMonths.map(m => <option key={m} value={m}>{formatMonthLabel(m)}</option>)}
        </select>
      </div>

      {filteredExpenses.length === 0 ? (
        <p style={{ fontSize: 13, color: '#898781', textAlign: 'center', padding: '24px 0' }}>No transactions match your filters.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {filteredExpenses.map(e => (
            <div key={e.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: 8, border: '0.5px solid #eeede8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, background: CATEGORY_COLORS[e.category] }} />
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 500, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.title}</p>
                  <p style={{ fontSize: 11, color: '#898781', margin: '2px 0 0' }}>{e.category} · {e.date}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1a1a1a' }}>{formatMoney(e.amount)}</span>
                <button onClick={() => onEdit(e)} style={iconBtn} aria-label="Edit"><Edit2 size={14} /></button>
                <button onClick={() => onDelete(e.id)} style={iconBtn} aria-label="Delete"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}