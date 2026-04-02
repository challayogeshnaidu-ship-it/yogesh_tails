import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import BackgroundAnimation from '../components/ui/BackgroundAnimation';
import { usePortal } from '../context/PortalContext';

const Login = () => {
    const navigate = useNavigate();
    const { role: urlRole } = useParams();
    const { login, signup, requestCredentials, setShowCheckInPopup } = usePortal();

    // Determine initial mode from URL
    const getInitialTab = () => {
        if (urlRole === 'salesman') return 'salesman';
        if (urlRole === 'dealer') return 'dealer';
        return 'customer'; // default
    };

    const [activeTab, setActiveTab] = useState(getInitialTab());
    const [isSignUp, setIsSignUp] = useState(false); // toggle for customer signup vs login
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    // Customer fields
    const [customerName, setCustomerName] = useState('');
    const [customerEmail, setCustomerEmail] = useState('');
    const [customerPassword, setCustomerPassword] = useState('');

    // Salesman fields
    const [salesmanEmail, setSalesmanEmail] = useState('');
    const [salesmanPassword, setSalesmanPassword] = useState('');

    // Dealer login fields
    const [dealerEmail, setDealerEmail] = useState('');
    const [dealerPassword, setDealerPassword] = useState('');

    // Credential request fields
    const [showCredRequest, setShowCredRequest] = useState(false);
    const [credName, setCredName] = useState('');
    const [credEmail, setCredEmail] = useState('');
    const [credPhone, setCredPhone] = useState('');
    const [credCompany, setCredCompany] = useState('');
    const [credPassword, setCredPassword] = useState('');

    const clearErrors = () => { setError(''); setSuccess(''); };

    // ── Customer Login ──
    const handleCustomerLogin = async (e) => {
        e.preventDefault();
        clearErrors();
        if (!customerEmail.endsWith('@gmail.com')) {
            setError('Only @gmail.com emails are allowed.');
            return;
        }
        setLoading(true);
        const result = await login(customerEmail, customerPassword);
        setLoading(false);
        if (result.success) {
            setShowCheckInPopup(true);
            navigate('/tile-catalog');
        } else {
            setError(result.error || 'Invalid credentials');
        }
    };

    // ── Customer Signup ──
    const handleCustomerSignup = async (e) => {
        e.preventDefault();
        clearErrors();
        if (!customerEmail.endsWith('@gmail.com')) {
            setError('Only @gmail.com emails are allowed for sign up.');
            return;
        }
        if (customerPassword.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        setLoading(true);
        const result = await signup(customerName, customerEmail, customerPassword);
        setLoading(false);
        if (result.success) {
            setShowCheckInPopup(true);
            navigate('/tile-catalog');
        } else {
            setError(result.error || 'Sign up failed.');
        }
    };

    // ── Salesman Login ──
    const handleSalesmanLogin = async (e) => {
        e.preventDefault();
        clearErrors();
        setLoading(true);
        const result = await login(salesmanEmail, salesmanPassword);
        setLoading(false);
        if (result.success) {
            navigate('/salesman-dashboard');
        } else {
            setError(result.error || 'Invalid credentials');
        }
    };

    // ── Dealer Login ──
    const handleDealerLogin = async (e) => {
        e.preventDefault();
        clearErrors();
        setLoading(true);
        const result = await login(dealerEmail, dealerPassword);
        setLoading(false);
        if (result.success) {
            setShowCheckInPopup(true);
            navigate('/customer-portal');
        } else {
            setError(result.error || 'Invalid credentials');
        }
    };

    // ── Request Credentials ──
    const handleCredentialRequest = async (e) => {
        e.preventDefault();
        clearErrors();
        if (credPassword.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        setLoading(true);
        const result = await requestCredentials(credName, credEmail, credPhone, credCompany, credPassword);
        setLoading(false);
        if (result.success) {
            setSuccess(result.message || 'Request submitted! Once the salesman approves, you can login with your email and password.');
            setShowCredRequest(false);
            setCredName(''); setCredEmail(''); setCredPhone(''); setCredCompany(''); setCredPassword('');
        } else {
            setError(result.error || 'Request failed.');
        }
    };

    const tabs = [
        { key: 'customer', label: 'Customer' },
        { key: 'salesman', label: 'Salesman' },
        { key: 'dealer', label: 'Request a Deal' },
    ];

    return (
        <BackgroundAnimation>
            <div className="min-h-screen relative flex flex-col justify-center py-12 sm:px-6 lg:px-8 overflow-hidden">
                <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
                        Orientbell Smart Portal
                    </h2>
                    <p className="mt-2 text-sm text-blue-200">Select your portal to continue</p>
                </div>

                {/* Tab Selector */}
                <div className="relative z-10 mt-6 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="flex rounded-xl overflow-hidden border border-white/20 backdrop-blur-md">
                        {tabs.map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => { setActiveTab(tab.key); clearErrors(); setShowCredRequest(false); }}
                                className={`flex-1 py-3 text-sm font-bold transition-all ${activeTab === tab.key
                                    ? 'bg-white/20 text-white shadow-inner'
                                    : 'text-white/60 hover:bg-white/10 hover:text-white/80'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="relative z-10 mt-6 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="glass-card py-8 px-4 sm:px-10">
                        {error && <div className="text-red-400 text-sm bg-red-900/30 p-3 rounded mb-4">{error}</div>}
                        {success && <div className="text-green-400 text-sm bg-green-900/30 p-3 rounded mb-4">{success}</div>}

                        {/* ═══ CUSTOMER TAB ═══ */}
                        {activeTab === 'customer' && (
                            <>
                                {/* Signup / Login toggle */}
                                <div className="flex mb-6 rounded-lg overflow-hidden border border-white/20">
                                    <button onClick={() => { setIsSignUp(false); clearErrors(); }} className={`flex-1 py-2 text-sm font-bold transition-all ${!isSignUp ? 'bg-white/20 text-white' : 'text-white/60 hover:bg-white/10'}`}>
                                        Login
                                    </button>
                                    <button onClick={() => { setIsSignUp(true); clearErrors(); }} className={`flex-1 py-2 text-sm font-bold transition-all ${isSignUp ? 'bg-white/20 text-white' : 'text-white/60 hover:bg-white/10'}`}>
                                        Sign Up
                                    </button>
                                </div>

                                {isSignUp ? (
                                    <form className="space-y-5" onSubmit={handleCustomerSignup}>
                                        <Input label="Full Name" id="cust-name" required value={customerName} onChange={e => setCustomerName(e.target.value)} dark placeholder="Your full name" />
                                        <Input label="Gmail Address" id="cust-email" type="email" required value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} dark placeholder="you@gmail.com" />
                                        <Input label="Password" id="cust-pass" type="password" required value={customerPassword} onChange={e => setCustomerPassword(e.target.value)} dark placeholder="Min 6 characters" />
                                        <Button type="submit" variant="gradient" className="w-full mt-4 py-3 text-lg font-bold" disabled={loading}>
                                            {loading ? 'Creating Account...' : 'Create Account'}
                                        </Button>
                                    </form>
                                ) : (
                                    <form className="space-y-5" onSubmit={handleCustomerLogin}>
                                        <Input label="Gmail Address" id="cust-email-login" type="email" required value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} dark placeholder="you@gmail.com" />
                                        <Input label="Password" id="cust-pass-login" type="password" required value={customerPassword} onChange={e => setCustomerPassword(e.target.value)} dark />
                                        <Button type="submit" variant="gradient" className="w-full mt-4 py-3 text-lg font-bold" disabled={loading}>
                                            {loading ? 'Signing In...' : 'Sign In'}
                                        </Button>
                                    </form>
                                )}
                                <p className="text-xs text-blue-300/70 mt-4 text-center">Only @gmail.com addresses accepted</p>
                            </>
                        )}

                        {/* ═══ SALESMAN TAB ═══ */}
                        {activeTab === 'salesman' && (
                            <form className="space-y-5" onSubmit={handleSalesmanLogin}>
                                <Input label="Username (Email)" id="sales-email" type="email" required value={salesmanEmail} onChange={e => setSalesmanEmail(e.target.value)} dark placeholder="kedharnaidu@tiles.in" />
                                <Input label="Password" id="sales-pass" type="password" required value={salesmanPassword} onChange={e => setSalesmanPassword(e.target.value)} dark />
                                <Button type="submit" variant="gradient" className="w-full mt-4 py-3 text-lg font-bold" disabled={loading}>
                                    {loading ? 'Signing In...' : 'Sign In as Salesman'}
                                </Button>
                            </form>
                        )}

                        {/* ═══ DEALER / REQUEST A DEAL TAB ═══ */}
                        {activeTab === 'dealer' && (
                            <>
                                {!showCredRequest ? (
                                    <>
                                        <h3 className="text-white text-lg font-bold mb-2">Dealer Login</h3>
                                        <p className="text-blue-200/70 text-sm mb-5">Login with credentials provided by your salesman.</p>
                                        <form className="space-y-5" onSubmit={handleDealerLogin}>
                                            <Input label="Email" id="dealer-email" type="email" required value={dealerEmail} onChange={e => setDealerEmail(e.target.value)} dark placeholder="Your dealer email" />
                                            <Input label="Password" id="dealer-pass" type="password" required value={dealerPassword} onChange={e => setDealerPassword(e.target.value)} dark />
                                            <Button type="submit" variant="gradient" className="w-full mt-4 py-3 text-lg font-bold" disabled={loading}>
                                                {loading ? 'Signing In...' : 'Login & Make a Deal'}
                                            </Button>
                                        </form>
                                        <div className="mt-6 border-t border-white/10 pt-5 text-center">
                                            <p className="text-blue-200/70 text-sm mb-3">Don't have login credentials?</p>
                                            <Button variant="outline-dark" className="w-full py-2.5 font-bold" onClick={() => { setShowCredRequest(true); clearErrors(); }}>
                                                Request Login Credentials
                                            </Button>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <h3 className="text-white text-lg font-bold mb-2">Request Credentials</h3>
                                        <p className="text-blue-200/70 text-sm mb-5">Fill in your details and choose a password. Once approved by the salesman, you can login.</p>
                                        <form className="space-y-4" onSubmit={handleCredentialRequest}>
                                            <Input label="Full Name" id="cred-name" required value={credName} onChange={e => setCredName(e.target.value)} dark placeholder="Your full name" />
                                            <Input label="Email Address" id="cred-email" type="email" required value={credEmail} onChange={e => setCredEmail(e.target.value)} dark placeholder="your@email.com" />
                                            <Input label="Phone Number" id="cred-phone" type="tel" required value={credPhone} onChange={e => setCredPhone(e.target.value)} dark placeholder="+91 XXXXX XXXXX" />
                                            <Input label="Company Name (optional)" id="cred-company" value={credCompany} onChange={e => setCredCompany(e.target.value)} dark placeholder="Your company" />
                                            <Input label="Choose Password" id="cred-password" type="password" required value={credPassword} onChange={e => setCredPassword(e.target.value)} dark placeholder="Min 6 characters" />
                                            <Button type="submit" variant="gradient" className="w-full mt-2 py-3 text-lg font-bold" disabled={loading}>
                                                {loading ? 'Submitting...' : 'Submit Request'}
                                            </Button>
                                        </form>
                                        <button onClick={() => { setShowCredRequest(false); clearErrors(); }} className="mt-4 text-blue-300/80 text-sm hover:text-white transition-colors w-full text-center">
                                            ← Back to Dealer Login
                                        </button>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </BackgroundAnimation>
    );
};

export default Login;
