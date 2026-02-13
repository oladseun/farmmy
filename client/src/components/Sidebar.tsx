import { Link, useLocation } from 'react-router-dom'

const navigation = [
    { name: 'Dashboard', href: '/', icon: '📊' },
    { name: 'Crops', href: '/crops', icon: '🌾' },
    { name: 'Livestock', href: '/livestock', icon: '🐄' },
    { name: 'Inventory', href: '/inventory', icon: '📦' },
    { name: 'AI Assistant', href: '/ai-assistant', icon: '🤖' },
]

export default function Sidebar() {
    const location = useLocation()

    return (
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
            <div className="p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-primary-600">🌱 Farmmy</h1>
                <p className="text-sm text-gray-500 mt-1">Smart Farm Management</p>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navigation.map((item) => {
                    const isActive = location.pathname === item.href
                    return (
                        <Link
                            key={item.name}
                            to={item.href}
                            className={`
                flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                ${isActive
                                    ? 'bg-primary-50 text-primary-700 font-medium'
                                    : 'text-gray-700 hover:bg-gray-50'
                                }
              `}
                        >
                            <span className="text-xl">{item.icon}</span>
                            <span>{item.name}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-gray-200">
                <div className="card !p-4">
                    <p className="text-xs font-medium text-gray-600">MVP Version</p>
                    <p className="text-xs text-gray-500 mt-1">100% Free Stack</p>
                </div>
            </div>
        </div>
    )
}
