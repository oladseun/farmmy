import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Settings = () => {
    const { user, token, login } = useAuth();

    // Profile form
    const [profileForm, setProfileForm] = useState({ name: '', email: '' });
    const [profileLoading, setProfileLoading] = useState(false);
    const [profileMsg, setProfileMsg] = useState({ type: '', text: '' });

    // Password form
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [passwordMsg, setPasswordMsg] = useState({ type: '', text: '' });

    // Account info
    const [accountInfo, setAccountInfo] = useState<any>(null);

    useEffect(() => {
        if (user) {
            setProfileForm({ name: user.name, email: user.email });
        }
        fetchAccountInfo();
    }, [user]);

    const fetchAccountInfo = async () => {
        try {
            const res = await fetch(`${API}/auth/me`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                const data = await res.json();
                setAccountInfo(data);
            }
        } catch { }
    };

    const handleProfileSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setProfileLoading(true);
        setProfileMsg({ type: '', text: '' });

        try {
            const res = await fetch(`${API}/auth/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(profileForm),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to update profile');

            // Update local auth context
            login(token!, { id: data.id, name: data.name, email: data.email });
            setProfileMsg({ type: 'success', text: 'Profile updated successfully' });
        } catch (err: any) {
            setProfileMsg({ type: 'error', text: err.message });
        } finally {
            setProfileLoading(false);
        }
    };

    const handlePasswordSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordLoading(true);
        setPasswordMsg({ type: '', text: '' });

        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            setPasswordMsg({ type: 'error', text: 'New passwords do not match' });
            setPasswordLoading(false);
            return;
        }

        if (passwordForm.newPassword.length < 8) {
            setPasswordMsg({ type: 'error', text: 'New password must be at least 8 characters' });
            setPasswordLoading(false);
            return;
        }

        try {
            const res = await fetch(`${API}/auth/password`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    currentPassword: passwordForm.currentPassword,
                    newPassword: passwordForm.newPassword,
                }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to change password');

            setPasswordMsg({ type: 'success', text: 'Password changed successfully' });
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (err: any) {
            setPasswordMsg({ type: 'error', text: err.message });
        } finally {
            setPasswordLoading(false);
        }
    };

    return (
        <div className="space-y-5 max-w-3xl">
            {/* ═══════ HEADER ═══════ */}
            <div>
                <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12.22 2h-.44a2 2 0 00-2 2v.18a2 2 0 01-1 1.73l-.43.25a2 2 0 01-2 0l-.15-.08a2 2 0 00-2.73.73l-.22.38a2 2 0 00.73 2.73l.15.1a2 2 0 011 1.72v.51a2 2 0 01-1 1.74l-.15.09a2 2 0 00-.73 2.73l.22.38a2 2 0 002.73.73l.15-.08a2 2 0 012 0l.43.25a2 2 0 011 1.73V20a2 2 0 002 2h.44a2 2 0 002-2v-.18a2 2 0 011-1.73l.43-.25a2 2 0 012 0l.15.08a2 2 0 002.73-.73l.22-.39a2 2 0 00-.73-2.73l-.15-.08a2 2 0 01-1-1.74v-.5a2 2 0 011-1.74l.15-.09a2 2 0 00.73-2.73l-.22-.38a2 2 0 00-2.73-.73l-.15.08a2 2 0 01-2 0l-.43-.25a2 2 0 01-1-1.73V4a2 2 0 00-2-2z" />
                        <circle cx="12" cy="12" r="3" />
                    </svg>
                    <h1 className="text-xl font-bold text-white uppercase tracking-wider">
                        System Settings
                    </h1>
                </div>
                <p className="mono-label mt-1">ACCOUNT CONFIGURATION & SECURITY MANAGEMENT</p>
            </div>

            {/* ═══════ ACCOUNT OVERVIEW CARD ═══════ */}
            <div className="tech-card">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-dark-300/30">
                    <span className="status-dot-online"></span>
                    <span className="mono-label text-[10px] text-accent">ACCOUNT OVERVIEW</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Account ID</span>
                        <p className="font-mono text-xs text-white mt-1 truncate">
                            {accountInfo?.id || user?.id || '—'}
                        </p>
                    </div>
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Role</span>
                        <p className="font-mono text-xs text-accent mt-1 uppercase">
                            {accountInfo?.role || 'USER'}
                        </p>
                    </div>
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Member Since</span>
                        <p className="font-mono text-xs text-white mt-1">
                            {accountInfo?.createdAt
                                ? new Date(accountInfo.createdAt).toLocaleDateString('en-US', {
                                    year: 'numeric', month: 'short', day: 'numeric'
                                })
                                : '—'
                            }
                        </p>
                    </div>
                    <div className="stat-card">
                        <span className="mono-label text-[10px]">Status</span>
                        <div className="flex items-center gap-1.5 mt-1">
                            <span className="status-dot-online"></span>
                            <span className="font-mono text-xs text-green-400">ACTIVE</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ═══════ PROFILE SETTINGS ═══════ */}
            <div className="tech-card">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-dark-300/30">
                    <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="mono-label text-[10px] text-accent">PROFILE CONFIGURATION</span>
                </div>

                {profileMsg.text && (
                    <div className={`mb-4 p-3 rounded-sm border ${profileMsg.type === 'success'
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-red-500/10 border-red-500/30'
                        }`}>
                        <span className={`font-mono text-sm ${profileMsg.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                            {profileMsg.text}
                        </span>
                    </div>
                )}

                <form onSubmit={handleProfileSubmit} className="space-y-4">
                    <div>
                        <label className="mono-label text-[10px] block mb-2">Display Name</label>
                        <input
                            type="text"
                            value={profileForm.name}
                            onChange={e => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                            className="input-tech"
                            required
                            minLength={2}
                        />
                    </div>

                    <div>
                        <label className="mono-label text-[10px] block mb-2">Email Address</label>
                        <input
                            type="email"
                            value={profileForm.email}
                            onChange={e => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                            className="input-tech"
                            required
                        />
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={profileLoading}
                            className="btn-accent flex items-center gap-2 disabled:opacity-50"
                        >
                            {profileLoading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                                    Updating...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 13l4 4L19 7" />
                                    </svg>
                                    Save Profile
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* ═══════ PASSWORD CHANGE ═══════ */}
            <div className="tech-card">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-dark-300/30">
                    <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    <span className="mono-label text-[10px] text-accent">SECURITY — PASSWORD CHANGE</span>
                </div>

                {passwordMsg.text && (
                    <div className={`mb-4 p-3 rounded-sm border ${passwordMsg.type === 'success'
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-red-500/10 border-red-500/30'
                        }`}>
                        <span className={`font-mono text-sm ${passwordMsg.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                            {passwordMsg.text}
                        </span>
                    </div>
                )}

                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                    <div>
                        <label className="mono-label text-[10px] block mb-2">Current Password</label>
                        <input
                            type="password"
                            value={passwordForm.currentPassword}
                            onChange={e => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                            className="input-tech"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mono-label text-[10px] block mb-2">New Password</label>
                            <input
                                type="password"
                                value={passwordForm.newPassword}
                                onChange={e => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                                className="input-tech"
                                required
                                minLength={8}
                            />
                        </div>
                        <div>
                            <label className="mono-label text-[10px] block mb-2">Confirm New Password</label>
                            <input
                                type="password"
                                value={passwordForm.confirmPassword}
                                onChange={e => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                                className="input-tech"
                                required
                                minLength={8}
                            />
                        </div>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={passwordLoading}
                            className="btn-accent flex items-center gap-2 disabled:opacity-50"
                        >
                            {passwordLoading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin"></div>
                                    Processing...
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                        <path d="M7 11V7a5 5 0 0110 0v4" />
                                    </svg>
                                    Change Password
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {/* ═══════ SYSTEM INFO BAR ═══════ */}
            <div className="flex items-center justify-between px-3 py-2">
                <span className="font-mono text-[10px] text-gray-600">
                    PROTOCOL: SETTINGS-CFG-v1
                </span>
                <span className="font-mono text-[10px] text-gray-600">
                    ENCRYPTION: AES-256 | HASH: BCRYPT-10
                </span>
            </div>
        </div>
    );
};

export default Settings;
