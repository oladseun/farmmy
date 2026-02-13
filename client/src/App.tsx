import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import FlockList from './pages/FlockList';
import FlockForm from './pages/FlockForm';
import FlockDetails from './pages/FlockDetails';
import DailyRecords from './pages/DailyRecords';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route element={<ProtectedRoute />}>
                        <Route element={<DashboardLayout />}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/crops" element={
                                <div className="text-center py-20">
                                    <span className="text-4xl mb-4 block">◈</span>
                                    <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-2">Crops Module</h2>
                                    <p className="font-mono text-xs text-gray-500">INITIALIZING...</p>
                                </div>
                            } />
                            <Route path="/livestock" element={<FlockList />} />
                            <Route path="/livestock/new" element={<FlockForm />} />
                            <Route path="/livestock/:id" element={<FlockDetails />} />
                            <Route path="/livestock/:id/edit" element={<FlockForm />} />
                            <Route path="/livestock/:flockId/records" element={<DailyRecords />} />
                            <Route path="/inventory" element={
                                <div className="text-center py-20">
                                    <span className="text-4xl mb-4 block">☰</span>
                                    <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-2">Inventory Module</h2>
                                    <p className="font-mono text-xs text-gray-500">INITIALIZING...</p>
                                </div>
                            } />
                            <Route path="/ai-chat" element={
                                <div className="text-center py-20">
                                    <span className="text-4xl mb-4 block">◎</span>
                                    <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-2">AI Assistant</h2>
                                    <p className="font-mono text-xs text-gray-500">INITIALIZING...</p>
                                </div>
                            } />
                            <Route path="/settings" element={
                                <div className="text-center py-20">
                                    <span className="text-4xl mb-4 block">⚙️</span>
                                    <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-2">Settings</h2>
                                    <p className="font-mono text-xs text-gray-500">INITIALIZING...</p>
                                </div>
                            } />
                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
