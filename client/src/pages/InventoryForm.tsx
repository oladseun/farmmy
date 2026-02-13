import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const CATEGORIES = ['Feed', 'Seeds', 'Chemicals', 'Supplies', 'Equipment', 'Medication', 'Tools', 'Other'];
const STATUSES = ['In Stock', 'Low Stock', 'Out of Stock'];
const UNITS = ['kg', 'bags', 'liters', 'units', 'boxes', 'rolls', 'packs', 'bottles', 'tons'];

const InventoryForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { token } = useAuth();
    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        name: '',
        category: 'Feed',
        quantity: 0,
        unit: 'kg',
        status: 'In Stock',
    });
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            fetchItem();
        }
    }, [id]);

    const fetchItem = async () => {
        try {
            setFetchLoading(true);
            const res = await fetch(`${API}/inventory/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to fetch item');
            const data = await res.json();
            setForm({
                name: data.name,
                category: data.category,
                quantity: data.quantity,
                unit: data.unit,
                status: data.status,
            });
        } catch (err: any) {
            setError(err.message);
        } finally {
            setFetchLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const url = isEdit ? `${API}/inventory/${id}` : `${API}/inventory`;
            const method = isEdit ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    ...form,
                    quantity: Number(form.quantity),
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || `Failed to ${isEdit ? 'update' : 'create'} item`);
            }

            navigate('/inventory');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    if (fetchLoading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                    <p className="mono-label mt-3">LOADING ITEM DATA...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-5">
            {/* ═══════ HEADER ═══════ */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <Link to="/inventory" className="text-gray-500 hover:text-accent transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <h1 className="text-xl font-bold text-white uppercase tracking-wider">
                            {isEdit ? 'Edit Item' : 'Register New Item'}
                        </h1>
                    </div>
                    <p className="mono-label mt-1 ml-8">
                        {isEdit ? 'MODIFY INVENTORY RECORD' : 'INVENTORY REGISTRATION PROTOCOL'}
                    </p>
                </div>
            </div>

            {/* ═══════ FORM ═══════ */}
            <div className="tech-card">
                <div className="flex items-center gap-2 mb-6 pb-3 border-b border-dark-300/30">
                    <span className="status-dot-online"></span>
                    <span className="mono-label text-[10px] text-accent">
                        {isEdit ? 'EDIT MODE' : 'REGISTRATION MODE'} — SUPPLY CHAIN SYSTEM
                    </span>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-sm">
                        <span className="font-mono text-sm text-red-400">{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Item Name */}
                    <div>
                        <label className="mono-label text-[10px] block mb-2">Item Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="e.g. Poultry Feed Premium"
                            className="input-tech"
                            required
                        />
                    </div>

                    {/* Category + Unit row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-2">Category *</label>
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                className="input-tech"
                            >
                                {CATEGORIES.map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-2">Unit *</label>
                            <select
                                name="unit"
                                value={form.unit}
                                onChange={handleChange}
                                className="input-tech"
                            >
                                {UNITS.map(u => (
                                    <option key={u} value={u}>{u}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Quantity + Status row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-2">Quantity *</label>
                            <input
                                type="number"
                                name="quantity"
                                value={form.quantity}
                                onChange={handleChange}
                                min="0"
                                className="input-tech"
                                required
                            />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-2">Status</label>
                            <select
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                                className="input-tech"
                            >
                                {STATUSES.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-dark-300/30">
                        <Link
                            to="/inventory"
                            className="font-mono text-xs text-gray-500 hover:text-gray-300 uppercase tracking-wider transition-colors"
                        >
                            ← Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-accent flex items-center gap-2 disabled:opacity-50"
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 13l4 4L19 7" />
                                    </svg>
                                    {isEdit ? 'Update Record' : 'Register Item'}
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* System info */}
            <div className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-gray-600">
                    PROTOCOL: {isEdit ? 'SUPPLY-UPD-v2' : 'SUPPLY-REG-v2'}
                </span>
                <span className="font-mono text-[10px] text-gray-600">
                    ENCRYPTION: AES-256
                </span>
            </div>
        </div>
    );
};

export default InventoryForm;
