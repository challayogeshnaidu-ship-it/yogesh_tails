import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import CustomerCheckInPopup from '../components/CustomerCheckInPopup';
import TileCalculator from '../components/forms/TileCalculator';
import DealRequestForm from '../components/forms/DealRequestForm';
import { usePortal } from '../context/PortalContext';
import { CheckCircleIcon, ClockIcon, XCircleIcon } from '@heroicons/react/24/outline';

const CustomerPortal = () => {
    const { currentUser, deals, fetchDeals } = usePortal();
    const navigate = useNavigate();
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => { fetchDeals(); }, []);

    // Dealer's own deals filtered by email
    const myDeals = deals.filter(d => d.email === currentUser?.email && d.source === 'dealer');

    const handleFormSuccess = (deal) => {
        setSuccessMessage(`Deal requested successfully! Our sales team will review your request for ${deal?.quantity || ''} units.`);
        fetchDeals();
        setTimeout(() => setSuccessMessage(''), 5000);
    };

    const getStatusBadge = (status) => {
        const map = { pending: 'bg-yellow-100 text-yellow-800', approved: 'bg-green-100 text-green-800', completed: 'bg-blue-100 text-blue-800', rejected: 'bg-red-100 text-red-800' };
        return map[status] || 'bg-gray-100 text-gray-800';
    };

    const getStatusIcon = (status) => {
        if (status === 'approved' || status === 'completed') return CheckCircleIcon;
        if (status === 'rejected') return XCircleIcon;
        return ClockIcon;
    };

    return (
        <>
            <CustomerCheckInPopup />
            <div className="space-y-8 pb-12">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Dealer Portal</h1>
                        <p className="text-gray-500 text-sm">Welcome back, {currentUser?.name || 'Partner'}. Submit deal requests and track their status.</p>
                    </div>
                </div>

                {successMessage && (
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded shadow-sm flex items-start gap-3">
                        <CheckCircleIcon className="h-6 w-6 text-green-500" />
                        <div>
                            <h3 className="text-sm font-bold text-green-800">Success</h3>
                            <p className="text-sm text-green-700">{successMessage}</p>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-2 space-y-8">
                        <Card className="p-6 md:p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none text-blue-900 font-extrabold text-8xl">01</div>
                            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Start a Business Deal</h2>
                            <DealRequestForm onSuccess={handleFormSuccess} />
                        </Card>

                        {/* Deal Status Section */}
                        {myDeals.length > 0 && (
                            <Card className="p-6 md:p-8">
                                <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">My Deal Request Status</h2>
                                <div className="space-y-4">
                                    {myDeals.map(deal => {
                                        const StatusIcon = getStatusIcon(deal.status);
                                        return (
                                            <div key={deal._id} className={`p-4 rounded-lg border-l-4 ${deal.status === 'approved' ? 'border-green-500 bg-green-50' :
                                                deal.status === 'rejected' ? 'border-red-500 bg-red-50' :
                                                    deal.status === 'completed' ? 'border-blue-500 bg-blue-50' :
                                                        'border-yellow-500 bg-yellow-50'
                                                }`}>
                                                <div className="flex items-start gap-3">
                                                    <StatusIcon className={`h-6 w-6 mt-0.5 ${deal.status === 'approved' ? 'text-green-600' :
                                                        deal.status === 'rejected' ? 'text-red-500' :
                                                            deal.status === 'completed' ? 'text-blue-600' :
                                                                'text-yellow-600'
                                                        }`} />
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <h4 className="text-sm font-bold text-gray-900 truncate">{deal.tileProduct}</h4>
                                                            <span className={`px-2.5 py-0.5 text-xs font-bold uppercase rounded-full ${getStatusBadge(deal.status)}`}>
                                                                {deal.status}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs text-gray-600">
                                                            Qty: {deal.quantity} • Meeting: {deal.meetingDate} at {deal.meetingTime}
                                                        </p>
                                                        {deal.status === 'pending' && (
                                                            <p className="text-xs text-yellow-700 mt-1">Your deal request is under review by the sales team.</p>
                                                        )}
                                                        {deal.status === 'approved' && (
                                                            <p className="text-xs text-green-700 mt-1 font-medium">✅ Your deal has been approved by the salesman!</p>
                                                        )}
                                                        {deal.status === 'rejected' && (
                                                            <p className="text-xs text-red-700 mt-1">This deal request was rejected.</p>
                                                        )}
                                                        {deal.status === 'completed' && (
                                                            <p className="text-xs text-blue-700 mt-1 font-medium">This deal has been completed successfully.</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </Card>
                        )}
                    </div>

                    <div className="xl:col-span-1 space-y-8">
                        <TileCalculator />
                    </div>
                </div>
            </div>
        </>
    );
};

export default CustomerPortal;
