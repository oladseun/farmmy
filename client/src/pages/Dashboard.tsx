const Dashboard = () => {
    return (
        <div className="space-y-5">
            {/* ═══════ TOP ROW: Stats + AI Panel ═══════ */}
            <div className="flex gap-5">
                {/* Stats Cards */}
                <div className="flex-1 grid grid-cols-3 gap-5">
                    {/* Crops Monitoring */}
                    <div className="stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <span className="mono-label">Crops Monitoring</span>
                            <svg className="w-5 h-5 text-accent opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M12 22c-4-2-8-6-8-11a8 8 0 0 1 16 0c0 5-4 9-8 11z" />
                                <path d="M12 11V6M9.5 8.5L12 6l2.5 2.5" />
                            </svg>
                        </div>
                        <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-4xl font-bold text-white font-tech tracking-tight">1,240</span>
                            <span className="mono-label text-gray-400">ACRES</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 h-2.5 bg-dark-500 rounded-full overflow-hidden border border-dark-300/30">
                                <div
                                    className="h-full rounded-full relative"
                                    style={{
                                        width: '92%',
                                        background: 'linear-gradient(90deg, #166534, #22c55e, #4ade80)',
                                        animation: 'barFill 1.5s ease-out forwards',
                                        boxShadow: '0 0 12px rgba(34, 197, 94, 0.6), inset 0 1px 0 rgba(255,255,255,0.15)',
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
                            <span className="font-mono text-[10px] text-accent font-bold">92%</span>
                        </div>
                        <style>{`
                            @keyframes barFill {
                                from { width: 0%; opacity: 0.3; }
                                to { width: 92%; opacity: 1; }
                            }
                            @keyframes shimmer {
                                0% { transform: translateX(-100%); }
                                100% { transform: translateX(100%); }
                            }
                        `}</style>
                    </div>

                    {/* Livestock Status */}
                    <div className="stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <span className="mono-label">Livestock Status</span>
                            <svg className="w-5 h-5 text-accent opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <circle cx="11" cy="11" r="3" />
                                <circle cx="17" cy="8" r="2" />
                                <path d="M6 18c0-3 2.5-5 5-5s5 2 5 5" />
                                <circle cx="6" cy="10" r="2" />
                            </svg>
                        </div>
                        <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-4xl font-bold text-white font-tech tracking-tight">482</span>
                            <span className="mono-label text-gray-400">TOTAL COUNT</span>
                        </div>
                        <div className="flex items-center gap-4 font-mono text-[10px] text-gray-500">
                            <span>CTL: 210</span>
                            <span>SHP: 142</span>
                            <span>PLT: 130</span>
                        </div>
                    </div>

                    {/* Inventory Level */}
                    <div className="stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <span className="mono-label">Inventory Level</span>
                            <svg className="w-5 h-5 text-alert-yellow opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M21 8l-2-3H5L3 8v12h18V8z" />
                                <path d="M3 8h18M10 12h4" />
                            </svg>
                        </div>
                        <div className="flex items-baseline gap-2 mb-3">
                            <span className="text-4xl font-bold text-white font-tech tracking-tight">GOOD</span>
                            <span className="badge-yellow text-[10px]">12 ALERT(S)</span>
                        </div>
                        <div className="badge-red">
                            <span className="text-[10px]">CRITICAL: FUEL (20%)</span>
                        </div>
                    </div>
                </div>

                {/* AI Recommendation Panel */}
                <div className="w-72 stat-card border-accent/20 shrink-0">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-alert-red text-xs">●</span>
                        <span className="font-mono text-xs font-bold text-accent uppercase tracking-wider">AI Recommendation</span>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        Moisture levels in Sector B-04 dropped below 15%.
                        Automated irrigation recommended for 04:00 AM to minimize evaporation.
                    </p>
                    <button className="btn-accent w-full text-center">
                        Approve Schedule
                    </button>
                </div>
            </div>

            {/* ═══════ MIDDLE ROW: Satellite Map + Right Panel ═══════ */}
            <div className="flex gap-5">
                {/* Satellite Map */}
                <div className="flex-1 tech-card p-0 overflow-hidden">
                    {/* Map Header Overlays */}
                    <div className="relative h-[420px] bg-gradient-to-br from-dark-700 via-dark-600 to-dark-700 overflow-hidden">
                        {/* Simulated satellite background */}
                        <div className="absolute inset-0 opacity-30">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-900/40 via-dark-600 to-green-900/20"></div>
                            <div className="absolute top-10 left-10 w-full h-full">
                                {/* Field patterns */}
                                <div className="absolute top-8 left-16 w-48 h-36 border border-accent/20 bg-accent/5 rounded-sm"></div>
                                <div className="absolute top-32 left-[45%] w-64 h-44 border border-accent/30 bg-accent/5 rounded-sm">
                                    <div className="absolute inset-0 border-2 border-dashed border-alert-red/30"></div>
                                </div>
                            </div>
                        </div>

                        {/* Top-left HUD */}
                        <div className="absolute top-4 left-4 space-y-2 z-10">
                            <div className="bg-dark-800/90 border border-dark-300/30 px-3 py-1.5 rounded-sm">
                                <span className="font-mono text-[10px] text-accent tracking-wider">
                                    SAT-VIS: ACTIVE [34.02°N, 118.24°W]
                                </span>
                            </div>
                            <div className="bg-dark-800/90 border border-dark-300/30 px-3 py-1.5 rounded-sm">
                                <span className="font-mono text-[10px] text-gray-400 tracking-wider">
                                    ALTITUDE: 450KM | ZOOM: X12.5
                                </span>
                            </div>
                        </div>

                        {/* Top-right alert */}
                        <div className="absolute top-4 right-4 z-10">
                            <div className="bg-alert-red/10 border border-alert-red/40 px-3 py-1.5 rounded-sm flex items-center gap-2">
                                <span className="status-dot-error"></span>
                                <span className="font-mono text-[10px] text-alert-red tracking-wider">
                                    ALERT: DRY SECTOR B-04
                                </span>
                            </div>
                        </div>

                        {/* Sector Labels */}
                        <div className="absolute top-24 left-32 z-10">
                            <div className="bg-dark-800/80 border border-accent/30 px-2 py-1 rounded-sm">
                                <span className="font-mono text-[10px] text-accent">SEC-A</span>
                            </div>
                        </div>

                        <div className="absolute top-52 left-[50%] z-10">
                            <div className="space-y-0.5">
                                <div className="bg-dark-800/80 border border-alert-red/30 px-2 py-1 rounded-sm">
                                    <span className="font-mono text-[10px] text-alert-red">SEC-B</span>
                                </div>
                                <div className="bg-dark-800/80 border border-alert-red/20 px-2 py-1 rounded-sm">
                                    <span className="font-mono text-[9px] text-alert-red/60">SEC-C</span>
                                </div>
                                <div className="bg-dark-800/80 border border-alert-yellow/20 px-2 py-1 rounded-sm">
                                    <span className="font-mono text-[9px] text-alert-yellow/60">LOW-Alert</span>
                                </div>
                            </div>
                        </div>

                        {/* Grid overlay */}
                        <div className="absolute inset-0 opacity-5"
                            style={{
                                backgroundImage: 'linear-gradient(rgba(34,197,94,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.3) 1px, transparent 1px)',
                                backgroundSize: '40px 40px'
                            }}
                        ></div>

                        {/* Bottom Sector Info Panel */}
                        <div className="absolute bottom-4 right-4 z-10">
                            <div className="bg-dark-800/90 border border-dark-300/30 px-4 py-3 rounded-sm">
                                <p className="font-mono text-[10px] text-gray-400 uppercase tracking-wider mb-2">Sector Labels</p>
                                <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                                    <span className="font-mono text-[10px] text-accent">SEC A: 45% MOIST</span>
                                    <span className="font-mono text-[10px] text-alert-red">SEC B: 12% MOIST</span>
                                    <span className="font-mono text-[10px] text-accent">SEC C: 52% MOIST</span>
                                    <span className="font-mono text-[10px] text-alert-yellow">SEC D: 40% MOIST</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Weather + Activity */}
                <div className="w-72 space-y-5 shrink-0">
                    {/* 4-Day Outlook */}
                    <div className="tech-card">
                        <div className="flex items-center justify-between mb-4">
                            <span className="mono-label">4-Day Outlook</span>
                            <span className="font-mono text-[10px] text-accent">LOC: 34.02N</span>
                        </div>
                        <div className="space-y-3">
                            {[
                                { day: 'MON', icon: '☀️', high: '28°C', low: '14°C' },
                                { day: 'TUE', icon: '☀️', high: '30°C', low: '16°C' },
                                { day: 'WED', icon: '☁️', high: '24°C', low: '12°C' },
                                { day: 'THU', icon: '🌧️', high: '19°C', low: '10°C' },
                            ].map((w) => (
                                <div key={w.day} className="flex items-center justify-between">
                                    <span className="font-mono text-xs font-bold text-gray-300 w-10">{w.day}</span>
                                    <span className="text-base">{w.icon}</span>
                                    <span className="font-mono text-xs text-gray-300">
                                        {w.high} / {w.low}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Real-Time Activity */}
                    <div className="tech-card">
                        <span className="mono-label mb-4 block">Real-Time Activity</span>
                        <div className="space-y-4">
                            {[
                                {
                                    title: 'DRONE SCAN COMPLETE',
                                    time: '10:42:01',
                                    tag: 'UNIT-09',
                                    color: 'accent',
                                    dot: 'status-dot-online',
                                },
                                {
                                    title: 'SENSOR CALIBRATED',
                                    time: '10:15:44',
                                    tag: 'SNSR-44',
                                    color: 'gray-400',
                                    dot: 'status-dot-neutral',
                                },
                                {
                                    title: 'GATE 2 OPENED',
                                    time: '09:58:12',
                                    tag: 'AUTH: USER-02',
                                    color: 'white',
                                    dot: 'status-dot-online',
                                },
                                {
                                    title: 'LOW VOLTAGE ALERT',
                                    time: '08:30:00',
                                    tag: 'PUMP-02',
                                    color: 'alert-red',
                                    dot: 'status-dot-error',
                                },
                            ].map((a, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <span className={`${a.dot} mt-1.5 shrink-0`}></span>
                                    <div>
                                        <p className={`font-mono text-xs font-bold text-${a.color}`}>{a.title}</p>
                                        <p className="font-mono text-[10px] text-gray-600 mt-0.5">
                                            {a.time} | {a.tag}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
