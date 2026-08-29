import React, { useState, useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, AlertTriangle, TrendingUp, TrendingDown, Wallet, DollarSign } from 'lucide-react';

import { CATEGORIES, CATEGORY_COLORS, seedExpenses, btnPrimary, btnSecondary } from './utils/constants';
import { todayStr, monthKey, formatMoney, formatMonthLabel } from './utils/helpers';

import StatCard from './components/StatCard';
import { ChartCard, EmptyChart } from './components/ChartCard';
import ExpenseForm from './components/ExpenseForm';
import BudgetModal from './components/BudgetModal';
import TransactionList from './components/TransactionList';

export default function App() {
  const [expenses, setExpenses] = useState(seedExpenses);
  const [monthlyBudget, setMonthlyBudget] = useState(15000);
  const [monthlyIncome, setMonthlyIncome] = useState(20000);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterMonth, setFilterMonth] = useState('All');
  const [showBudgetEdit, setShowBudgetEdit] = useState(false);

  const [form, setForm] = useState({ title: '', amount: '', category: 'Food', date: todayStr(), note: '' });
  const [formError, setFormError] = useState('');
  const [tempBudget, setTempBudget] = useState({ budget: monthlyBudget, income: monthlyIncome });

  const currentMonth = monthKey(todayStr());

  const currentMonthExpenses = useMemo(
    () => expenses.filter(e => monthKey(e.date) === currentMonth),
    [expenses, currentMonth]
  );

  const totalSpentThisMonth = useMemo(
    () => currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0),
    [currentMonthExpenses]
  );

  const remainingBudget = monthlyBudget - totalSpentThisMonth;
  const remainingBalance = monthlyIncome - totalSpentThisMonth;
  const budgetPercentUsed = monthlyBudget > 0 ? (totalSpentThisMonth / monthlyBudget) * 100 : 0;

  const categoryBreakdown = useMemo(() => {
    const map = {};
    currentMonthExpenses.forEach(e => { map[e.category] = (map[e.category] || 0) + e.amount; });
    return CATEGORIES
      .map(cat => ({ name: cat, value: map[cat] || 0 }))
      .filter(c => c.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [currentMonthExpenses]);

  const monthlySpendingTrend = useMemo(() => {
    const map = {};
    expenses.forEach(e => { const key = monthKey(e.date); map[key] = (map[key] || 0) + e.amount; });
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, total]) => ({ month: formatMonthLabel(key), total }));
  }, [expenses]);

  const availableMonths = useMemo(() => {
    const set = new Set(expenses.map(e => monthKey(e.date)));
    return Array.from(set).sort().reverse();
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    return expenses
      .filter(e => filterCategory === 'All' || e.category === filterCategory)
      .filter(e => filterMonth === 'All' || monthKey(e.date) === filterMonth)
      .filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()) || e.note.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [expenses, filterCategory, filterMonth, searchTerm]);

  const topCategory = categoryBreakdown[0];

  const resetForm = () => {
    setForm({ title: '', amount: '', category: 'Food', date: todayStr(), note: '' });
    setFormError('');
    setEditingId(null);
  };

  const openAddForm = () => { resetForm(); setShowForm(true); };

  const openEditForm = (expense) => {
    setForm({ title: expense.title, amount: String(expense.amount), category: expense.category, date: expense.date, note: expense.note });
    setEditingId(expense.id);
    setFormError('');
    setShowForm(true);
  };

  const handleSubmit = () => {
    if (!form.title.trim()) { setFormError('Enter a title for this expense'); return; }
    const amt = parseFloat(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) { setFormError('Enter a valid amount greater than 0'); return; }
    if (!form.date) { setFormError('Select a date'); return; }

    if (editingId) {
      setExpenses(prev => prev.map(e => e.id === editingId ? { ...e, ...form, amount: amt } : e));
    } else {
      setExpenses(prev => [...prev, { id: Date.now(), ...form, amount: amt }]);
    }
    setShowForm(false);
    resetForm();
  };

  const deleteExpense = (id) => setExpenses(prev => prev.filter(e => e.id !== id));

  const saveBudget = () => {
    setMonthlyBudget(parseFloat(tempBudget.budget) || 0);
    setMonthlyIncome(parseFloat(tempBudget.income) || 0);
    setShowBudgetEdit(false);
  };

  const budgetStatus = budgetPercentUsed >= 100 ? 'over' : budgetPercentUsed >= 80 ? 'warning' : 'ok';

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', background: '#F7F6F2', minHeight: '100vh', padding: '24px 16px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, color: '#1a1a1a' }}>Expense & Budget Manager</h1>
            <p style={{ fontSize: 13, color: '#6b6b68', margin: '4px 0 0' }}>Personal finance dashboard</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => { setTempBudget({ budget: monthlyBudget, income: monthlyIncome }); setShowBudgetEdit(true); }} style={btnSecondary}>
              <Wallet size={16} /> Set budget
            </button>
            <button onClick={openAddForm} style={btnPrimary}>
              <Plus size={16} /> Add expense
            </button>
          </div>
        </div>

        {budgetStatus !== 'ok' && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 8, marginBottom: 16,
            background: budgetStatus === 'over' ? '#FCEBEB' : '#FAEEDA',
            color: budgetStatus === 'over' ? '#791F1F' : '#633806',
            fontSize: 13, fontWeight: 500
          }}>
            <AlertTriangle size={16} />
            {budgetStatus === 'over'
              ? `You've exceeded your monthly budget by ${formatMoney(totalSpentThisMonth - monthlyBudget)}.`
              : `You've used ${budgetPercentUsed.toFixed(0)}% of your monthly budget.`}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 20 }}>
          <StatCard icon={<DollarSign size={16} />} label="Monthly income" value={formatMoney(monthlyIncome)} />
          <StatCard icon={<TrendingDown size={16} />} label="Spent this month" value={formatMoney(totalSpentThisMonth)} />
          <StatCard icon={<Wallet size={16} />} label="Budget remaining" value={formatMoney(remainingBudget)} negative={remainingBudget < 0} />
          <StatCard icon={<TrendingUp size={16} />} label="Balance remaining" value={formatMoney(remainingBalance)} negative={remainingBalance < 0} />
        </div>

        <div style={{ background: '#fff', borderRadius: 12, border: '0.5px solid #e5e4de', padding: '16px 20px', marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#6b6b68', marginBottom: 8 }}>
            <span>Budget used this month</span>
            <span>{formatMoney(totalSpentThisMonth)} / {formatMoney(monthlyBudget)}</span>
          </div>
          <div style={{ height: 8, background: '#eeede8', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${Math.min(budgetPercentUsed, 100)}%`,
              background: budgetStatus === 'over' ? '#E24B4A' : budgetStatus === 'warning' ? '#EF9F27' : '#1D9E75',
              transition: 'width 0.3s'
            }} />
          </div>
          {topCategory && (
            <p style={{ fontSize: 12, color: '#898781', margin: '8px 0 0' }}>
              Highest category this month: <strong style={{ color: '#1a1a1a' }}>{topCategory.name}</strong> ({formatMoney(topCategory.value)})
            </p>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 12, marginBottom: 20 }}>
          <ChartCard title="Monthly spending trend">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={monthlySpendingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eeede8" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#898781' }} axisLine={{ stroke: '#e5e4de' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#898781' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip formatter={(v) => formatMoney(v)} contentStyle={{ fontSize: 12, borderRadius: 8, border: '0.5px solid #e5e4de' }} />
                <Line type="monotone" dataKey="total" stroke="#378ADD" strokeWidth={2} dot={{ r: 4, fill: '#378ADD' }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Spending by category (this month)">
            {categoryBreakdown.length === 0 ? (
              <EmptyChart text="No expenses recorded this month" />
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={categoryBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={2}>
                    {categoryBreakdown.map((entry) => <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => formatMoney(v)} contentStyle={{ fontSize: 12, borderRadius: 8, border: '0.5px solid #e5e4de' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8, justifyContent: 'center' }}>
              {categoryBreakdown.map(c => (
                <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#6b6b68' }}>
                  <span style={{ width: 8, height: 8, borderRadius: 2, background: CATEGORY_COLORS[c.name] }} />
                  {c.name}
                </div>
              ))}
            </div>
          </ChartCard>
        </div>

        <ChartCard title="Category-wise spending (bar)" fullWidth>
          {categoryBreakdown.length === 0 ? (
            <EmptyChart text="No expenses recorded this month" />
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={categoryBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eeede8" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#898781' }} axisLine={{ stroke: '#e5e4de' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#898781' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip formatter={(v) => formatMoney(v)} contentStyle={{ fontSize: 12, borderRadius: 8, border: '0.5px solid #e5e4de' }} />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {categoryBreakdown.map((entry) => <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        <TransactionList
          filteredExpenses={filteredExpenses}
          availableMonths={availableMonths}
          formatMoney={formatMoney}
          formatMonthLabel={formatMonthLabel}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          filterMonth={filterMonth}
          setFilterMonth={setFilterMonth}
          onEdit={openEditForm}
          onDelete={deleteExpense}
        />

      </div>

      {showForm && (
        <ExpenseForm
          form={form}
          setForm={setForm}
          formError={formError}
          editingId={editingId}
          onCancel={() => setShowForm(false)}
          onSubmit={handleSubmit}
        />
      )}

      {showBudgetEdit && (
        <BudgetModal
          tempBudget={tempBudget}
          setTempBudget={setTempBudget}
          onCancel={() => setShowBudgetEdit(false)}
          onSave={saveBudget}
        />
      )}
    </div>
  );
}