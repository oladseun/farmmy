export default function Crops() {
    const crops = [
        { name: 'Tomatoes', field: 'Field A', planted: '2024-01-15', status: 'Growing', health: 95 },
        { name: 'Corn', field: 'Field B', planted: '2024-01-20', status: 'Growing', health: 88 },
        { name: 'Wheat', field: 'Field C', planted: '2024-02-01', status: 'Seedling', health: 92 },
    ]

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Crops Management</h1>
                    <p className="text-gray-500 mt-1">Track and manage your crops</p>
                </div>
                <button className="btn-primary">+ Add New Crop</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {crops.map((crop) => (
                    <div key={crop.name} className="card hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">{crop.name}</h3>
                                <p className="text-sm text-gray-500">{crop.field}</p>
                            </div>
                            <span className="text-2xl">🌾</span>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Planted:</span>
                                <span className="font-medium">{crop.planted}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Status:</span>
                                <span className="font-medium text-primary-600">{crop.status}</span>
                            </div>
                            <div className="mt-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600">Health:</span>
                                    <span className="font-medium">{crop.health}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-primary-500 h-2 rounded-full transition-all"
                                        style={{ width: `${crop.health}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
