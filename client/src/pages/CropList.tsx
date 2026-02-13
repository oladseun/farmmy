import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Crop {
    id: string;
    name: string;
    field: string;
    plantedDate: string;
    status: string;
    health: number;
    createdAt: string;
}

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const statusStyles: Record<string, { dot: string; text: string; bg: string }> = {
    Planted: { dot: 'status-dot-neutral', text: 'text-blue-400', bg: 'border-blue-400/40 bg-blue-400/10' },
    Growing: { dot: 'status-dot-online', text: 'text-accent', bg: 'border-accent/40 bg-accent/10' },
    Harvested: { dot: 'status-dot-neutral', text: 'text-yellow-400', bg: 'border-yellow-400/40 bg-yellow-400/10' },
    Failed: { dot: 'status-dot-offline', text: 'text-red-400', bg: 'border-red-400/40 bg-red-400/10' },
};

const healthColor = (h: number) => h >= 80 ? 'text-accent' : h >= 50 ? 'text-yellow-400' : 'text-red-400';
const healthBar = (h: number) => h >= 80 ? '#22c55e' : h >= 50 ? '#f59e0b' : '#ef4444';

const CropList = () => {
    const { token } = useAuth();
    const [crops, setCrops] = useState<Crop[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('ALL');

    useEffect(() => { fetchCrops(); }, []);

    const fetchCrops = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API}/crops`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to fetch crops');
            const data = await res.json();
            setCrops(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteCrop = async (id: string) => {
        if (!confirm('Remove this crop record?')) return;
        try {
            const res = await fetch(`${API}/crops/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!res.ok) throw new Error('Failed to delete');
            setCrops(prev => prev.filter(c => c.id !== id));
        } catch (err: any) {
            setError(err.message);
        }
    };

    const filtered = filter === 'ALL' ? crops : crops.filter(c => c.status === filter);

    const stats = {
        total: crops.length,
        growing: crops.filter(c => c.status === 'Growing').length,
        harvested: crops.filter(c => c.status === 'Harvested').length,
        avgHealth: crops.length > 0 ? Math.round(crops.reduce((s, c) => s + c.health, 0) / crops.length) : 0,
    };

    return (
        <div className="space-y-5">
            {/* ═══════ HEADER ═══════ */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                        <div>
                            <h1 className="text-lg font-bold text-white uppercase tracking-wider">
                                Crop Operations
                            </h1>
                            <p className="mono-label mt-0.5">FIELD DEPLOYMENT MANAGER</p>
                        </div>
                    </div>
                </div>
                <Link to="/crops/new" className="btn-accent flex items-center gap-2">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    Deploy Crop
                </Link>
            </div>

            {/* ═══════ STATS ═══════ */}
            <div className="grid grid-cols-4 gap-4">
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Total Fields</span>
                    <div className="mt-2">
                        <span className="text-2xl font-bold text-white font-tech">{stats.total}</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Active Growth</span>
                    <div className="mt-2">
                        <span className="text-2xl font-bold text-accent font-tech">{stats.growing}</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Harvested</span>
                    <div className="mt-2">
                        <span className="text-2xl font-bold text-yellow-400 font-tech">{stats.harvested}</span>
                    </div>
                </div>
                <div className="stat-card">
                    <span className="mono-label text-[10px]">Avg Health</span>
                    <div className="mt-2">
                        <span className={`text-2xl font-bold font-tech ${healthColor(stats.avgHealth)}`}>{stats.avgHealth}%</span>
                    </div>
                </div>
            </div>

            {/* ═══════ FILTER TABS ═══════ */}
            <div className="flex items-center gap-1 border-b border-dark-300/30 pb-px">
                {['ALL', 'Planted', 'Growing', 'Harvested', 'Failed'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setFilter(tab)}
                        className={`px-3 py-2 font-mono text-[11px] uppercase tracking-wider border-b-2 transition-all ${filter === tab
                                ? 'border-accent text-accent'
                                : 'border-transparent text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        {tab}
                        <span className="ml-1.5 text-[10px] opacity-60">
                            ({tab === 'ALL' ? crops.length : crops.filter(c => c.status === tab).length})
                        </span>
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
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <span className="text-accent text-xs">▸</span>
                        <span className="mono-label text-accent">Field Registry</span>
                    </div>
                    <span className="font-mono text-[10px] text-gray-500">{filtered.length} RECORDS</span>
                </div>

                {/* Header */}
                <div className="grid grid-cols-[1fr_120px_100px_100px_80px_60px] gap-2 px-3 py-2 border-b border-dark-300/30">
                    {['Crop', 'Field', 'Planted', 'Status', 'Health', ''].map(h => (
                        <span key={h} className="mono-label text-[10px]">{h}</span>
                    ))}
                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-12">
                        <div className="inline-block w-6 h-6 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                        <p className="mono-label mt-3">SCANNING FIELDS...</p>
                    </div>
                )}

                {/* Empty */}
                {!loading && filtered.length === 0 && (
                    <div className="text-center py-12">
                        <svg className="w-10 h-10 mx-auto text-gray-600 mb-3 opacity-40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                        <p className="text-sm text-gray-400 mb-1">No crops deployed</p>
                        <p className="mono-label text-[10px]">DEPLOY YOUR FIRST CROP TO BEGIN</p>
                        <Link to="/crops/new" className="btn-accent inline-block mt-4">+ Deploy Crop</Link>
                    </div>
                )}

                {/* Rows */}
                {!loading && filtered.map((crop, i) => {
                    const style = statusStyles[crop.status] || statusStyles.Planted;
                    return (
                        <div
                            key={crop.id}
                            className={`grid grid-cols-[1fr_120px_100px_100px_80px_60px] gap-2 px-3 py-2.5 items-center border-b border-dark-300/15 hover:bg-dark-600/30 transition-colors ${i % 2 === 0 ? '' : 'bg-dark-600/20'
                                }`}
                        >
                            <div>
                                <Link to={`/crops/${crop.id}/edit`} className="font-mono text-xs text-white font-semibold hover:text-accent transition-colors">
                                    {crop.name}
                                </Link>
                            </div>
                            <span className="font-mono text-xs text-gray-400">{crop.field}</span>
                            <span className="font-mono text-[10px] text-gray-500">
                                {new Date(crop.plantedDate).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: '2-digit' })}
                            </span>
                            <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-sm border ${style.bg} ${style.text} inline-block w-fit`}>
                                {crop.status}
                            </span>
                            <div className="flex items-center gap-2">
                                <div className="w-10 h-1.5 bg-dark-500 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full" style={{ width: `${crop.health}%`, backgroundColor: healthBar(crop.health) }}></div>
                                </div>
                                <span className={`font-mono text-[10px] font-bold ${healthColor(crop.health)}`}>{crop.health}%</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Link to={`/crops/${crop.id}/edit`} className="text-gray-600 hover:text-accent transition-colors" title="Edit">
                                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                    </svg>
                                </Link>
                                <button onClick={() => deleteCrop(crop.id)} className="text-gray-600 hover:text-red-400 transition-colors" title="Delete">
                                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-gray-600">
                    {filtered.length} FIELD(S) · {filter === 'ALL' ? 'ALL STATUS' : filter.toUpperCase()}
                </span>
                <button onClick={fetchCrops} className="font-mono text-[10px] text-accent hover:text-accent/80 transition-colors">
                    ↻ REFRESH
                </button>
            </div>
        </div>
    );
};

export default CropList;
