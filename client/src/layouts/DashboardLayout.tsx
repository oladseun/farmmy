import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navigation = [
    { name: 'Dashboard', href: '/', icon: '▣' },
    { name: 'Crops', href: '/crops', icon: '◈' },
    { name: 'Livestock', href: '/livestock', icon: '◉' },
    { name: 'Inventory', href: '/inventory', icon: '☰', badge: 12 },
    { name: 'AI Assistant', href: '/ai-chat', icon: '◎' },
    { name: 'Settings', href: '/settings', icon: '⚙️' },
];

const DashboardLayout = () => {
    const { user, logout } = useAuth();

    return (
        <div className="flex h-screen bg-dark-900 text-gray-300 overflow-hidden">
            {/* ═══ SIDEBAR ═══ */}
            <aside className="w-52 bg-dark-800 border-r border-dark-300/30 flex flex-col shrink-0">
                {/* Logo */}
                <div className="h-14 flex items-center px-5 border-b border-dark-300/30">
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-accent/20 border border-accent/40 rounded flex items-center justify-center">
                            <span className="text-accent text-sm">⌘</span>
                        </div>
                        <div>
                            <span className="text-accent font-bold text-sm tracking-wider">FARMMY</span>
                            <span className="text-accent/40 text-sm">.TECH</span>
                        </div>
                    </div>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 py-4">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.href}
                            end={item.href === '/'}
                            className={({ isActive }) =>
                                isActive ? 'nav-item-active' : 'nav-item'
                            }
                        >
                            <span className="text-base font-mono">{item.icon}</span>
                            <span className="text-sm font-medium tracking-wide">{item.name}</span>
                            {item.badge && (
                                <span className="ml-auto bg-alert-red/20 text-alert-red text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full border border-alert-red/30">
                                    {item.badge}
                                </span>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* System Status Footer */}
                <div className="px-4 py-3 border-t border-dark-300/30 bg-dark-900/50">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="status-dot-online"></span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-accent">System Online</span>
                    </div>
                    <div className="font-mono text-[9px] text-gray-600 space-y-0.5 leading-relaxed">
                        <p>LAT: -34.6937</p>
                        <p>LON: -58.3816</p>
                        <p>SYNC: 0.4ms</p>
                    </div>
                </div>
            </aside>

            {/* ═══ MAIN SECTION ═══ */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <header className="h-14 bg-dark-800/80 backdrop-blur border-b border-dark-300/30 flex items-center justify-between px-6 shrink-0 relative z-50">
                    {/* Search */}
                    <div className="flex items-center gap-3 flex-1 max-w-xl">
                        <div className="flex items-center gap-3 w-full px-4 py-2 bg-dark-700/50 border border-dark-300/40 rounded-sm">
                            <svg className="w-4 h-4 text-gray-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <path d="M21 21l-4.35-4.35" />
                            </svg>
                            <input
                                type="text"
                                placeholder="Search coordinates, sensors, or alerts..."
                                className="bg-transparent border-none outline-none text-sm text-gray-300 placeholder-gray-600 w-full font-mono"
                            />
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-4">
                        {/* Notifications */}
                        <button
                            onClick={() => alert('Notifications system offline - connecting to satellite feed...')}
                            className="text-gray-500 hover:text-accent transition-colors relative p-1"
                            title="Notifications"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                            </svg>
                            <span className="absolute top-0 right-0 w-2 h-2 bg-alert-red rounded-full"></span>
                        </button>

                        {/* Settings */}
                        <NavLink
                            to="/settings"
                            className={({ isActive }) =>
                                `text-gray-500 hover:text-accent transition-colors p-1 ${isActive ? 'text-accent' : ''}`
                            }
                            title="Settings"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 00-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1112 8.4a3.6 3.6 0 010 7.2z" />
                            </svg>
                        </NavLink>

                        {/* Divider */}
                        <div className="w-px h-6 bg-dark-300/50"></div>

                        {/* User Profile */}
                        <div className="flex items-center gap-3 group relative cursor-pointer">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-semibold text-gray-200 uppercase tracking-wider">
                                    {user?.name || 'Chief Agronomist'}
                                </p>
                                <p className="text-[10px] font-mono text-gray-500">
                                    ID: FARM-{(user?.id || '0000').slice(-4).toUpperCase()}
                                </p>
                            </div>
                            <div className="w-8 h-8 rounded bg-dark-500 border border-dark-300/50 flex items-center justify-center overflow-hidden">
                                <span className="text-accent font-bold text-sm">
                                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                                </span>
                            </div>

                            {/* Dropdown */}
                            <div className="absolute right-0 top-full mt-2 w-44 bg-[#111d17] border border-dark-300/50 rounded-sm shadow-2xl py-1 hidden group-hover:block z-50 backdrop-blur-none">
                                <a href="#" className="block px-4 py-2 text-xs font-mono text-gray-400 hover:bg-accent/10 hover:text-accent">PROFILE</a>
                                <a href="#" className="block px-4 py-2 text-xs font-mono text-gray-400 hover:bg-accent/10 hover:text-accent">SETTINGS</a>
                                <div className="border-t border-dark-300/30 my-1"></div>
                                <button
                                    onClick={logout}
                                    className="block w-full text-left px-4 py-2 text-xs font-mono text-alert-red hover:bg-alert-red/10"
                                >
                                    SIGN OUT
                                </button>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-5">
                    <Outlet />
                </main>

                {/* Footer Status Bar */}
                <footer className="h-8 bg-dark-800/80 border-t border-dark-300/30 flex items-center justify-between px-6 shrink-0">
                    <span className="font-mono text-[10px] text-gray-600">
                        © {new Date().getFullYear()} FARMMY TECHNOLOGIES INC.
                    </span>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-1.5">
                            <span className="status-dot-online"></span>
                            <span className="font-mono text-[10px] text-gray-500">CLOUD LINK: STABLE</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="status-dot-online"></span>
                            <span className="font-mono text-[10px] text-gray-500">DATA ENCRYPTION: AES-256</span>
                        </div>
                        <span className="font-mono text-[10px] text-gray-600">V2.4.0-STABLE</span>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default DashboardLayout;
