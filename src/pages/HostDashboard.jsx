import React from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Button from '../components/ui/Button';
import { useVisitor } from '../context/VisitorContext';
import { CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

const HostDashboard = () => {
    const { visitors, updateVisitorStatus, currentUser } = useVisitor();
    const CURRENT_HOST = currentUser?.name || 'Jane Smith'; // Dynamic logged in host

    // Get host visitors and sort by time
    const hostVisitors = visitors
        .filter(v => v.hostEmployee === CURRENT_HOST)
        .sort((a, b) => {
            // Sort by Date then Time string comparison
            if (a.visitDate !== b.visitDate) {
                return a.visitDate.localeCompare(b.visitDate);
            }
            return a.visitTime.localeCompare(b.visitTime);
        });

    // stats
    const expectedToday = hostVisitors.filter(v => ['Pending', 'Approved'].includes(v.status)).length;
    const currentlyInMeeting = hostVisitors.filter(v => v.status === 'Checked-In').length;
    const declined = hostVisitors.filter(v => v.status === 'Rejected').length;

    const getRowClass = (status) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-50 hover:bg-yellow-100 border-l-4 border-yellow-500';
            case 'Approved': return 'bg-green-50 hover:bg-green-100 border-l-4 border-green-500';
            case 'Rejected': return 'bg-red-50 hover:bg-red-100 border-l-4 border-red-500';
            case 'Checked-In': return 'bg-purple-50 hover:bg-purple-100 border-l-4 border-purple-500';
            case 'Completed': return 'bg-gray-50 hover:bg-gray-100 border-l-4 border-gray-500';
            default: return 'bg-white hover:bg-gray-50 border-l-4 border-transparent';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Manager Dashboard</h1>
                    <p className="text-sm text-gray-500">Welcome, {CURRENT_HOST}</p>
                </div>
                <Button onClick={() => window.location.href = '/visitor'}>Add Offline Visitor</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 border-l-4 border-blue-500">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-500">Expected Today</p>
                            <p className="mt-1 text-3xl font-semibold text-gray-900">{expectedToday}</p>
                        </div>
                        <ClockIcon className="h-10 w-10 text-blue-200" />
                    </div>
                </Card>

                <Card className="p-6 border-l-4 border-green-500">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-500">Currently in Meeting</p>
                            <p className="mt-1 text-3xl font-semibold text-gray-900">{currentlyInMeeting}</p>
                        </div>
                        <CheckCircleIcon className="h-10 w-10 text-green-200" />
                    </div>
                </Card>

                <Card className="p-6 border-l-4 border-red-500">
                    <div className="flex items-center">
                        <div className="flex-1">
                            <p className="text-sm font-medium text-gray-500">Declined/Cancelled</p>
                            <p className="mt-1 text-3xl font-semibold text-gray-900">{declined}</p>
                        </div>
                        <XCircleIcon className="h-10 w-10 text-red-200" />
                    </div>
                </Card>
            </div>

            <Card className="overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-white">
                    <h2 className="text-lg font-medium text-gray-900">Assigned Visitors (Sorted by Time)</h2>
                </div>
                <Table
                    headers={['Visitor Name', 'Company', 'Purpose', 'Visit Date', 'Visit Time', 'Status', 'Actions']}
                    data={hostVisitors}
                    renderRow={(visitor, index) => (
                        <tr key={index} className={getRowClass(visitor.status) + ' transition-colors duration-150'}>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-bold text-gray-900">{visitor.visitorName}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-600 font-medium">{visitor.company}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-600">{visitor.purpose}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900 font-medium">{visitor.visitDate}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900 font-medium">{visitor.visitTime}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold uppercase tracking-wider rounded-full shadow-sm ${visitor.status === 'Checked-In' ? 'bg-purple-100 text-purple-800' :
                                    visitor.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                        visitor.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                            visitor.status === 'Completed' ? 'bg-gray-200 text-gray-800' :
                                                'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {visitor.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                {visitor.status === 'Pending' && (
                                    <div className="flex space-x-3">
                                        <button
                                            onClick={() => updateVisitorStatus(visitor.id, 'Approved')}
                                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none"
                                        >
                                            <CheckCircleIcon className="mr-1 h-4 w-4" />
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => updateVisitorStatus(visitor.id, 'Rejected')}
                                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none"
                                        >
                                            <XCircleIcon className="mr-1 h-4 w-4" />
                                            Reject
                                        </button>
                                    </div>
                                )}
                            </td>
                        </tr>
                    )}
                />
            </Card>
        </div>
    );
};

export default HostDashboard;
