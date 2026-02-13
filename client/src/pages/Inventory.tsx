export default function Inventory() {
    const items = [
        { name: 'Fertilizer', category: 'Supplies', quantity: 45, unit: 'bags', status: 'In Stock' },
        { name: 'Seeds (Corn)', category: 'Seeds', quantity: 8, unit: 'kg', status: 'Low Stock' },
        { name: 'Animal Feed', category: 'Feed', quantity: 120, unit: 'kg', status: 'In Stock' },
        { name: 'Pesticide', category: 'Chemicals', quantity: 15, unit: 'liters', status: 'In Stock' },
    ]

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
                    <p className="text-gray-500 mt-1">Track your farm supplies and materials</p>
                </div>
                <button className="btn-primary">+ Add Item</button>
            </div>

            <div className="card">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Item Name</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Quantity</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item.name} className="border-b border-gray-100 hover:bg-gray-50">
                                    <td className="py-3 px-4 font-medium text-gray-900">{item.name}</td>
                                    <td className="py-3 px-4 text-gray-600">{item.category}</td>
                                    <td className="py-3 px-4 text-gray-900">{item.quantity} {item.unit}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === 'Low Stock'
                                                ? 'bg-red-100 text-red-700'
                                                : 'bg-green-100 text-green-700'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </td>
                                    <td className="py-3 px-4">
                                        <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
