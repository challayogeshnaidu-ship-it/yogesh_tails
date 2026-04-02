import React from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import { usePortal } from '../context/PortalContext';
import { CalendarIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';

const Appointments = () => {
    const { deals } = usePortal();

    // Only show deals that are Approved (Scheduled) or Completed
    const scheduledMeetings = deals.filter(d => ['Approved', 'Meeting Completed'].includes(d.status))
        // Sort by date (mock simplistic sort)
        .sort((a, b) => new Date(a.meetingDate) - new Date(b.meetingDate));

    return (
        <div className="space-y-6 pb-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Appointments Schedule</h1>
                    <p className="text-gray-500 text-sm">Upcoming and past dealer meetings.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {scheduledMeetings.map((meeting) => (
                    <Card key={meeting.id} className="relative overflow-hidden hover:shadow-md transition-shadow">
                        <div className={`h-2 w-full absolute top-0 left-0 ${meeting.status === 'Approved' ? 'bg-blue-500' : 'bg-green-500'}`} />
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-gray-900 truncate">{meeting.customerName}</h3>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${meeting.status === 'Approved' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                                    {meeting.status === 'Approved' ? 'Scheduled' : 'Completed'}
                                </span>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex items-center text-sm text-gray-600">
                                    <BuildingOfficeIcon className="h-5 w-5 mr-2 text-gray-400" />
                                    <span className="truncate">{meeting.company}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <CalendarIcon className="h-5 w-5 mr-2 text-blue-500" />
                                    <span>{meeting.meetingDate}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <ClockIcon className="h-5 w-5 mr-2 text-blue-500" />
                                    <span>{meeting.meetingTime}</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <UserIcon className="h-5 w-5 mr-2 text-indigo-500" />
                                    <span>Rep: {meeting.salesman}</span>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                <span className="text-xs font-semibold text-gray-500 uppercase">Contact</span>
                                <span className="text-sm font-medium text-blue-600">{meeting.phone}</span>
                            </div>
                        </div>
                    </Card>
                ))}

                {scheduledMeetings.length === 0 && (
                    <div className="col-span-full text-center py-12">
                        <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No scheduled meetings</h3>
                        <p className="mt-1 text-sm text-gray-500">Approving deal requests will schedule them here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Appointments;
