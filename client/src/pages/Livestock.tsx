export default function Livestock() {
    const animals = [
        { type: 'Cows', count: 24, health: 'Good', lastCheckup: '2024-02-10' },
        { type: 'Chickens', count: 150, health: 'Excellent', lastCheckup: '2024-02-11' },
        { type: 'Goats', count: 12, health: 'Good', lastCheckup: '2024-02-09' },
    ]

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Livestock Management</h1>
                    <p className="text-gray-500 mt-1">Monitor your animals' health and status</p>
                </div>
                <button className="btn-primary">+ Add Livestock</button>
            </div>

            <div className="space-y-4">
                {animals.map((animal) => (
                    <div key={animal.type} className="card hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-3xl">
                                    {animal.type === 'Cows' ? '🐄' : animal.type === 'Chickens' ? '🐔' : '🐐'}
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900">{animal.type}</h3>
                                    <p className="text-sm text-gray-500">Total: {animal.count} animals</p>
                                </div>
                            </div>

                            <div className="flex gap-8">
                                <div>
                                    <p className="text-sm text-gray-600">Health Status</p>
                                    <p className="text-lg font-semibold text-primary-600">{animal.health}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Last Checkup</p>
                                    <p className="text-lg font-medium text-gray-900">{animal.lastCheckup}</p>
                                </div>
                                <button className="btn-secondary">View Details</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
