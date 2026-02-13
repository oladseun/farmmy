import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const FlockForm = () => {
    const { token } = useAuth();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const [form, setForm] = useState({
        name: '',
        type: 'BROILER',
        breed: '',
        initialCount: '',
        ageInWeeks: '',
        placementDate: new Date().toISOString().split('T')[0],
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEdit) {
            setFetching(true);
            fetch(`${API}/flocks/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
                .then(res => {
                    if (!res.ok) throw new Error('Flock not found');
                    return res.json();
                })
                .then(data => {
                    setForm({
                        name: data.name,
                        type: data.type,
                        breed: data.breed || '',
                        initialCount: String(data.initialCount),
                        ageInWeeks: data.ageInWeeks != null ? String(data.ageInWeeks) : '',
                        placementDate: data.placementDate.split('T')[0],
                    });
                })
                .catch(err => setError(err.message))
                .finally(() => setFetching(false));
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const payload = {
                name: form.name,
                type: form.type,
                breed: form.breed || undefined,
                initialCount: parseInt(form.initialCount),
                ageInWeeks: form.ageInWeeks ? parseInt(form.ageInWeeks) : undefined,
                placementDate: new Date(form.placementDate).toISOString(),
            };

            const res = await fetch(
                isEdit ? `${API}/flocks/${id}` : `${API}/flocks`,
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

            navigate('/livestock');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const update = (field: string, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    if (fetching) {
        return (
            <div className="text-center py-20">
                <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                <p className="mono-label mt-3">LOADING FLOCK DATA...</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-5">
            {/* ═══════ HEADER ═══════ */}
            <div>
                <div className="flex items-center gap-3 mb-1">
                    <Link to="/livestock" className="text-gray-500 hover:text-accent transition-colors">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                    </svg>
                    <h1 className="text-lg font-bold text-white uppercase tracking-wider">
                        {isEdit ? 'Reconfigure Flock' : 'Configure Livestock Group'}
                    </h1>
                </div>
                <p className="text-sm text-gray-400 ml-8">
                    {isEdit
                        ? 'Modify herd segment parameters and sensor configuration.'
                        : 'Add or modify herd segment details and sensor assignments.'}
                </p>
            </div>

            {/* ═══════ FORM ═══════ */}
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Segment Identity */}
                <div className="tech-card space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Segment Identity</span>
                    </div>

                    <div>
                        <label className="mono-label text-[10px] block mb-1.5">
                            Flock Designation <span className="text-red-400">*</span>
                        </label>
                        <input
                            type="text"
                            className="input-tech"
                            placeholder="e.g. BRAVO-COHORT-24A"
                            value={form.name}
                            onChange={e => update('name', e.target.value)}
                            required
                        />
                        <p className="font-mono text-[9px] text-gray-600 mt-1">
                            Unique identifier for this specific animal group.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">
                                Classification <span className="text-red-400">*</span>
                            </label>
                            <select
                                className="input-tech"
                                value={form.type}
                                onChange={e => update('type', e.target.value)}
                            >
                                <option value="BROILER">BRL — Broiler (Meat)</option>
                                <option value="LAYER">LYR — Layer (Eggs)</option>
                                <option value="BREEDER">BRD — Breeder</option>
                            </select>
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Breed Variant</label>
                            <input
                                type="text"
                                className="input-tech"
                                placeholder="e.g. Cobb 500, ISA Brown"
                                value={form.breed}
                                onChange={e => update('breed', e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {/* Population Metrics */}
                <div className="tech-card space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Population Metrics</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">
                                Initial Count <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="number"
                                className="input-tech"
                                placeholder="0"
                                min="1"
                                value={form.initialCount}
                                onChange={e => update('initialCount', e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Age (Weeks)</label>
                            <input
                                type="number"
                                className="input-tech"
                                placeholder="0"
                                min="0"
                                value={form.ageInWeeks}
                                onChange={e => update('ageInWeeks', e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">
                                Placement Date <span className="text-red-400">*</span>
                            </label>
                            <input
                                type="date"
                                className="input-tech"
                                value={form.placementDate}
                                onChange={e => update('placementDate', e.target.value)}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Biometric Sensors Info */}
                <div className="tech-card">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Biometric Sensors</span>
                    </div>
                    <div className="flex items-center gap-3 px-3 py-2 bg-accent/5 border border-accent/20 rounded-sm">
                        <span className="status-dot-online"></span>
                        <p className="font-mono text-xs text-gray-400">
                            {form.initialCount
                                ? `${Math.ceil(parseInt(form.initialCount) / 100)} sensors will be registered to the system queue. Ensure gateways are active before initializing.`
                                : 'Enter initial count to calculate sensor requirements.'}
                        </p>
                    </div>
                </div>

                {/* Error */}
                {error && (
                    <div className="badge-red w-full justify-center py-2">
                        <span className="text-xs">⚠ {error}</span>
                    </div>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-2">
                    <Link to="/livestock" className="font-mono text-xs text-gray-500 hover:text-gray-300 transition-colors uppercase tracking-wider">
                        ← Abort Mission
                    </Link>
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-accent flex items-center gap-2 disabled:opacity-50 disabled:cursor-wait"
                    >
                        {loading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                                Processing...
                            </>
                        ) : (
                            <>
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                                {isEdit ? 'Update Configuration' : 'Deploy Flock'}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FlockForm;
