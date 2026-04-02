import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scanner } from '@yudiel/react-qr-scanner';
import { useVisitor } from '../context/VisitorContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import BackgroundAnimation from '../components/ui/BackgroundAnimation';
import { QrCodeIcon, IdentificationIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const KioskCheckIn = () => {
    const navigate = useNavigate();
    const { visitors, recordCheckIn, recordCheckOut } = useVisitor();
    const [action, setAction] = useState('check-in'); // 'check-in', 'check-out'
    const [method, setMethod] = useState(null); // 'qr', 'id'
    const [value, setValue] = useState('');
    const [error, setError] = useState('');
    const [successVisitor, setSuccessVisitor] = useState(null);

    const handleConfirm = (id) => {
        const visitor = visitors.find(v => v.id === id);
        if (!visitor) {
            setError('Visitor ID not found. Please try again.');
            return;
        }

        if (action === 'check-in') {
            if (visitor.status !== 'Approved') {
                setError(`Cannot check in. Visitor status is: ${visitor.status}. Wait for Host Approval.`);
                return;
            }
            recordCheckIn(id);
            setSuccessVisitor({ ...visitor, status: 'Checked-In', message: 'Check-In Successful' });
            setError('');
        } else {
            if (visitor.status !== 'Checked-In') {
                setError(`Cannot check out. Visitor is not currently Checked-In.`);
                return;
            }
            recordCheckOut(id);
            setSuccessVisitor({ ...visitor, status: 'Completed', message: 'Check-Out Successful' });
            setError('');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        handleConfirm(value);
    };

    if (successVisitor) {
        return (
            <BackgroundAnimation>
                <div className="min-h-screen relative flex flex-col justify-center py-12 sm:px-6 lg:px-8 overflow-hidden">
                    <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center glass-card p-8">
                        <CheckCircleIcon className="mx-auto h-16 w-16 text-green-400 mb-4" />
                        <h2 className="text-3xl font-extrabold text-white">{successVisitor.message}</h2>
                        <p className="mt-2 text-lg text-blue-200 mb-6 drop-shadow-md">
                            {action === 'check-in' ? `Welcome, ${successVisitor.visitorName}!` : `Thank you for visiting, ${successVisitor.visitorName}!`}
                        </p>
                        <div className="space-y-4">
                            {action === 'check-in' && (
                                <Button variant="gradient" className="w-full" onClick={() => navigate('/badge', { state: { visitor: successVisitor } })}>
                                    Print Visitor Badge
                                </Button>
                            )}
                            <Button variant="outline-dark" className="w-full" onClick={() => { setSuccessVisitor(null); setMethod(null); setValue(''); }}>
                                Return to Kiosk
                            </Button>
                            <Button variant="outline-dark" className="w-full" onClick={() => navigate('/')}>
                                Return Home
                            </Button>
                        </div>
                    </div>
                </div>
            </BackgroundAnimation>
        );
    }

    return (
        <BackgroundAnimation>
            <div className="min-h-screen relative py-12 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
                <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Left Column: Action Form */}
                    <div className="glass-card p-6 sm:p-8 flex flex-col">
                        <h2 className="text-3xl font-extrabold text-white mb-6 drop-shadow-md">Visitor Kiosk</h2>
                        <div className="flex space-x-4 mb-6">
                            <Button
                                variant={action === 'check-in' ? 'gradient' : 'outline-dark'}
                                onClick={() => { setAction('check-in'); setMethod(null); setError(''); }}
                                className="w-full text-lg border-2"
                            >Check In</Button>
                            <Button
                                variant={action === 'check-out' ? 'gradient' : 'outline-dark'}
                                onClick={() => { setAction('check-out'); setMethod(null); setError(''); }}
                                className="w-full text-lg border-2"
                            >Check Out</Button>
                        </div>
                        {!method ? (
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 flex-grow">
                                <button onClick={() => setMethod('qr')} className="flex flex-col items-center justify-center p-8 bg-white/5 border-2 border-white/20 rounded-2xl hover:border-blue-400 hover:bg-white/10 transition-all focus:outline-none backdrop-blur-sm text-white group">
                                    <QrCodeIcon className="h-12 w-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                                    <span className="text-lg font-medium drop-shadow">Scan QR Code</span>
                                </button>
                                <button onClick={() => setMethod('id')} className="flex flex-col items-center justify-center p-8 bg-white/5 border-2 border-white/20 rounded-2xl hover:border-blue-400 hover:bg-white/10 transition-all focus:outline-none backdrop-blur-sm text-white group">
                                    <IdentificationIcon className="h-12 w-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                                    <span className="text-lg font-medium drop-shadow">Enter Visitor ID</span>
                                </button>
                            </div>
                        ) : (
                            <div className="w-full flex-grow flex flex-col justify-center">
                                <h3 className="text-xl font-bold mb-4 text-center text-white">
                                    {method === 'qr' && 'Scan Your QR Code'}
                                    {method === 'id' && 'Enter Visitor ID'}
                                </h3>

                                {method === 'qr' && (
                                    <div className="mb-6 rounded-lg overflow-hidden border-2 border-gray-200">
                                        <Scanner
                                            onScan={(result) => {
                                                if (result && result.length > 0) {
                                                    handleConfirm(result[0].rawValue);
                                                }
                                            }}
                                            onError={(e) => console.error(e)}
                                        />
                                    </div>
                                )}

                                {method === 'id' && (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <Input
                                            label="Visitor ID"
                                            placeholder="Ex. V-12345"
                                            value={value}
                                            onChange={(e) => setValue(e.target.value)}
                                            required
                                            error={error}
                                            dark
                                        />
                                        <Button type="submit" variant="gradient" className="w-full">Confirm ID</Button>
                                    </form>
                                )}

                                {method === 'qr' && error && <p className="text-red-400 text-sm mt-2 text-center font-bold">{error}</p>}

                                <div className="mt-6 text-center">
                                    <Button type="button" variant="outline-dark" className="w-full" onClick={() => { setMethod(null); setError(''); setValue(''); }}>
                                        Back to Options
                                    </Button>
                                </div>
                            </div>
                        )}
                        <div className="mt-8 pt-6 border-t border-white/10">
                            <Button variant="outline-dark" className="w-full" onClick={() => navigate('/')}>Return Home</Button>
                        </div>
                    </div>

                    {/* Right Column: Visitor List */}
                    <div className="glass-card p-6 sm:p-8 flex flex-col">
                        <h2 className="text-2xl font-bold text-white mb-6 drop-shadow-md">Today's Registered Visitors</h2>
                        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-3 custom-scrollbar">
                            {visitors.map(visitor => (
                                <div key={visitor.id} className="p-4 flex flex-col bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h4 className="text-lg font-bold text-white drop-shadow-sm">{visitor.visitorName}</h4>
                                            <p className="text-sm text-gray-300">{visitor.company}</p>
                                        </div>
                                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${visitor.status === 'Checked In' ? 'bg-purple-100 text-purple-800' :
                                            visitor.status === 'Manager Approved' ? 'bg-blue-100 text-blue-800' :
                                                visitor.status === 'Admin Approved' ? 'bg-green-100 text-green-800' :
                                                    visitor.status === 'Manager Rejected' ? 'bg-red-100 text-red-800' :
                                                        visitor.status === 'Admin Rejected' ? 'bg-red-800 text-white' :
                                                            visitor.status === 'Completed' ? 'bg-gray-200 text-gray-800' :
                                                                'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {visitor.status}
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-300 mt-2 border-t pt-3 border-white/10">
                                        <div><span className="font-semibold text-blue-200">Host:</span> {visitor.hostEmployee}</div>
                                        <div><span className="font-semibold text-blue-200">Purpose:</span> {visitor.purpose}</div>
                                        <div><span className="font-semibold text-blue-200">Time:</span> {visitor.visitTime}</div>
                                    </div>
                                </div>
                            ))}
                            {visitors.length === 0 && (
                                <div className="text-center p-8 bg-white/5 rounded-xl border-2 border-dashed border-white/20 text-gray-400">
                                    No visitors registered today.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </BackgroundAnimation>
    );
};

export default KioskCheckIn;
