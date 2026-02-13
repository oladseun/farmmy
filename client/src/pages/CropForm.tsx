import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const STATUSES = ['Planted', 'Growing', 'Harvested', 'Failed'];

const CropForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useAuth();
    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        name: '',
        field: '',
        plantedDate: new Date().toISOString().split('T')[0],
        status: 'Planted',
        health: '100',
    });
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            setLoading(true);
            fetch(`${API}/crops/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
                .then(res => {
                    if (!res.ok) throw new Error('Crop not found');
                    return res.json();
                })
                .then(data => {
                    setForm({
                        name: data.name || '',
                        field: data.field || '',
                        plantedDate: data.plantedDate ? data.plantedDate.split('T')[0] : '',
                        status: data.status || 'Planted',
                        health: String(data.health ?? 100),
                    });
                })
                .catch(err => setError(err.message))
                .finally(() => setLoading(false));
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const payload = {
                name: form.name,
                field: form.field,
                plantedDate: new Date(form.plantedDate).toISOString(),
                status: form.status,
                health: parseInt(form.health),
            };

            const res = await fetch(
                isEdit ? `${API}/crops/${id}` : `${API}/crops`,
                {
                    method: isEdit ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(payload),
                }
            );

            if (!res.ok) {
                const data = await res.json().catch(() => null);
                const msg = data?.error
                    ? typeof data.error === 'string' ? data.error : JSON.stringify(data.error)
                    : `Server error (${res.status})`;
                throw new Error(msg);
            }

            navigate('/crops');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const update = (field: string, value: string) => setForm(p => ({ ...p, [field]: value }));

    if (loading) {
        return (
            <div className="text-center py-20">
                <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                <p className="mono-label mt-3">LOADING FIELD DATA...</p>
            </div>
        );
    }

    return (
        <div className="space-y-5 max-w-2xl">
            {/* ═══════ HEADER ═══════ */}
            <div className="flex items-center gap-3">
                <Link to="/crops" className="text-gray-500 hover:text-accent transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </Link>
                <div>
                    <h1 className="text-lg font-bold text-white uppercase tracking-wider">
                        {isEdit ? 'Edit Crop Record' : 'Deploy New Crop'}
                    </h1>
                    <p className="mono-label mt-0.5">
                        {isEdit ? 'MODIFY FIELD CONFIGURATION' : 'INITIATE FIELD DEPLOYMENT'}
                    </p>
                </div>
            </div>

            {/* ═══════ ERROR ═══════ */}
            {error && (
                <div className="badge-red w-full justify-center py-2">
                    <span className="text-xs">⚠ {error}</span>
                    <button onClick={() => setError('')} className="ml-2 text-red-300 hover:text-white">✕</button>
                </div>
            )}

            {/* ═══════ FORM ═══════ */}
            <form onSubmit={handleSubmit} className="tech-card space-y-5">
                {/* Section: Crop Identity */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Crop Identity</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">
                                Crop Name <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                className="input-tech"
                                placeholder="e.g. Maize, Rice, Cassava"
                                value={form.name}
                                onChange={e => update('name', e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">
                                Field / Location <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="text"
                                className="input-tech"
                                placeholder="e.g. Field A, North Block"
                                value={form.field}
                                onChange={e => update('field', e.target.value)}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Section: Growth Parameters */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Growth Parameters</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">
                                Planted Date <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="date"
                                className="input-tech"
                                value={form.plantedDate}
                                onChange={e => update('plantedDate', e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Status</label>
                            <select
                                className="input-tech"
                                value={form.status}
                                onChange={e => update('status', e.target.value)}
                            >
                                {STATUSES.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">
                                Health (0-100)
                            </label>
                            <div className="flex items-center gap-3">
                                <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    className="flex-1 accent-green-500"
                                    value={form.health}
                                    onChange={e => update('health', e.target.value)}
                                />
                                <span className={`font-mono text-sm font-bold w-12 text-right ${parseInt(form.health) >= 80 ? 'text-accent' :
                                        parseInt(form.health) >= 50 ? 'text-yellow-400' : 'text-red-400'
                                    }`}>
                                    {form.health}%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-dark-300/20">
                    <Link to="/crops" className="font-mono text-xs text-gray-500 hover:text-gray-300 transition-colors uppercase tracking-wider">
                        ← Cancel
                    </Link>
                    <button
                        type="submit"
                        disabled={submitting}
                        className="btn-accent flex items-center gap-2 disabled:opacity-50"
                    >
                        {submitting ? (
                            <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                        ) : (
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        )}
                        {submitting ? 'Processing...' : isEdit ? 'Update Record' : 'Deploy Crop'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CropForm;
