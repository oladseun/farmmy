import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                const errMsg = Array.isArray(data.error)
                    ? data.error.map((e: any) => e.message).join(', ')
                    : data.error || 'Registration failed';
                throw new Error(errMsg);
            }

            login(data.token, data.user);
            navigate('/');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'linear-gradient(rgba(34,197,94,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.5) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            ></div>

            <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

            <div className="relative z-10 w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 bg-accent/20 border border-accent/40 rounded flex items-center justify-center">
                            <span className="text-accent text-xl">⌘</span>
                        </div>
                        <div>
                            <span className="text-accent font-bold text-xl tracking-wider">FARMMY</span>
                            <span className="text-accent/40 text-xl">.TECH</span>
                        </div>
                    </div>
                    <p className="font-mono text-xs text-gray-600 uppercase tracking-[0.3em]">
                        Create Operator Account
                    </p>
                </div>

                {/* Register Card */}
                <div className="tech-card border-dark-300/30">
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-white tracking-wider uppercase">Request Access</h2>
                        <p className="font-mono text-[10px] text-gray-500 mt-1 uppercase tracking-wider">
                            Register new operator credentials
                        </p>
                    </div>

                    {error && (
                        <div className="mb-4 p-3 bg-alert-red/10 border border-alert-red/30 rounded-sm flex items-center gap-2">
                            <span className="status-dot-error shrink-0"></span>
                            <span className="font-mono text-xs text-alert-red">{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mono-label mb-2 block">Operator Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="input-tech"
                                placeholder="Chief Agronomist"
                                required
                            />
                        </div>

                        <div>
                            <label className="mono-label mb-2 block">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-tech"
                                placeholder="operator@farmmy.tech"
                                required
                            />
                        </div>

                        <div>
                            <label className="mono-label mb-2 block">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-tech"
                                placeholder="••••••••••••"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`btn-accent w-full text-center py-3 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {loading ? '▶ PROCESSING...' : '▶ CREATE OPERATOR'}
                        </button>
                    </form>

                    <div className="mt-6 pt-4 border-t border-dark-300/30 text-center">
                        <p className="font-mono text-[10px] text-gray-500">
                            HAVE AN ACCOUNT? {' '}
                            <Link to="/login" className="text-accent hover:text-accent-bright transition-colors">
                                ACCESS CONSOLE
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="text-center mt-6">
                    <p className="font-mono text-[9px] text-gray-700">
                        AES-256 ENCRYPTED | TLS 1.3 | FARMMY TECHNOLOGIES INC.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
