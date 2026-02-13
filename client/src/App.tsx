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
import InventoryList from './pages/InventoryList';
import InventoryForm from './pages/InventoryForm';
import CropList from './pages/CropList';
import CropForm from './pages/CropForm';
import AIChat from './pages/AIChat';
import Settings from './pages/Settings';
import Financials from './pages/Financials';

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
                            <Route path="/crops" element={<CropList />} />
                            <Route path="/crops/new" element={<CropForm />} />
                            <Route path="/crops/:id/edit" element={<CropForm />} />
                            <Route path="/livestock" element={<FlockList />} />
                            <Route path="/livestock/new" element={<FlockForm />} />
                            <Route path="/livestock/:id" element={<FlockDetails />} />
                            <Route path="/livestock/:id/edit" element={<FlockForm />} />
                            <Route path="/livestock/:flockId/records" element={<DailyRecords />} />
                            <Route path="/inventory" element={<InventoryList />} />
                            <Route path="/inventory/new" element={<InventoryForm />} />
                            <Route path="/inventory/:id/edit" element={<InventoryForm />} />
                            <Route path="/ai-chat" element={<AIChat />} />
                            <Route path="/financials" element={<Financials />} />
                            <Route path="/settings" element={<Settings />} />
                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
