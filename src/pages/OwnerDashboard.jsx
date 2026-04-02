import React from 'react';
import Card from '../components/ui/Card';
import { usePortal } from '../context/PortalContext';
import { ShoppingBagIcon, SparklesIcon, BuildingOfficeIcon, UserGroupIcon, IdentificationIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const OwnerDashboard = () => {
    const { deals, tiles } = usePortal();

    const totalDeals = deals.length;
    const completedDeals = deals.filter(d => d.status === 'Meeting Completed').length;
    const totalTiles = tiles.length;
    const pendingDeals = deals.filter(d => d.status === 'Pending').length;

    // Analytics: Deal Request Trends (Mock Data merged with real data length)
    const lineChartData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'New Deal Requests',
                data: [12, 19, 15, 25, 22, 10, totalDeals],
                borderColor: 'rgb(79, 70, 229)',
                backgroundColor: 'rgba(79, 70, 229, 0.5)',
                tension: 0.4,
            },
        ],
    };

    const lineChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top' },
        },
    };

    // Analytics: Tile Demand by Category
    const categoryCounts = tiles.reduce((acc, tile) => {
        acc[tile.category] = (acc[tile.category] || 0) + 1;
        return acc;
    }, {});

    const doughnutChartData = {
        labels: Object.keys(categoryCounts),
        datasets: [
            {
                data: Object.values(categoryCounts).map(v => v * Math.floor(Math.random() * 50) + 10), // Mock demand multiplier
                backgroundColor: [
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(139, 92, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)',
                    'rgba(239, 68, 68, 0.8)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
    };

    const statCards = [
        { name: 'Total Deal Requests', stat: totalDeals, icon: ShoppingBagIcon, color: 'text-indigo-600', bgColor: 'bg-indigo-100' },
        { name: 'Tiles in Catalog', stat: totalTiles, icon: SparklesIcon, color: 'text-blue-600', bgColor: 'bg-blue-100' },
        { name: 'Pending Approvals', stat: pendingDeals, icon: IdentificationIcon, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
        { name: 'Deals Closed', stat: completedDeals, icon: CheckCircleIcon, color: 'text-green-600', bgColor: 'bg-green-100' },
    ];

    return (
        <div className="space-y-6 pb-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Owner Analytics Dashboard</h1>
                    <p className="text-gray-500 text-sm">Comprehensive view of business operations.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {statCards.map((item) => (
                    <Card key={item.name} className="overflow-hidden">
                        <div className="p-5">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <div className={`p-3 rounded-md ${item.bgColor}`}>
                                        <item.icon className={`h-6 w-6 ${item.color}`} aria-hidden="true" />
                                    </div>
                                </div>
                                <div className="ml-5 w-0 flex-1">
                                    <dl>
                                        <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                                        <dd className="text-3xl font-bold text-gray-900">{item.stat}</dd>
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 mt-8">
                <Card className="p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Weekly Deal Requests</h2>
                    <div className="h-72">
                        <Line options={lineChartOptions} data={lineChartData} />
                    </div>
                </Card>

                <Card className="p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Tile Demand by Category</h2>
                    <div className="h-72">
                        <Doughnut options={doughnutOptions} data={doughnutChartData} />
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default OwnerDashboard;
