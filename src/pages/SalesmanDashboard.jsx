import React, { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import { usePortal } from '../context/PortalContext';
import { CheckCircleIcon, ChartBarIcon, PresentationChartLineIcon, KeyIcon, ExclamationTriangleIcon, CurrencyRupeeIcon, PhotoIcon, UserGroupIcon, QrCodeIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

const SalesmanDashboard = () => {
    const { currentUser, deals, fetchDeals, updateDealStatus, setUpiId, credentialRequests, approveCredentialRequest, rejectCredentialRequest, checkins, fetchCheckins, updateCheckInStatus } = usePortal();
    const [error, setError] = useState('');
    const [approveResult, setApproveResult] = useState({});
    const [upiInputs, setUpiInputs] = useState({});
    const [showProof, setShowProof] = useState(null);
    const [showQr, setShowQr] = useState(null);
    const [showIdProof, setShowIdProof] = useState(null);

    useEffect(() => { fetchDeals(); fetchCheckins(); }, []);

    const pendingDeals = deals.filter(d => d.status === 'pending').length;
    const paymentPendingDeals = deals.filter(d => d.status === 'payment_pending').length;
    const paymentSubmittedDeals = deals.filter(d => d.status === 'payment_submitted').length;
    const approvedDeals = deals.filter(d => d.status === 'approved').length;
    const completedDeals = deals.filter(d => d.status === 'completed').length;
    const pendingCreds = credentialRequests.filter(cr => cr.status === 'pending');
    const todayVisitors = checkins.filter(c => {
        const d = new Date(c.createdAt);
        const now = new Date();
        return d.toDateString() === now.toDateString();
    });
    const waitingVisitors = checkins.filter(c => c.status === 'waiting').length;

    const stats = [
        { title: 'New Requests', value: pendingDeals, icon: PresentationChartLineIcon, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
        { title: 'Awaiting Payment', value: paymentPendingDeals, icon: CurrencyRupeeIcon, color: 'text-orange-600', bgColor: 'bg-orange-100' },
        { title: 'Payment Received', value: paymentSubmittedDeals, icon: PhotoIcon, color: 'text-purple-600', bgColor: 'bg-purple-100' },
        { title: 'Approved', value: approvedDeals, icon: CheckCircleIcon, color: 'text-green-600', bgColor: 'bg-green-100' },
        { title: 'Completed', value: completedDeals, icon: ChartBarIcon, color: 'text-blue-600', bgColor: 'bg-blue-100' },
        { title: 'Cred. Requests', value: pendingCreds.length, icon: KeyIcon, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
        { title: 'Visitors Today', value: todayVisitors.length, icon: UserGroupIcon, color: 'text-teal-600', bgColor: 'bg-teal-100' },
    ];

    const getStatusBadge = (status) => {
        const map = { pending: 'bg-yellow-100 text-yellow-800', payment_pending: 'bg-orange-100 text-orange-800', payment_submitted: 'bg-purple-100 text-purple-800', approved: 'bg-green-100 text-green-800', completed: 'bg-blue-100 text-blue-800', rejected: 'bg-red-100 text-red-800' };
        return map[status] || 'bg-gray-100 text-gray-800';
    };

    const getStatusLabel = (status) => {
        const map = { pending: 'Pending', payment_pending: 'Payment Pending', payment_submitted: 'Payment Submitted', approved: 'Approved', completed: 'Completed', rejected: 'Rejected' };
        return map[status] || status;
    };

    const getRowClass = (status) => {
        const map = { pending: 'bg-yellow-50 border-l-4 border-yellow-400', payment_pending: 'bg-orange-50 border-l-4 border-orange-400', payment_submitted: 'bg-purple-50 border-l-4 border-purple-400', approved: 'bg-green-50 border-l-4 border-green-400', completed: 'bg-blue-50 border-l-4 border-blue-500', rejected: 'bg-red-50 border-l-4 border-red-400' };
        return map[status] || 'hover:bg-gray-50';
    };

    const handleSetUpi = async (id) => {
        const upiId = upiInputs[id];
        if (!upiId || !upiId.trim()) { setError('Please enter a UPI ID.'); return; }
        const r = await setUpiId(id, upiId.trim());
        if (r.success) { setUpiInputs(prev => ({ ...prev, [id]: '' })); }
        else { setError(r.error || 'Failed to set UPI ID.'); }
    };

    const handleApprove = async (id) => { const r = await updateDealStatus(id, 'approved'); if (!r.success) setError(r.error); };
    const handleReject = async (id) => { const r = await updateDealStatus(id, 'rejected'); if (!r.success) setError(r.error); };
    const handleComplete = async (id) => { const r = await updateDealStatus(id, 'completed'); if (!r.success) setError(r.error); };

    const handleCredApprove = async (id) => {
        const result = await approveCredentialRequest(id);
        setApproveResult(prev => ({ ...prev, [id]: result.success ? `✅ ${result.message}` : `❌ ${result.error}` }));
    };
    const handleCredReject = async (id) => { await rejectCredentialRequest(id); };

    const handleCheckInStatus = async (id, status) => {
        const r = await updateCheckInStatus(id, status);
        if (!r.success) setError(r.error || 'Failed to update visitor status.');
    };

    return (
        <div className="space-y-6 pb-12">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Salesman Dashboard</h1>
                <p className="text-gray-500 text-sm">Welcome, {currentUser?.name || 'Kedhar Naidu'}. Here is your sales pipeline.</p>
            </div>

            {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-sm flex items-start gap-3">
                    <ExclamationTriangleIcon className="h-6 w-6 text-red-500" />
                    <p className="text-sm text-red-700 flex-1">{error}</p>
                    <button onClick={() => setError('')} className="text-red-400 hover:text-red-600">✕</button>
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {stats.map((stat, i) => (
                    <Card key={i} className="p-4">
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                <p className="text-xs text-gray-500">{stat.title}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Credential Requests */}
            {credentialRequests.length > 0 && (
                <Card className="overflow-hidden shadow-sm">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2"><KeyIcon className="h-5 w-5 text-indigo-600" /> Dealer Credential Requests</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Dealer Info</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {credentialRequests.map(cr => (
                                    <tr key={cr._id} className={cr.status === 'pending' ? 'bg-purple-50' : cr.status === 'approved' ? 'bg-green-50' : 'bg-red-50'}>
                                        <td className="px-6 py-4"><div className="text-sm font-bold text-gray-900">{cr.name}</div><div className="text-xs text-gray-500">{cr.company || '-'}</div></td>
                                        <td className="px-6 py-4"><div className="text-sm text-indigo-600">{cr.email}</div><div className="text-xs text-gray-500">{cr.phone}</div></td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full ${cr.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : cr.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{cr.status}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {cr.status === 'pending' ? (
                                                <div className="flex items-center gap-2">
                                                    <button onClick={() => handleCredApprove(cr._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-green-600 hover:bg-green-700">Approve</button>
                                                    <button onClick={() => handleCredReject(cr._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-gray-700 bg-white border border-gray-300 hover:bg-gray-50">Reject</button>
                                                    {approveResult[cr._id] && <span className="text-xs text-gray-600">{approveResult[cr._id]}</span>}
                                                </div>
                                            ) : cr.status === 'approved' ? (
                                                <span className="text-xs text-green-700 font-medium">✅ Dealer can now login</span>
                                            ) : <span className="text-xs text-red-600">Rejected</span>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* Deal Pipeline */}
            <Card className="overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-900">My Deal Pipeline</h2>
                    <p className="text-sm text-gray-500">Manage deals: set UPI → review payment → approve.</p>
                </div>
                <Table
                    headers={['Customer Info', 'Project Details', 'Meeting', 'Status', 'Payment', 'Actions']}
                    data={deals}
                    renderRow={(deal, index) => (
                        <tr key={deal._id || index} className={getRowClass(deal.status)}>
                            <td className="px-6 py-4">
                                <div className="text-sm font-bold text-gray-900">{deal.customerName}</div>
                                <div className="text-xs text-gray-500">{deal.companyName}</div>
                                <div className="text-sm text-indigo-600">{deal.phone}</div>
                                <div className="text-xs text-gray-500">{deal.email}</div>
                            </td>
                            <td className="px-6 py-4">
                                <div className="text-sm font-medium text-gray-900">{deal.tileProduct}</div>
                                <div className="text-sm text-gray-500">Qty: {deal.quantity}</div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                                {deal.meetingDate}<br /><span className="text-gray-500">{deal.meetingTime}</span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col gap-1">
                                    <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full shadow-sm w-fit ${getStatusBadge(deal.status)}`}>
                                        {getStatusLabel(deal.status)}
                                    </span>
                                    <span className={`text-[10px] font-semibold uppercase ${deal.source === 'dealer' ? 'text-indigo-600' : 'text-gray-500'}`}>
                                        {deal.source === 'dealer' ? '🏢 Dealer' : '👤 Customer'}
                                    </span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                {deal.upiId && <div className="text-xs text-gray-600"><span className="font-bold">UPI:</span> {deal.upiId}</div>}
                                {deal.paymentProof && (
                                    <button onClick={() => setShowProof(deal._id)} className="mt-1 text-xs text-purple-600 hover:text-purple-800 font-semibold underline">
                                        View Payment Proof
                                    </button>
                                )}
                                {!deal.upiId && !deal.paymentProof && <span className="text-xs text-gray-400">—</span>}
                            </td>
                            <td className="px-6 py-4 text-sm">
                                <div className="space-y-2">
                                    {/* Pending: dealer gets direct approve/reject, customer gets UPI flow */}
                                    {deal.status === 'pending' && deal.source === 'dealer' && (
                                        <div className="flex gap-2">
                                            <button onClick={() => handleApprove(deal._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-green-600 hover:bg-green-700">
                                                ✓ Approve
                                            </button>
                                            <button onClick={() => handleReject(deal._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-gray-700 bg-white border border-gray-300 hover:bg-gray-50">
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                    {deal.status === 'pending' && deal.source !== 'dealer' && (
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text" placeholder="Enter UPI ID"
                                                className="px-2 py-1.5 border border-gray-300 rounded text-xs focus:ring-2 focus:ring-orange-400 outline-none w-36"
                                                value={upiInputs[deal._id] || ''}
                                                onChange={(e) => setUpiInputs(prev => ({ ...prev, [deal._id]: e.target.value }))}
                                            />
                                            <button onClick={() => handleSetUpi(deal._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-orange-600 hover:bg-orange-700">
                                                Send UPI
                                            </button>
                                        </div>
                                    )}
                                    {/* Payment Pending: waiting for customer */}
                                    {deal.status === 'payment_pending' && (
                                        <span className="text-xs text-orange-600 font-medium">⏳ Waiting for customer payment</span>
                                    )}
                                    {/* Payment Submitted: approve or reject */}
                                    {deal.status === 'payment_submitted' && (
                                        <div className="flex gap-2">
                                            <button onClick={() => handleApprove(deal._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-green-600 hover:bg-green-700">
                                                ✓ Approve Deal
                                            </button>
                                            <button onClick={() => handleReject(deal._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-gray-700 bg-white border border-gray-300 hover:bg-gray-50">
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                    {/* Approved: mark complete */}
                                    {deal.status === 'approved' && (
                                        <button onClick={() => handleComplete(deal._id)} className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-blue-600 hover:bg-blue-700">
                                            <CheckCircleIcon className="inline mr-1 h-3.5 w-3.5" /> Mark Completed
                                        </button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    )}
                />
                {deals.length === 0 && <div className="text-center py-12 border-t border-gray-100"><p className="text-gray-500">No deal requests yet.</p></div>}
            </Card>

            {/* Payment proof lightbox */}
            {showProof && (() => {
                const deal = deals.find(d => d._id === showProof);
                return deal?.paymentProof ? (
                    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-8" onClick={() => setShowProof(null)}>
                        <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-900">Payment Proof — {deal.customerName}</h3>
                                <button onClick={() => setShowProof(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
                            </div>
                            <img src={deal.paymentProof} alt="Payment proof" className="w-full rounded-lg border border-gray-200" />
                            <p className="text-xs text-gray-500 mt-3">UPI: {deal.upiId}</p>
                        </div>
                    </div>
                ) : null;
            })()}

            {/* Customer Visitors Section */}
            <Card className="overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <UserGroupIcon className="h-5 w-5 text-teal-600" />
                        Customer Visitors
                    </h2>
                    <p className="text-sm text-gray-500">Customers who checked in today with their visit details and QR passes.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Visitor</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Details</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Purpose</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">QR</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID Proof</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {checkins.map(ci => (
                                <tr key={ci._id} className={ci.status === 'waiting' ? 'bg-amber-50 border-l-4 border-amber-400' : ci.status === 'in-progress' ? 'bg-blue-50 border-l-4 border-blue-400' : 'bg-green-50 border-l-4 border-green-400'}>
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-bold text-gray-900">{ci.customerName}</div>
                                        <div className="text-xs text-gray-500">{ci.customerEmail}</div>
                                        <span className={`mt-1 inline-block px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${ci.source === 'dealer' ? 'bg-indigo-100 text-indigo-700' : 'bg-teal-100 text-teal-700'}`}>
                                            {ci.source === 'dealer' ? '🏢 Dealer' : '👤 Customer'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-700">Age: <span className="font-semibold">{ci.age}</span></div>
                                        <div className="text-sm text-gray-700">Gender: <span className="font-semibold">{ci.gender}</span></div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-gray-900 font-medium max-w-[180px]">{ci.purpose}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-semibold text-indigo-700">{ci.timeNeeded}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => setShowQr(ci._id)} className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors" title="View QR Code">
                                            <QrCodeIcon className="h-5 w-5 text-gray-600" />
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        {ci.idProof ? (
                                            <button onClick={() => setShowIdProof(ci._id)} className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 transition-colors" title="View ID Proof">
                                                <DocumentTextIcon className="h-5 w-5 text-emerald-700" />
                                            </button>
                                        ) : (
                                            <span className="text-xs text-gray-400">—</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 text-xs font-bold uppercase rounded-full shadow-sm ${ci.status === 'waiting' ? 'bg-amber-100 text-amber-800' :
                                            ci.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                                                'bg-green-100 text-green-800'
                                            }`}>
                                            {ci.status === 'in-progress' ? 'In Progress' : ci.status.charAt(0).toUpperCase() + ci.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            {ci.status === 'waiting' && (
                                                <button onClick={() => handleCheckInStatus(ci._id, 'in-progress')} className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-blue-600 hover:bg-blue-700">
                                                    Start
                                                </button>
                                            )}
                                            {ci.status === 'in-progress' && (
                                                <button onClick={() => handleCheckInStatus(ci._id, 'completed')} className="px-3 py-1.5 text-xs font-semibold rounded text-white bg-green-600 hover:bg-green-700">
                                                    <CheckCircleIcon className="inline mr-1 h-3.5 w-3.5" /> Complete
                                                </button>
                                            )}
                                            {ci.status === 'completed' && (
                                                <span className="text-xs text-green-700 font-medium">✅ Done</span>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {checkins.length === 0 && (
                    <div className="text-center py-12 border-t border-gray-100">
                        <UserGroupIcon className="mx-auto h-10 w-10 text-gray-300 mb-3" />
                        <p className="text-gray-500">No customer visitors yet.</p>
                    </div>
                )}
            </Card>

            {/* QR lightbox */}
            {showQr && (() => {
                const ci = checkins.find(c => c._id === showQr);
                return ci?.qrData ? (
                    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-8" onClick={() => setShowQr(null)}>
                        <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-900">QR Pass — {ci.customerName}</h3>
                                <button onClick={() => setShowQr(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
                            </div>
                            <div className="flex justify-center mb-4">
                                <QRCode value={ci.qrData} size={220} level="H" />
                            </div>
                            <div className="text-xs text-gray-500 space-y-1">
                                <p><span className="font-bold">Purpose:</span> {ci.purpose}</p>
                                <p><span className="font-bold">Time:</span> {ci.timeNeeded}</p>
                                <p><span className="font-bold">Age:</span> {ci.age} | <span className="font-bold">Gender:</span> {ci.gender}</p>
                            </div>
                        </div>
                    </div>
                ) : null;
            })()}

            {/* ID Proof lightbox */}
            {showIdProof && (() => {
                const ci = checkins.find(c => c._id === showIdProof);
                return ci?.idProof ? (
                    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-8" onClick={() => setShowIdProof(null)}>
                        <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-bold text-gray-900">ID Proof — {ci.customerName}</h3>
                                <button onClick={() => setShowIdProof(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
                            </div>
                            {ci.idProof.startsWith('data:image') ? (
                                <img src={ci.idProof} alt="ID Proof" className="w-full rounded-lg border border-gray-200" />
                            ) : (
                                <div className="text-center p-8 bg-gray-50 rounded-lg border border-gray-200">
                                    <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                                    <p className="text-sm text-gray-600">PDF document uploaded</p>
                                    <a href={ci.idProof} download={`id_proof_${ci.customerName}.pdf`} className="mt-3 inline-block px-4 py-2 text-sm font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700">Download PDF</a>
                                </div>
                            )}
                            <div className="text-xs text-gray-500 mt-3">
                                <p><span className="font-bold">Source:</span> {ci.source === 'dealer' ? 'Dealer' : 'Customer'}</p>
                            </div>
                        </div>
                    </div>
                ) : null;
            })()}
        </div>
    );
};

export default SalesmanDashboard;
