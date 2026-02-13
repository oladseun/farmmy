import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

interface FinancialRecord {
    id: string;
    type: 'INCOME' | 'EXPENSE';
    amount: number;
    category: string;
    date: string;
    description?: string;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const CATEGORIES = {
    INCOME: ['Sales - Livestock', 'Sales - Crops', 'Sales - Eggs', 'Services', 'Grants', 'Other'],
    EXPENSE: ['Feed', 'Medication', 'Labor', 'Maintenance', 'Utilities', 'Equipment', 'Seeds', 'Other']
};

const Financials = () => {
    const { token } = useAuth();
    const [records, setRecords] = useState<FinancialRecord[]>([]);
    const [summary, setSummary] = useState({ totalIncome: 0, totalExpenses: 0, netProfit: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [filter, setFilter] = useState<'ALL' | 'INCOME' | 'EXPENSE'>('ALL');

    // Form state
    const [form, setForm] = useState({
        type: 'EXPENSE' as 'INCOME' | 'EXPENSE',
        amount: '',
        category: CATEGORIES.EXPENSE[0],
        date: new Date().toISOString().split('T')[0],
        description: ''
    });

    useEffect(() => { fetchRecords(); }, []);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API}/financials`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to fetch records');
            const data = await res.json();
            setRecords(data.records);
            setSummary(data.summary);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API}/financials`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    ...form,
                    amount: parseFloat(form.amount),
                    date: new Date(form.date).toISOString(),
                }),
            });

            if (!res.ok) throw new Error('Failed to save record');

            await fetchRecords();
            setShowForm(false);
            setForm({
                type: 'EXPENSE',
                amount: '',
                category: CATEGORIES.EXPENSE[0],
                date: new Date().toISOString().split('T')[0],
                description: ''
            });
        } catch (err: any) {
            setError(err.message);
        }
    };

    const deleteRecord = async (id: string) => {
        if (!confirm('Delete this transaction?')) return;
        try {
            await fetch(`${API}/financials/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchRecords();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const filtered = filter === 'ALL' ? records : records.filter(r => r.type === filter);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
    };

    return (
        <div className="space-y-5">
            {/* ═══════ HEADER ═══════ */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-sm bg-accent/10 border border-accent/30 flex items-center justify-center">
                            <span className="text-lg">₦</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-white uppercase tracking-wider">
                                Financial Overview
                            </h1>
                            <p className="mono-label mt-0.5">CASH FLOW & PROFITABILITY</p>
                        </div>
                    </div>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-accent flex items-center gap-2"
                >
                    {showForm ? 'Cancel Entry' : '+ New Transaction'}
                </button>
            </div>

            {/* ═══════ STATS ═══════ */}
            <div className="grid grid-cols-3 gap-4">
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Total Income</span>
                    <div className="mt-2">
                        <span className="text-2xl font-bold text-green-400 font-tech">
                            {formatCurrency(summary.totalIncome)}
                        </span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Total Expenses</span>
                    <div className="mt-2">
                        <span className="text-2xl font-bold text-red-400 font-tech">
                            {formatCurrency(summary.totalExpenses)}
                        </span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Net Profit</span>
                    <div className="mt-2">
                        <span className={`text-2xl font-bold font-tech ${summary.netProfit >= 0 ? 'text-accent' : 'text-red-500'}`}>
                            {formatCurrency(summary.netProfit)}
                        </span>
                    </div>
                </div>
            </div>

            {/* ═══════ INLINE FORM ═══════ */}
            {showForm && (
                <div className="tech-card border-none bg-dark-600/40">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">New Transaction Entry</span>
                    </div>
                    <form onSubmit={handleSubmit} className="grid grid-cols-6 gap-3 items-end">
                        <div className="col-span-1">
                            <label className="mono-label text-[9px] block mb-1">Type</label>
                            <select
                                className="input-tech text-xs py-1.5"
                                value={form.type}
                                onChange={e => setForm({ ...form, type: e.target.value as any, category: CATEGORIES[e.target.value as 'INCOME' | 'EXPENSE'][0] })}
                            >
                                <option value="INCOME">Income</option>
                                <option value="EXPENSE">Expense</option>
                            </select>
                        </div>
                        <div className="col-span-1">
                            <label className="mono-label text-[9px] block mb-1">Date</label>
                            <input
                                type="date"
                                className="input-tech text-xs py-1.5"
                                value={form.date}
                                onChange={e => setForm({ ...form, date: e.target.value })}
                                required
                            />
                        </div>
                        <div className="col-span-1">
                            <label className="mono-label text-[9px] block mb-1">Amount (₦)</label>
                            <input
                                type="number"
                                step="0.01"
                                className="input-tech text-xs py-1.5"
                                value={form.amount}
                                onChange={e => setForm({ ...form, amount: e.target.value })}
                                placeholder="0.00"
                                required
                            />
                        </div>
                        <div className="col-span-1">
                            <label className="mono-label text-[9px] block mb-1">Category</label>
                            <select
                                className="input-tech text-xs py-1.5"
                                value={form.category}
                                onChange={e => setForm({ ...form, category: e.target.value })}
                            >
                                {CATEGORIES[form.type].map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-span-1">
                            <label className="mono-label text-[9px] block mb-1">Description</label>
                            <input
                                type="text"
                                className="input-tech text-xs py-1.5"
                                value={form.description}
                                onChange={e => setForm({ ...form, description: e.target.value })}
                                placeholder="Optional details..."
                            />
                        </div>
                        <div className="col-span-1">
                            <button type="submit" className="btn-accent w-full py-1.5 text-xs">
                                Save Record
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* ═══════ FILTER TABS ═══════ */}
            <div className="flex items-center gap-1 border-b border-dark-300/30 pb-px">
                {['ALL', 'INCOME', 'EXPENSE'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setFilter(tab as any)}
                        className={`px-3 py-2 font-mono text-[11px] uppercase tracking-wider border-b-2 transition-all ${filter === tab
                                ? 'border-accent text-accent'
                                : 'border-transparent text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* ═══════ ERROR ═══════ */}
            {error && (
                <div className="badge-red w-full justify-center py-2">
                    <span className="text-xs">⚠ {error}</span>
                    <button onClick={() => setError('')} className="ml-2 text-red-300 hover:text-white">✕</button>
                </div>
            )}

            {/* ═══════ TABLE ═══════ */}
            <div className="tech-card">
                <div className="grid grid-cols-[100px_1fr_120px_120px_100px_40px] gap-2 px-3 py-2 border-b border-dark-300/30">
                    {['Date', 'Description', 'Category', 'Amount', 'Type', ''].map(h => (
                        <span key={h} className="mono-label text-[10px]">{h}</span>
                    ))}
                </div>

                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                        <p className="mono-label mt-3">LOADING FINANCIAL DATA...</p>
                    </div>
                )}

                {!loading && filtered.length === 0 && (
                    <div className="text-center py-12 text-gray-500 text-sm">
                        No transactions found.
                    </div>
                )}

                {!loading && filtered.map((record, i) => (
                    <div
                        key={record.id}
                        className={`grid grid-cols-[100px_1fr_120px_120px_100px_40px] gap-2 px-3 py-2.5 items-center border-b border-dark-300/15 hover:bg-dark-600/30 transition-colors ${i % 2 === 0 ? '' : 'bg-dark-600/20'
                            }`}
                    >
                        <span className="font-mono text-[10px] text-gray-500">
                            {new Date(record.date).toLocaleDateString('en-GB')}
                        </span>
                        <span className="font-mono text-xs text-white truncate" title={record.description}>
                            {record.description || '-'}
                        </span>
                        <span className="font-mono text-[10px] text-gray-400 px-2 py-0.5 rounded-sm bg-dark-500/30 border border-dark-400 w-fit">
                            {record.category}
                        </span>
                        <span className={`font-mono text-xs font-bold ${record.type === 'INCOME' ? 'text-green-400' : 'text-red-400'}`}>
                            {record.type === 'INCOME' ? '+' : '-'}{formatCurrency(record.amount)}
                        </span>
                        <span className={`font-mono text-[9px] uppercase tracking-wider ${record.type === 'INCOME' ? 'text-green-400' : 'text-red-400'}`}>
                            {record.type}
                        </span>
                        <button onClick={() => deleteRecord(record.id)} className="text-gray-600 hover:text-red-400 transition-colors">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Financials;
