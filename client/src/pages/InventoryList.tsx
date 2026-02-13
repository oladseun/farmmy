import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface InventoryItem {
    id: string;
    name: string;
    category: string;
    quantity: number;
    unit: string;
    status: string;
    createdAt: string;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const statusStyles: Record<string, { dot: string; text: string }> = {
    'In Stock': { dot: 'status-dot-online', text: 'text-green-400' },
    'Low Stock': { dot: 'status-dot-warning', text: 'text-yellow-400' },
    'Out of Stock': { dot: 'status-dot-error', text: 'text-red-400' },
};

const categoryColors: Record<string, string> = {
    Feed: 'text-accent',
    Seeds: 'text-blue-400',
    Chemicals: 'text-purple-400',
    Supplies: 'text-amber-400',
    Equipment: 'text-cyan-400',
    Medication: 'text-pink-400',
};

const InventoryList = () => {
    const { token } = useAuth();
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState<string>('ALL');

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API}/inventory`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to fetch inventory');
            const data = await res.json();
            setItems(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteItem = async (id: string) => {
        if (!confirm('CONFIRM: Remove this inventory item?')) return;
        try {
            const res = await fetch(`${API}/inventory/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to delete');
            setItems(items.filter(i => i.id !== id));
        } catch (err: any) {
            setError(err.message);
        }
    };

    // Derive unique categories from items
    const categories = ['ALL', ...Array.from(new Set(items.map(i => i.category)))];
    const filtered = filter === 'ALL' ? items : items.filter(i => i.category === filter);

    // Stats
    const totalItems = items.length;
    const lowStockCount = items.filter(i => i.status === 'Low Stock').length;
    const outOfStockCount = items.filter(i => i.status === 'Out of Stock').length;
    const totalUnits = items.reduce((s, i) => s + i.quantity, 0);
    const uniqueCategories = new Set(items.map(i => i.category)).size;

    return (
        <div className="space-y-5">
            {/* ═══════ HEADER BAR ═══════ */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <h1 className="text-xl font-bold text-white uppercase tracking-wider">
                            Inventory Management
                        </h1>
                    </div>
                    <p className="mono-label mt-1">SUPPLY CHAIN TRACKING & MONITORING SYSTEM</p>
                </div>
                <Link to="/inventory/new" className="btn-accent flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    Register New Item
                </Link>
            </div>

            {/* ═══════ STAT CARDS ═══════ */}
            <div className="grid grid-cols-4 gap-4">
                <div className="stat-card">
                    <span className="mono-label">Total Items</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-3xl font-bold text-white font-tech tracking-tight">
                            {totalItems}
                        </span>
                        <span className="mono-label text-gray-500">REG</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label">Total Units</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-3xl font-bold text-accent font-tech tracking-tight">
                            {totalUnits.toLocaleString()}
                        </span>
                        <span className="mono-label text-gray-500">QTY</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label">Low Stock</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className={`text-3xl font-bold font-tech tracking-tight ${lowStockCount > 0 ? 'text-yellow-400' : 'text-accent'}`}>
                            {lowStockCount}
                        </span>
                        <span className="mono-label text-gray-500">ALERT</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label">Categories</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-3xl font-bold text-white font-tech tracking-tight">
                            {uniqueCategories}
                        </span>
                        <span className="mono-label text-gray-500">GRP</span>
                    </div>
                </div>
            </div>

            {/* ═══════ FILTER TABS + TABLE ═══════ */}
            <div className="tech-card">
                {/* Filter Tabs */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1 flex-wrap">
                        {categories.map(c => (
                            <button
                                key={c}
                                onClick={() => setFilter(c)}
                                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-all ${filter === c
                                    ? 'bg-accent/10 border border-accent/40 text-accent'
                                    : 'border border-transparent text-gray-500 hover:text-gray-300 hover:bg-dark-500/50'
                                    }`}
                            >
                                {c}
                                <span className="ml-1.5 text-[10px] opacity-60">
                                    ({c === 'ALL' ? items.length : items.filter(i => i.category === c).length})
                                </span>
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="status-dot-online"></span>
                        <span className="font-mono text-[10px] text-gray-500">LIVE DATA</span>
                    </div>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-[1fr_100px_100px_80px_100px_60px] gap-3 px-3 py-2 border-b border-dark-300/30">
                    <span className="mono-label text-[10px]">Item Name</span>
                    <span className="mono-label text-[10px]">Category</span>
                    <span className="mono-label text-[10px]">Quantity</span>
                    <span className="mono-label text-[10px]">Unit</span>
                    <span className="mono-label text-[10px]">Status</span>
                    <span className="mono-label text-[10px]">Acts</span>
                </div>

                {/* Loading / Error / Empty */}
                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                        <p className="mono-label mt-3">SCANNING INVENTORY DATABASE...</p>
                    </div>
                )}

                {error && (
                    <div className="text-center py-12">
                        <span className="badge-red">{error}</span>
                    </div>
                )}

                {!loading && !error && filtered.length === 0 && (
                    <div className="text-center py-16">
                        <svg className="w-12 h-12 mx-auto text-gray-600 mb-4 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <p className="text-sm text-gray-400 mb-1">No inventory items detected</p>
                        <p className="mono-label text-[10px]">REGISTER A NEW ITEM TO BEGIN TRACKING</p>
                        <Link to="/inventory/new" className="btn-accent inline-block mt-4">
                            + Register Item
                        </Link>
                    </div>
                )}

                {/* Data Rows */}
                {!loading && !error && filtered.map((item, i) => (
                    <div
                        key={item.id}
                        className={`grid grid-cols-[1fr_100px_100px_80px_100px_60px] gap-3 px-3 py-3 items-center transition-all hover:bg-accent/5 border-b border-dark-300/15 group ${i % 2 === 0 ? '' : 'bg-dark-600/20'
                            }`}
                    >
                        {/* Name */}
                        <div>
                            <p className="font-mono text-sm font-semibold text-white group-hover:text-accent transition-colors">
                                {item.name}
                            </p>
                        </div>

                        {/* Category Badge */}
                        <div>
                            <span className={`font-mono text-xs font-bold ${categoryColors[item.category] || 'text-gray-400'}`}>
                                {item.category.toUpperCase()}
                            </span>
                        </div>

                        {/* Quantity */}
                        <span className="font-mono text-sm text-white font-bold">
                            {item.quantity.toLocaleString()}
                        </span>

                        {/* Unit */}
                        <span className="font-mono text-xs text-gray-500">
                            {item.unit}
                        </span>

                        {/* Status */}
                        <div className="flex items-center gap-1.5">
                            <span className={statusStyles[item.status]?.dot || 'status-dot-neutral'}></span>
                            <span className={`font-mono text-[10px] uppercase ${statusStyles[item.status]?.text || 'text-gray-400'}`}>
                                {item.status}
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            <Link
                                to={`/inventory/${item.id}/edit`}
                                className="text-gray-500 hover:text-accent transition-colors"
                                title="Edit"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                            </Link>
                            <button
                                onClick={() => deleteItem(item.id)}
                                className="text-gray-500 hover:text-red-400 transition-colors"
                                title="Delete"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                                    <path d="M10 11v6M14 11v6" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* ═══════ SYSTEM STATUS BAR ═══════ */}
            <div className="flex items-center justify-between px-3 py-2">
                <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-gray-600">
                        {filtered.length} ITEM(S) DISPLAYED
                    </span>
                    {outOfStockCount > 0 && (
                        <span className="font-mono text-[10px] text-red-400">
                            ⚠ {outOfStockCount} OUT OF STOCK
                        </span>
                    )}
                    <span className="font-mono text-[10px] text-gray-600">
                        LAST SYNC: {new Date().toLocaleTimeString('en-US', { hour12: false })}
                    </span>
                </div>
                <button onClick={fetchItems} className="font-mono text-[10px] text-accent hover:text-accent/80 transition-colors">
                    ↻ REFRESH
                </button>
            </div>
        </div>
    );
};

export default InventoryList;
