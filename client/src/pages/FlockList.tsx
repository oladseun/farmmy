import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Flock {
    id: string;
    name: string;
    type: 'BROILER' | 'LAYER' | 'BREEDER';
    breed: string | null;
    initialCount: number;
    currentCount: number;
    ageInWeeks: number | null;
    placementDate: string;
    status: 'ACTIVE' | 'SOLD' | 'ARCHIVED';
    createdAt: string;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const typeLabels: Record<string, string> = {
    BROILER: 'BRL',
    LAYER: 'LYR',
    BREEDER: 'BRD',
};

const typeColors: Record<string, string> = {
    BROILER: 'text-accent',
    LAYER: 'text-blue-400',
    BREEDER: 'text-purple-400',
};

const statusDot: Record<string, string> = {
    ACTIVE: 'status-dot-online',
    SOLD: 'status-dot-warning',
    ARCHIVED: 'status-dot-neutral',
};

const FlockList = () => {
    const { token } = useAuth();
    const [flocks, setFlocks] = useState<Flock[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState<string>('ALL');

    useEffect(() => {
        fetchFlocks();
    }, []);

    const fetchFlocks = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API}/flocks`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to fetch flocks');
            const data = await res.json();
            setFlocks(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteFlock = async (id: string) => {
        if (!confirm('CONFIRM: Archive this flock segment?')) return;
        try {
            const res = await fetch(`${API}/flocks/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to delete');
            setFlocks(flocks.filter(f => f.id !== id));
        } catch (err: any) {
            setError(err.message);
        }
    };

    const filtered = filter === 'ALL' ? flocks : flocks.filter(f => f.status === filter);

    const totalBirds = flocks.reduce((s, f) => s + f.currentCount, 0);
    const activeFlocks = flocks.filter(f => f.status === 'ACTIVE').length;
    const totalMortality = flocks.reduce((s, f) => s + (f.initialCount - f.currentCount), 0);
    const mortalityRate = flocks.length > 0
        ? ((totalMortality / flocks.reduce((s, f) => s + f.initialCount, 0)) * 100).toFixed(1)
        : '0.0';

    return (
        <div className="space-y-5">
            {/* ═══════ HEADER BAR ═══════ */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <circle cx="11" cy="11" r="3" />
                            <circle cx="17" cy="8" r="2" />
                            <path d="M6 18c0-3 2.5-5 5-5s5 2 5 5" />
                            <circle cx="6" cy="10" r="2" />
                        </svg>
                        <h1 className="text-xl font-bold text-white uppercase tracking-wider">
                            Flock Management
                        </h1>
                    </div>
                    <p className="mono-label mt-1">LIVESTOCK MONITORING & DEPLOYMENT SYSTEM</p>
                </div>
                <Link to="/livestock/new" className="btn-accent flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    Deploy New Flock
                </Link>
            </div>

            {/* ═══════ STAT CARDS ═══════ */}
            <div className="grid grid-cols-4 gap-4">
                <div className="stat-card">
                    <span className="mono-label">Total Birds</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-3xl font-bold text-white font-tech tracking-tight">
                            {totalBirds.toLocaleString()}
                        </span>
                        <span className="mono-label text-gray-500">HEAD</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label">Active Flocks</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-3xl font-bold text-accent font-tech tracking-tight">
                            {activeFlocks}
                        </span>
                        <span className="mono-label text-gray-500">UNITS</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label">Mortality Rate</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className={`text-3xl font-bold font-tech tracking-tight ${parseFloat(mortalityRate) > 5 ? 'text-red-400' : 'text-accent'
                            }`}>
                            {mortalityRate}%
                        </span>
                        <span className="mono-label text-gray-500">AVG</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label">Total Segments</span>
                    <div className="flex items-baseline gap-2 mt-2">
                        <span className="text-3xl font-bold text-white font-tech tracking-tight">
                            {flocks.length}
                        </span>
                        <span className="mono-label text-gray-500">REG</span>
                    </div>
                </div>
            </div>

            {/* ═══════ FILTER TABS + TABLE ═══════ */}
            <div className="tech-card">
                {/* Filter Tabs */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-1">
                        {['ALL', 'ACTIVE', 'SOLD', 'ARCHIVED'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider rounded-sm transition-all ${filter === f
                                        ? 'bg-accent/10 border border-accent/40 text-accent'
                                        : 'border border-transparent text-gray-500 hover:text-gray-300 hover:bg-dark-500/50'
                                    }`}
                            >
                                {f}
                                <span className="ml-1.5 text-[10px] opacity-60">
                                    ({f === 'ALL' ? flocks.length : flocks.filter(fl => fl.status === f).length})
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
                <div className="grid grid-cols-[1fr_80px_80px_80px_80px_80px_100px_60px] gap-3 px-3 py-2 border-b border-dark-300/30">
                    <span className="mono-label text-[10px]">Flock ID / Name</span>
                    <span className="mono-label text-[10px]">Type</span>
                    <span className="mono-label text-[10px]">Count</span>
                    <span className="mono-label text-[10px]">Init</span>
                    <span className="mono-label text-[10px]">Age</span>
                    <span className="mono-label text-[10px]">Status</span>
                    <span className="mono-label text-[10px]">Placed</span>
                    <span className="mono-label text-[10px]">Acts</span>
                </div>

                {/* Loading / Error / Empty */}
                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                        <p className="mono-label mt-3">SCANNING LIVESTOCK DATABASE...</p>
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
                            <circle cx="11" cy="11" r="3" />
                            <circle cx="17" cy="8" r="2" />
                            <path d="M6 18c0-3 2.5-5 5-5s5 2 5 5" />
                            <circle cx="6" cy="10" r="2" />
                        </svg>
                        <p className="text-sm text-gray-400 mb-1">No flock segments detected</p>
                        <p className="mono-label text-[10px]">DEPLOY A NEW FLOCK TO BEGIN MONITORING</p>
                        <Link to="/livestock/new" className="btn-accent inline-block mt-4">
                            + Initialize Flock
                        </Link>
                    </div>
                )}

                {/* Data Rows */}
                {!loading && !error && filtered.map((flock, i) => (
                    <Link
                        key={flock.id}
                        to={`/livestock/${flock.id}`}
                        className={`grid grid-cols-[1fr_80px_80px_80px_80px_80px_100px_60px] gap-3 px-3 py-3 items-center transition-all hover:bg-accent/5 border-b border-dark-300/15 group ${i % 2 === 0 ? '' : 'bg-dark-600/20'
                            }`}
                    >
                        {/* Name + Breed */}
                        <div>
                            <p className="font-mono text-sm font-semibold text-white group-hover:text-accent transition-colors">
                                {flock.name}
                            </p>
                            {flock.breed && (
                                <p className="font-mono text-[10px] text-gray-500 mt-0.5">
                                    {flock.breed}
                                </p>
                            )}
                        </div>

                        {/* Type Badge */}
                        <div>
                            <span className={`font-mono text-xs font-bold ${typeColors[flock.type]}`}>
                                {typeLabels[flock.type]}
                            </span>
                        </div>

                        {/* Current Count */}
                        <span className="font-mono text-sm text-white font-bold">
                            {flock.currentCount.toLocaleString()}
                        </span>

                        {/* Initial Count */}
                        <span className="font-mono text-xs text-gray-500">
                            {flock.initialCount.toLocaleString()}
                        </span>

                        {/* Age */}
                        <span className="font-mono text-xs text-gray-400">
                            {flock.ageInWeeks != null ? `${flock.ageInWeeks}W` : '—'}
                        </span>

                        {/* Status */}
                        <div className="flex items-center gap-1.5">
                            <span className={statusDot[flock.status]}></span>
                            <span className="font-mono text-[10px] text-gray-400 uppercase">
                                {flock.status}
                            </span>
                        </div>

                        {/* Placement Date */}
                        <span className="font-mono text-[10px] text-gray-500">
                            {new Date(flock.placementDate).toLocaleDateString('en-US', {
                                month: 'short', day: '2-digit', year: '2-digit'
                            })}
                        </span>

                        {/* Actions */}
                        <div className="flex items-center gap-2" onClick={e => e.preventDefault()}>
                            <Link
                                to={`/livestock/${flock.id}/edit`}
                                className="text-gray-500 hover:text-accent transition-colors"
                                title="Edit"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                            </Link>
                            <button
                                onClick={() => deleteFlock(flock.id)}
                                className="text-gray-500 hover:text-red-400 transition-colors"
                                title="Archive"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                                    <path d="M10 11v6M14 11v6" />
                                </svg>
                            </button>
                        </div>
                    </Link>
                ))}
            </div>

            {/* ═══════ SYSTEM STATUS BAR ═══════ */}
            <div className="flex items-center justify-between px-3 py-2">
                <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] text-gray-600">
                        {filtered.length} SEGMENT(S) DISPLAYED
                    </span>
                    <span className="font-mono text-[10px] text-gray-600">
                        LAST SYNC: {new Date().toLocaleTimeString('en-US', { hour12: false })}
                    </span>
                </div>
                <button onClick={fetchFlocks} className="font-mono text-[10px] text-accent hover:text-accent/80 transition-colors">
                    ↻ REFRESH
                </button>
            </div>
        </div>
    );
};

export default FlockList;
