export default function Header() {
    return (
        <header className="bg-white border-b border-gray-200 px-6 py-3">
            <div className="flex items-center justify-between">
                {/* Search Bar */}
                <div className="flex-1 max-w-md">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                        <input
                            type="text"
                            placeholder="Search resources..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Notifications */}
                    <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <span className="text-xl">🔔</span>
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    {/* New Task Button */}
                    <button className="bg-primary-500 hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2">
                        <span>+</span>
                        <span>New Task</span>
                    </button>

                    {/* User Profile */}
                    <div className="flex items-center gap-3 ml-2">
                        <div className="w-9 h-9 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                            DM
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-700">David Miller</p>
                            <p className="text-xs text-gray-500">Farm Owner</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
