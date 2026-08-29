export const CATEGORIES = ['Food', 'Travel', 'Education', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other'];

export const CATEGORY_COLORS = {
  Food: '#D85A30', Travel: '#378ADD', Education: '#7F77DD', Shopping: '#D4537E',
  Bills: '#BA7517', Entertainment: '#1D9E75', Health: '#639922', Other: '#888780'
};

export const seedExpenses = [
  { id: 1, title: 'Grocery shopping', amount: 1200, category: 'Food', date: '2026-08-03', note: 'Weekly groceries' },
  { id: 2, title: 'Bus pass', amount: 500, category: 'Travel', date: '2026-08-05', note: '' },
  { id: 3, title: 'Course materials', amount: 800, category: 'Education', date: '2026-08-07', note: 'DSA course' },
  { id: 4, title: 'New headphones', amount: 1500, category: 'Shopping', date: '2026-08-10', note: '' },
  { id: 5, title: 'Electricity bill', amount: 900, category: 'Bills', date: '2026-08-12', note: '' },
  { id: 6, title: 'Movie night', amount: 400, category: 'Entertainment', date: '2026-08-15', note: '' },
  { id: 7, title: 'Restaurant dinner', amount: 650, category: 'Food', date: '2026-08-18', note: '' },
  { id: 8, title: 'Train ticket', amount: 350, category: 'Travel', date: '2026-08-20', note: 'Weekend trip' },
  { id: 9, title: 'Gym membership', amount: 1000, category: 'Health', date: '2026-08-22', note: '' },
  { id: 10, title: 'Notebook & stationery', amount: 250, category: 'Education', date: '2026-08-25', note: '' },
  { id: 11, title: 'Groceries', amount: 1100, category: 'Food', date: '2026-07-04', note: '' },
  { id: 12, title: 'Cab fare', amount: 300, category: 'Travel', date: '2026-07-10', note: '' },
  { id: 13, title: 'Shoes', amount: 2000, category: 'Shopping', date: '2026-07-15', note: '' },
  { id: 14, title: 'Internet bill', amount: 800, category: 'Bills', date: '2026-07-18', note: '' },
];

export const btnPrimary = { display: 'flex', alignItems: 'center', gap: 6, background: '#1a1a1a', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer' };
export const btnSecondary = { display: 'flex', alignItems: 'center', gap: 6, background: '#fff', color: '#1a1a1a', border: '0.5px solid #d3d1c7', borderRadius: 8, padding: '9px 14px', fontSize: 13, fontWeight: 500, cursor: 'pointer' };
export const iconBtn = { background: 'none', border: 'none', cursor: 'pointer', color: '#898781', padding: 4, display: 'flex' };
export const inputStyle = { width: '100%', padding: '9px 10px', borderRadius: 8, border: '0.5px solid #d3d1c7', fontSize: 13, boxSizing: 'border-box' };