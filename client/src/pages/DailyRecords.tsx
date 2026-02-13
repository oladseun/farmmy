import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface DailyRecord {
    id: string;
    date: string;
    feedKg: number;
    waterLiters: number;
    mortality: number;
    eggsCollected: number;
    temperatureC: number | null;
    humidityPct: number | null;
    notes: string | null;
    createdAt: string;
}

interface FlockSummary {
    id: string;
    name: string;
    type: string;
    currentCount: number;
}

interface RecordsSummary {
    totalRecords: number;
    totalFeedKg: number;
    totalWaterLiters: number;
    totalMortality: number;
    totalEggs: number;
    avgDailyFeedKg: number;
    avgDailyEggs: number;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const DailyRecords = () => {
    const { flockId } = useParams();
    const { token } = useAuth();

    const [records, setRecords] = useState<DailyRecord[]>([]);
    const [summary, setSummary] = useState<RecordsSummary | null>(null);
    const [flock, setFlock] = useState<FlockSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [form, setForm] = useState({
        date: new Date().toISOString().split('T')[0],
        feedKg: '',
        waterLiters: '',
        mortality: '',
        eggsCollected: '',
        temperatureC: '',
        humidityPct: '',
        notes: '',
    });

    useEffect(() => {
        fetchRecords();
    }, [flockId]);

    const fetchRecords = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API}/flocks/${flockId}/records`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to fetch records');
            const data = await res.json();
            setRecords(data.records);
            setSummary(data.summary);
            setFlock(data.flock);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const payload = {
                date: new Date(form.date).toISOString(),
                feedKg: parseFloat(form.feedKg) || 0,
                waterLiters: parseFloat(form.waterLiters) || 0,
                mortality: parseInt(form.mortality) || 0,
                eggsCollected: parseInt(form.eggsCollected) || 0,
                temperatureC: form.temperatureC ? parseFloat(form.temperatureC) : undefined,
                humidityPct: form.humidityPct ? parseFloat(form.humidityPct) : undefined,
                notes: form.notes || undefined,
            };

            const res = await fetch(`${API}/flocks/${flockId}/records`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => null);
                throw new Error(data?.error || `Server error (${res.status})`);
            }

            setShowForm(false);
            setForm({
                date: new Date().toISOString().split('T')[0],
                feedKg: '', waterLiters: '', mortality: '', eggsCollected: '',
                temperatureC: '', humidityPct: '', notes: '',
            });
            fetchRecords();
        } catch (err: any) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const deleteRecord = async (recordId: string) => {
        if (!confirm('Delete this daily record?')) return;
        try {
            const res = await fetch(`${API}/flocks/${flockId}/records/${recordId}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to delete');
            fetchRecords();
        } catch (err: any) {
            setError(err.message);
        }
    };

    const update = (field: string, value: string) => setForm(p => ({ ...p, [field]: value }));

    return (
        <div className="space-y-5">
            {/* ═══════ HEADER ═══════ */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <Link to={`/livestock/${flockId}`} className="text-gray-500 hover:text-accent transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                        </svg>
                        <div>
                            <h1 className="text-lg font-bold text-white uppercase tracking-wider">
                                Daily Records
                            </h1>
                            {flock && (
                                <p className="mono-label mt-0.5">
                                    {flock.name} · {flock.type} · {flock.currentCount.toLocaleString()} HEAD
                                </p>
                            )}
                        </div>
                    </div>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn-accent flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d={showForm ? 'M18 6L6 18M6 6l12 12' : 'M12 5v14M5 12h14'} />
                    </svg>
                    {showForm ? 'Cancel' : 'Log Entry'}
                </button>
            </div>

            {/* ═══════ NEW RECORD FORM ═══════ */}
            {showForm && (
                <form onSubmit={handleSubmit} className="tech-card space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">New Daily Log Entry</span>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Date <span className="text-red-400">*</span></label>
                            <input type="date" className="input-tech" value={form.date} onChange={e => update('date', e.target.value)} required />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Feed (kg)</label>
                            <input type="number" step="0.1" min="0" className="input-tech" placeholder="0.0" value={form.feedKg} onChange={e => update('feedKg', e.target.value)} />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Water (L)</label>
                            <input type="number" step="0.1" min="0" className="input-tech" placeholder="0.0" value={form.waterLiters} onChange={e => update('waterLiters', e.target.value)} />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Mortality</label>
                            <input type="number" min="0" className="input-tech" placeholder="0" value={form.mortality} onChange={e => update('mortality', e.target.value)} />
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Eggs Collected</label>
                            <input type="number" min="0" className="input-tech" placeholder="0" value={form.eggsCollected} onChange={e => update('eggsCollected', e.target.value)} />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Temp (°C)</label>
                            <input type="number" step="0.1" className="input-tech" placeholder="—" value={form.temperatureC} onChange={e => update('temperatureC', e.target.value)} />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-1.5">Humidity (%)</label>
                            <input type="number" min="0" max="100" className="input-tech" placeholder="—" value={form.humidityPct} onChange={e => update('humidityPct', e.target.value)} />
                        </div>
                        <div className="flex items-end">
                            <button type="submit" disabled={submitting} className="btn-accent w-full flex items-center justify-center gap-2 disabled:opacity-50">
                                {submitting ? (
                                    <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                                ) : (
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                )}
                                {submitting ? 'Logging...' : 'Submit'}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="mono-label text-[10px] block mb-1.5">Notes</label>
                        <textarea className="input-tech h-16 resize-none" placeholder="Observations, health notes, weather conditions..." value={form.notes} onChange={e => update('notes', e.target.value)} />
                    </div>
                </form>
            )}

            {/* ═══════ SUMMARY STATS ═══════ */}
            {summary && summary.totalRecords > 0 && (
                <div className="grid grid-cols-5 gap-4">
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Total Feed</span>
                        <div className="mt-2">
                            <span className="text-2xl font-bold text-white font-tech">{summary.totalFeedKg}</span>
                            <span className="mono-label text-gray-600 ml-1">KG</span>
                        </div>
                        <p className="font-mono text-[10px] text-gray-600 mt-1">avg {summary.avgDailyFeedKg} kg/day</p>
                    </div>
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Total Water</span>
                        <div className="mt-2">
                            <span className="text-2xl font-bold text-blue-400 font-tech">{summary.totalWaterLiters}</span>
                            <span className="mono-label text-gray-600 ml-1">L</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Total Eggs</span>
                        <div className="mt-2">
                            <span className="text-2xl font-bold text-yellow-400 font-tech">{summary.totalEggs}</span>
                            <span className="mono-label text-gray-600 ml-1">UNITS</span>
                        </div>
                        <p className="font-mono text-[10px] text-gray-600 mt-1">avg {summary.avgDailyEggs}/day</p>
                    </div>
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Total Mortality</span>
                        <div className="mt-2">
                            <span className={`text-2xl font-bold font-tech ${summary.totalMortality > 0 ? 'text-red-400' : 'text-accent'}`}>
                                {summary.totalMortality}
                            </span>
                            <span className="mono-label text-gray-600 ml-1">HEAD</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Records</span>
                        <div className="mt-2">
                            <span className="text-2xl font-bold text-accent font-tech">{summary.totalRecords}</span>
                            <span className="mono-label text-gray-600 ml-1">DAYS</span>
                        </div>
                    </div>
                </div>
            )}

            {/* ═══════ ERROR ═══════ */}
            {error && (
                <div className="badge-red w-full justify-center py-2">
                    <span className="text-xs">⚠ {error}</span>
                    <button onClick={() => setError('')} className="ml-2 text-red-300 hover:text-white">✕</button>
                </div>
            )}

            {/* ═══════ RECORDS TABLE ═══════ */}
            <div className="tech-card">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Daily Log History</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="status-dot-online"></span>
                        <span className="font-mono text-[10px] text-gray-500">
                            {records.length} ENTRIES
                        </span>
                    </div>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-[100px_70px_70px_60px_70px_60px_60px_1fr_40px] gap-2 px-3 py-2 border-b border-dark-300/30">
                    {['Date', 'Feed', 'Water', 'Dead', 'Eggs', 'Temp', 'Hum', 'Notes', ''].map(h => (
                        <span key={h} className="mono-label text-[10px]">{h}</span>
                    ))}
                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                        <p className="mono-label mt-3">FETCHING LOG DATA...</p>
                    </div>
                )}

                {/* Empty */}
                {!loading && records.length === 0 && (
                    <div className="text-center py-12">
                        <svg className="w-10 h-10 mx-auto text-gray-600 mb-3 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                        </svg>
                        <p className="text-sm text-gray-400 mb-1">No daily records logged</p>
                        <p className="mono-label text-[10px]">BEGIN LOGGING DAILY METRICS</p>
                        <button onClick={() => setShowForm(true)} className="btn-accent inline-block mt-4">
                            + First Entry
                        </button>
                    </div>
                )}

                {/* Data Rows */}
                {!loading && records.map((r, i) => (
                    <div
                        key={r.id}
                        className={`grid grid-cols-[100px_70px_70px_60px_70px_60px_60px_1fr_40px] gap-2 px-3 py-2.5 items-center border-b border-dark-300/15 ${i % 2 === 0 ? '' : 'bg-dark-600/20'
                            }`}
                    >
                        <span className="font-mono text-xs text-white font-semibold">
                            {new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}
                        </span>
                        <span className="font-mono text-xs text-gray-300">{r.feedKg} kg</span>
                        <span className="font-mono text-xs text-blue-400">{r.waterLiters} L</span>
                        <span className={`font-mono text-xs font-bold ${r.mortality > 0 ? 'text-red-400' : 'text-gray-500'}`}>
                            {r.mortality > 0 ? `-${r.mortality}` : '0'}
                        </span>
                        <span className="font-mono text-xs text-yellow-400">{r.eggsCollected}</span>
                        <span className="font-mono text-[10px] text-gray-500">
                            {r.temperatureC != null ? `${r.temperatureC}°` : '—'}
                        </span>
                        <span className="font-mono text-[10px] text-gray-500">
                            {r.humidityPct != null ? `${r.humidityPct}%` : '—'}
                        </span>
                        <span className="font-mono text-[10px] text-gray-500 truncate" title={r.notes || ''}>
                            {r.notes || '—'}
                        </span>
                        <button
                            onClick={() => deleteRecord(r.id)}
                            className="text-gray-600 hover:text-red-400 transition-colors"
                            title="Delete"
                        >
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-gray-600">
                    {records.length} RECORD(S) · FLOCK {flock?.name?.toUpperCase() || '—'}
                </span>
                <button onClick={fetchRecords} className="font-mono text-[10px] text-accent hover:text-accent/80 transition-colors">
                    ↻ REFRESH
                </button>
            </div>
        </div>
    );
};

export default DailyRecords;
