import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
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
    updatedAt: string;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const typeLabels: Record<string, string> = { BROILER: 'Broiler (Meat)', LAYER: 'Layer (Eggs)', BREEDER: 'Breeder' };
const typeCodes: Record<string, string> = { BROILER: 'BRL', LAYER: 'LYR', BREEDER: 'BRD' };

const FlockDetails = () => {
    const { id } = useParams();
    const { token } = useAuth();
    const navigate = useNavigate();
    const [flock, setFlock] = useState<Flock | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${API}/flocks/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then(res => {
                if (!res.ok) throw new Error('Flock segment not found');
                return res.json();
            })
            .then(data => setFlock(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const handleDelete = async () => {
        if (!confirm('CONFIRM: Permanently remove this flock segment?')) return;
        try {
            const res = await fetch(`${API}/flocks/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to delete');
            navigate('/livestock');
        } catch (err: any) {
            setError(err.message);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-20">
                <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                <p className="mono-label mt-3">LOADING SEGMENT DATA...</p>
            </div>
        );
    }

    if (error || !flock) {
        return (
            <div className="text-center py-20">
                <span className="text-4xl mb-4 block opacity-30">⚠</span>
                <p className="badge-red inline-block">{error || 'Segment not found'}</p>
                <div className="mt-4">
                    <Link to="/livestock" className="btn-accent">← Return to Fleet</Link>
                </div>
            </div>
        );
    }

    const mortality = flock.initialCount - flock.currentCount;
    const mortalityRate = ((mortality / flock.initialCount) * 100).toFixed(1);
    const survivalRate = (100 - parseFloat(mortalityRate)).toFixed(1);
    const daysActive = Math.floor((Date.now() - new Date(flock.placementDate).getTime()) / (1000 * 60 * 60 * 24));

    return (
        <div className="space-y-5">
            {/* ═══════ HEADER ═══════ */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <Link to="/livestock" className="text-gray-500 hover:text-accent transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold text-white uppercase tracking-wider">
                                    {flock.name}
                                </h1>
                                <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-sm border ${flock.status === 'ACTIVE'
                                    ? 'border-accent/40 bg-accent/10 text-accent'
                                    : flock.status === 'SOLD'
                                        ? 'border-yellow-400/40 bg-yellow-400/10 text-yellow-400'
                                        : 'border-gray-500/40 bg-gray-500/10 text-gray-400'
                                    }`}>
                                    {flock.status}
                                </span>
                            </div>
                            <p className="mono-label mt-0.5">
                                {typeCodes[flock.type]} — {typeLabels[flock.type]}
                                {flock.breed && ` · ${flock.breed}`}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Link to={`/livestock/${flock.id}/records`} className="px-3 py-2 font-mono text-xs text-blue-400 border border-blue-400/30 bg-blue-400/5 rounded-sm hover:bg-blue-400/10 transition-all uppercase tracking-wider flex items-center gap-2">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="3" y="4" width="18" height="18" rx="2" />
                            <path d="M16 2v4M8 2v4M3 10h18" />
                        </svg>
                        Daily Log
                    </Link>
                    <Link to={`/livestock/${flock.id}/edit`} className="btn-accent flex items-center gap-2">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                        Edit
                    </Link>
                    <button onClick={handleDelete} className="px-3 py-2 font-mono text-xs text-red-400 border border-red-400/30 bg-red-400/5 rounded-sm hover:bg-red-400/10 transition-all uppercase tracking-wider">
                        Archive
                    </button>
                </div>
            </div>

            {/* ═══════ METRICS GRID ═══════ */}
            <div className="grid grid-cols-5 gap-4">
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Current Count</span>
                    <div className="mt-2">
                        <span className="text-3xl font-bold text-white font-tech tracking-tight">
                            {flock.currentCount.toLocaleString()}
                        </span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Initial Count</span>
                    <div className="mt-2">
                        <span className="text-3xl font-bold text-gray-400 font-tech tracking-tight">
                            {flock.initialCount.toLocaleString()}
                        </span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Survival Rate</span>
                    <div className="mt-2">
                        <span className={`text-3xl font-bold font-tech tracking-tight ${parseFloat(survivalRate) >= 95 ? 'text-accent' : parseFloat(survivalRate) >= 90 ? 'text-yellow-400' : 'text-red-400'
                            }`}>
                            {survivalRate}%
                        </span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Mortality</span>
                    <div className="mt-2">
                        <span className="text-3xl font-bold text-red-400 font-tech tracking-tight">
                            {mortality}
                        </span>
                        <span className="mono-label text-gray-600 ml-1">({mortalityRate}%)</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Days Active</span>
                    <div className="mt-2">
                        <span className="text-3xl font-bold text-accent font-tech tracking-tight">
                            {daysActive}
                        </span>
                        <span className="mono-label text-gray-600 ml-1">D</span>
                    </div>
                </div>
            </div>

            {/* ═══════ DETAIL PANELS ═══════ */}
            <div className="grid grid-cols-2 gap-5">
                {/* Segment Details */}
                <div className="tech-card">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Segment Details</span>
                    </div>
                    <div className="space-y-3">
                        {[
                            { label: 'Designation', value: flock.name },
                            { label: 'Classification', value: `${typeCodes[flock.type]} — ${typeLabels[flock.type]}` },
                            { label: 'Breed Variant', value: flock.breed || 'Not specified' },
                            { label: 'Age', value: flock.ageInWeeks != null ? `${flock.ageInWeeks} weeks` : 'Unknown' },
                            { label: 'Segment ID', value: flock.id.slice(0, 12).toUpperCase() },
                        ].map(item => (
                            <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-dark-300/15">
                                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">{item.label}</span>
                                <span className="font-mono text-xs text-white">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timeline */}
                <div className="tech-card">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Deployment Timeline</span>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="mt-1">
                                <span className="status-dot-online"></span>
                            </div>
                            <div>
                                <p className="font-mono text-xs font-bold text-white">PLACEMENT</p>
                                <p className="font-mono text-[10px] text-gray-500 mt-0.5">
                                    {new Date(flock.placementDate).toLocaleDateString('en-US', {
                                        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                                    })}
                                </p>
                                <p className="font-mono text-[10px] text-gray-600 mt-0.5">
                                    {flock.initialCount.toLocaleString()} birds deployed
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="mt-1">
                                <span className="status-dot-neutral"></span>
                            </div>
                            <div>
                                <p className="font-mono text-xs font-bold text-gray-400">REGISTERED</p>
                                <p className="font-mono text-[10px] text-gray-500 mt-0.5">
                                    {new Date(flock.createdAt).toLocaleDateString('en-US', {
                                        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                                    })}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="mt-1">
                                <span className="status-dot-neutral"></span>
                            </div>
                            <div>
                                <p className="font-mono text-xs font-bold text-gray-400">LAST UPDATED</p>
                                <p className="font-mono text-[10px] text-gray-500 mt-0.5">
                                    {new Date(flock.updatedAt).toLocaleDateString('en-US', {
                                        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
                                    })} at {new Date(flock.updatedAt).toLocaleTimeString('en-US', { hour12: false })}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ═══════ POPULATION HEALTH BAR ═══════ */}
            <div className="tech-card">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Population Health</span>
                    </div>
                    <span className="font-mono text-[10px] text-gray-500">
                        {flock.currentCount.toLocaleString()} / {flock.initialCount.toLocaleString()} HEAD
                    </span>
                </div>
                <div className="h-3 bg-dark-500 rounded-full overflow-hidden border border-dark-300/30">
                    <div
                        className="h-full rounded-full relative transition-all duration-1000"
                        style={{
                            width: `${parseFloat(survivalRate)}%`,
                            background: parseFloat(survivalRate) >= 95
                                ? 'linear-gradient(90deg, #166534, #22c55e, #4ade80)'
                                : parseFloat(survivalRate) >= 90
                                    ? 'linear-gradient(90deg, #92400e, #f59e0b, #fbbf24)'
                                    : 'linear-gradient(90deg, #991b1b, #ef4444, #f87171)',
                            boxShadow: `0 0 12px ${parseFloat(survivalRate) >= 95 ? 'rgba(34,197,94,0.5)' : parseFloat(survivalRate) >= 90 ? 'rgba(245,158,11,0.5)' : 'rgba(239,68,68,0.5)'}`,
                        }}
                    >
                        <div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 50%, transparent 100%)',
                                animation: 'shimmer 2s ease-in-out infinite',
                            }}
                        ></div>
                    </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                    <span className="font-mono text-[10px] text-gray-600">0%</span>
                    <span className={`font-mono text-[11px] font-bold ${parseFloat(survivalRate) >= 95 ? 'text-accent' : parseFloat(survivalRate) >= 90 ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                        {survivalRate}% SURVIVAL
                    </span>
                    <span className="font-mono text-[10px] text-gray-600">100%</span>
                </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-gray-600">
                    SEGMENT {flock.id.slice(0, 8).toUpperCase()} · {flock.type}
                </span>
                <span className="font-mono text-[10px] text-gray-600">
                    FARMMY OPS v1.0
                </span>
            </div>
        </div>
    );
};

export default FlockDetails;
