import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import { usePortal } from '../context/PortalContext';
import { CheckCircleIcon, ClockIcon, CurrencyRupeeIcon, PhotoIcon, XCircleIcon, ArrowUpTrayIcon } from '@heroicons/react/24/outline';

const DealRequests = () => {
    const { deals, fetchDeals, currentUser, submitPaymentProof } = usePortal();
    const [statusFilter, setStatusFilter] = useState('All');
    const [uploadingId, setUploadingId] = useState(null);
    const [uploadError, setUploadError] = useState('');
    const [uploadSuccess, setUploadSuccess] = useState('');

    useEffect(() => { fetchDeals(); }, []);

    // Customers/dealers only see their own deals
    let visibleDeals = deals;
    if (currentUser?.role === 'customer' || currentUser?.role === 'dealer') {
        visibleDeals = visibleDeals.filter(d => d.email === currentUser.email);
    }

    if (statusFilter !== 'All') {
        visibleDeals = visibleDeals.filter(d => d.status === statusFilter);
    }

    const statuses = ['All', 'pending', 'payment_pending', 'payment_submitted', 'approved', 'completed', 'rejected'];

    const getStatusBadge = (status) => {
        const map = { pending: 'bg-yellow-100 text-yellow-800', payment_pending: 'bg-orange-100 text-orange-800', payment_submitted: 'bg-purple-100 text-purple-800', approved: 'bg-green-100 text-green-800', completed: 'bg-blue-100 text-blue-800', rejected: 'bg-red-100 text-red-800' };
        return map[status] || 'bg-gray-100 text-gray-800';
    };

    const getStatusLabel = (status) => {
        const map = { pending: 'Pending', payment_pending: 'Payment Pending', payment_submitted: 'Payment Submitted', approved: 'Approved', completed: 'Completed', rejected: 'Rejected' };
        return map[status] || status;
    };

    const getStatusIcon = (status) => {
        const map = { pending: ClockIcon, payment_pending: CurrencyRupeeIcon, payment_submitted: PhotoIcon, approved: CheckCircleIcon, completed: CheckCircleIcon, rejected: XCircleIcon };
        return map[status] || ClockIcon;
    };

    // Handle payment proof upload (convert to base64)
    const handleFileUpload = async (dealId, event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setUploadError('Please upload an image file (jpg, png, etc.)');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            setUploadError('Image must be less than 5MB.');
            return;
        }

        setUploadingId(dealId);
        setUploadError('');
        setUploadSuccess('');

        const reader = new FileReader();
        reader.onload = async (e) => {
            const base64 = e.target.result;
            const result = await submitPaymentProof(dealId, base64);
            setUploadingId(null);
            if (result.success) {
                setUploadSuccess('Payment proof uploaded successfully! Waiting for salesman approval.');
                setTimeout(() => setUploadSuccess(''), 4000);
            } else {
                setUploadError(result.error || 'Failed to upload payment proof.');
            }
        };
        reader.readAsDataURL(file);
    };

    const isCustomerView = currentUser?.role === 'customer' || currentUser?.role === 'dealer';

    return (
        <div className="space-y-6 pb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        {isCustomerView ? 'My Deal Requests' : 'Deal Requests Overview'}
                    </h1>
                    <p className="text-gray-500 text-sm">Track your deal requests and their payment status.</p>
                </div>

                <div className="flex flex-wrap bg-white p-1 rounded-lg shadow-sm border border-gray-200 gap-1">
                    {statuses.map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${statusFilter === status
                                ? 'bg-blue-100 text-blue-800'
                                : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            {status === 'All' ? 'All' : getStatusLabel(status)}
                        </button>
                    ))}
                </div>
            </div>

            {uploadError && <div className="text-red-600 text-sm bg-red-50 p-3 rounded border border-red-200">{uploadError}</div>}
            {uploadSuccess && <div className="text-green-600 text-sm bg-green-50 p-3 rounded border border-green-200">{uploadSuccess}</div>}

            {/* Deal Cards */}
            <div className="space-y-4">
                {visibleDeals.map(deal => {
                    const StatusIcon = getStatusIcon(deal.status);
                    return (
                        <Card key={deal._id} className="p-6 overflow-hidden">
                            <div className="flex flex-col lg:flex-row gap-6">
                                {/* Left: Deal Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className={`p-2 rounded-lg ${getStatusBadge(deal.status).split(' ')[0]}`}>
                                            <StatusIcon className={`h-5 w-5 ${getStatusBadge(deal.status).split(' ')[1]}`} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3">
                                                <h3 className="text-base font-bold text-gray-900">{deal.customerName}</h3>
                                                <span className={`px-2.5 py-0.5 text-xs font-bold uppercase rounded-full ${getStatusBadge(deal.status)}`}>
                                                    {getStatusLabel(deal.status)}
                                                </span>
                                            </div>
                                            <p className="text-xs text-gray-500">{deal.companyName} • {deal.email} • {deal.phone}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-sm">
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Product</p>
                                            <p className="font-medium text-gray-900 truncate" title={deal.tileProduct}>{deal.tileProduct}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Quantity</p>
                                            <p className="font-medium text-gray-900">{deal.quantity} units</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Meeting Date</p>
                                            <p className="font-medium text-gray-900">{deal.meetingDate}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Time</p>
                                            <p className="font-medium text-gray-900">{deal.meetingTime}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Payment Section */}
                                <div className="lg:w-72 flex-shrink-0">
                                    {/* Payment Pending: show UPI and upload button */}
                                    {deal.status === 'payment_pending' && (
                                        <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                                            <h4 className="text-sm font-bold text-orange-800 mb-2 flex items-center gap-1.5">
                                                <CurrencyRupeeIcon className="h-4 w-4" /> Complete Payment
                                            </h4>
                                            <div className="bg-white rounded-md p-3 border border-orange-200 mb-3">
                                                <p className="text-xs text-gray-500 uppercase font-semibold">UPI ID</p>
                                                <p className="text-lg font-bold text-gray-900 select-all">{deal.upiId}</p>
                                            </div>
                                            <p className="text-xs text-orange-700 mb-3">Pay to the above UPI ID and upload your payment screenshot below.</p>
                                            <label className="flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-600 text-white rounded-lg text-sm font-bold cursor-pointer hover:bg-orange-700 transition-colors">
                                                <ArrowUpTrayIcon className="h-4 w-4" />
                                                {uploadingId === deal._id ? 'Uploading...' : 'Upload Payment Proof'}
                                                <input
                                                    type="file" accept="image/*" className="hidden"
                                                    onChange={(e) => handleFileUpload(deal._id, e)}
                                                    disabled={uploadingId === deal._id}
                                                />
                                            </label>
                                        </div>
                                    )}

                                    {/* Payment Submitted: waiting */}
                                    {deal.status === 'payment_submitted' && (
                                        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                                            <h4 className="text-sm font-bold text-purple-800 mb-2">Payment Submitted</h4>
                                            <p className="text-xs text-purple-700 mb-3">Your payment proof has been sent. Waiting for salesman approval.</p>
                                            {deal.paymentProof && (
                                                <img src={deal.paymentProof} alt="Payment proof" className="w-full rounded-lg border border-purple-200" />
                                            )}
                                        </div>
                                    )}

                                    {/* Approved */}
                                    {deal.status === 'approved' && (
                                        <div className="bg-green-50 rounded-lg p-4 border border-green-200 text-center">
                                            <CheckCircleIcon className="h-10 w-10 text-green-600 mx-auto mb-2" />
                                            <h4 className="text-sm font-bold text-green-800">Deal Approved!</h4>
                                            <p className="text-xs text-green-700 mt-1">Your deal request has been approved by the salesman.</p>
                                        </div>
                                    )}

                                    {/* Completed */}
                                    {deal.status === 'completed' && (
                                        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 text-center">
                                            <CheckCircleIcon className="h-10 w-10 text-blue-600 mx-auto mb-2" />
                                            <h4 className="text-sm font-bold text-blue-800">Deal Completed</h4>
                                            <p className="text-xs text-blue-700 mt-1">This deal has been marked as completed.</p>
                                        </div>
                                    )}

                                    {/* Rejected */}
                                    {deal.status === 'rejected' && (
                                        <div className="bg-red-50 rounded-lg p-4 border border-red-200 text-center">
                                            <XCircleIcon className="h-10 w-10 text-red-500 mx-auto mb-2" />
                                            <h4 className="text-sm font-bold text-red-800">Deal Rejected</h4>
                                            <p className="text-xs text-red-700 mt-1">This deal request was rejected.</p>
                                        </div>
                                    )}

                                    {/* Pending: no payment action yet */}
                                    {deal.status === 'pending' && (
                                        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200 text-center">
                                            <ClockIcon className="h-10 w-10 text-yellow-600 mx-auto mb-2" />
                                            <h4 className="text-sm font-bold text-yellow-800">Under Review</h4>
                                            <p className="text-xs text-yellow-700 mt-1">Your deal request is being reviewed. Payment details will be shared soon.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Card>
                    );
                })}

                {visibleDeals.length === 0 && (
                    <Card className="p-12 text-center">
                        <p className="text-gray-500">No deal requests found matching the current filters.</p>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default DealRequests;
