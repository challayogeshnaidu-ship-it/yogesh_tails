import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useVisitor } from '../context/VisitorContext';

const VisitorHistory = () => {
    const { visitors } = useVisitor();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredVisitors = visitors.filter(visitor =>
        visitor.visitorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        visitor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        visitor.hostEmployee.toLowerCase().includes(searchTerm.toLowerCase()) ||
        visitor.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold text-gray-900">Visitor History</h1>
                <Button variant="outline">Export to CSV</Button>
            </div>

            <Card>
                <div className="p-4 border-b border-gray-200 bg-gray-50 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="w-full sm:w-1/3">
                        <Input
                            placeholder="Search by ID, name, company, or host..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex space-x-4 w-full sm:w-auto">
                        <Input type="date" />
                        <Button variant="secondary">Filter</Button>
                    </div>
                </div>

                <Table
                    headers={['ID', 'Visitor Name', 'Company', 'Host', 'Time', 'Purpose', 'Status']}
                    data={filteredVisitors}
                    renderRow={(visitor, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                                {visitor.id}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">{visitor.visitorName}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {visitor.company}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                {visitor.hostEmployee}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {visitor.visitTime}
                                {visitor.checkInTime && <div className="text-xs font-semibold text-purple-600">In: {visitor.checkInTime}</div>}
                                {visitor.checkOutTime && <div className="text-xs font-semibold text-gray-600">Out: {visitor.checkOutTime}</div>}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {visitor.purpose}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${visitor.status === 'Checked-In' ? 'bg-purple-100 text-purple-800' :
                                    visitor.status === 'Approved' ? 'bg-green-100 text-green-800' :
                                        visitor.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                            visitor.status === 'Completed' ? 'bg-gray-200 text-gray-800' :
                                                'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {visitor.status}
                                </span>
                            </td>
                        </tr>
                    )}
                />

                {/* Pagination mock */}
                <div className="px-6 py-3 border-t border-gray-200 flex items-center justify-between">
                    <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-gray-700">
                                Showing <span className="font-medium">{filteredVisitors.length > 0 ? 1 : 0}</span> to <span className="font-medium">{filteredVisitors.length}</span> of <span className="font-medium">{filteredVisitors.length}</span> results
                            </p>
                        </div>
                        <div>
                            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                                <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50" disabled>
                                    Previous
                                </button>
                                <button className="relative inline-flex items-center px-4 py-2 border border-blue-500 bg-blue-50 text-sm font-medium text-blue-600">
                                    1
                                </button>
                                <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50" disabled>
                                    Next
                                </button>
                            </nav>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default VisitorHistory;
