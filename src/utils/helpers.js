export const todayStr = () => new Date().toISOString().split('T')[0];

export const monthKey = (dateStr) => dateStr.slice(0, 7);

export const formatMoney = (n) => `₹${Math.abs(n).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

export const formatMonthLabel = (key) => {
  const [y, m] = key.split('-');
  return new Date(y, m - 1).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
};