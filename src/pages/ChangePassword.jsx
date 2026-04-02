import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import BackgroundAnimation from '../components/ui/BackgroundAnimation';
import { usePortal } from '../context/PortalContext';

const ChangePassword = () => {
    const navigate = useNavigate();
    const { currentUser, changePassword, logout } = usePortal();

    const [currentPwd, setCurrentPwd] = useState('');
    const [newPwd, setNewPwd] = useState('');
    const [confirmPwd, setConfirmPwd] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (newPwd.length < 6) {
            setError('New password must be at least 6 characters.');
            return;
        }
        if (newPwd !== confirmPwd) {
            setError('New passwords do not match.');
            return;
        }

        setLoading(true);
        const result = await changePassword(currentPwd, newPwd);
        setLoading(false);

        if (result.success) {
            setSuccess('Password changed successfully! Redirecting...');
            setTimeout(() => {
                if (currentUser?.role === 'salesman') {
                    navigate('/salesman-dashboard');
                } else {
                    navigate('/customer-portal');
                }
            }, 2000);
        } else {
            setError(result.error || 'Failed to change password.');
        }
    };

    return (
        <BackgroundAnimation>
            <div className="min-h-screen relative flex flex-col justify-center py-12 sm:px-6 lg:px-8 overflow-hidden">
                <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
                        Change Password
                    </h2>
                    <p className="mt-2 text-sm text-blue-200">
                        Welcome, {currentUser?.name || 'User'}. Update your password below.
                    </p>
                </div>

                <div className="relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="glass-card py-8 px-4 sm:px-10">
                        {error && <div className="text-red-400 text-sm bg-red-900/30 p-3 rounded mb-4">{error}</div>}
                        {success && <div className="text-green-400 text-sm bg-green-900/30 p-3 rounded mb-4">{success}</div>}

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <Input
                                label="Current Password"
                                id="current-password"
                                type="password"
                                required
                                value={currentPwd}
                                onChange={e => setCurrentPwd(e.target.value)}
                                dark
                            />
                            <Input
                                label="New Password"
                                id="new-password"
                                type="password"
                                required
                                value={newPwd}
                                onChange={e => setNewPwd(e.target.value)}
                                dark
                                placeholder="Min 6 characters"
                            />
                            <Input
                                label="Confirm New Password"
                                id="confirm-password"
                                type="password"
                                required
                                value={confirmPwd}
                                onChange={e => setConfirmPwd(e.target.value)}
                                dark
                            />

                            <Button type="submit" variant="gradient" className="w-full mt-4 py-3 text-lg font-bold" disabled={loading}>
                                {loading ? 'Changing...' : 'Change Password'}
                            </Button>
                        </form>

                        <div className="mt-6 text-center">
                            <button
                                onClick={() => navigate(-1)}
                                className="text-blue-300/80 text-sm hover:text-white transition-colors"
                            >
                                ← Go Back
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </BackgroundAnimation>
    );
};

export default ChangePassword;
