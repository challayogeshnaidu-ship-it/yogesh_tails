import React from 'react';
import Card from '../components/ui/Card';
import { usePortal } from '../context/PortalContext';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { ArrowTrendingUpIcon, PresentationChartLineIcon } from '@heroicons/react/24/outline';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const Analytics = () => {
    const { deals } = usePortal();

    // Mock Salesman Performance
    const salesmen = ['Navya Sree', 'Ramesh Kumar', 'Suresh Menon'];

    // Calculate performance based on completed vs total deals (In reality, we'd group by `salesman` prop)
    const getSalesmanStats = (name) => {
        const assignedDeals = deals.filter(d => d.salesman === name);
        const completed = assignedDeals.filter(d => d.status === 'Meeting Completed').length;
        return { total: assignedDeals.length, completed };
    };

    const performanceData = salesmen.map(name => getSalesmanStats(name));

    const barChartData = {
        labels: salesmen,
        datasets: [
            {
                label: 'Assigned Deals',
                data: performanceData.map(d => d.total + Math.floor(Math.random() * 15)), // Mocking more volume
                backgroundColor: 'rgba(59, 130, 246, 0.5)',
            },
            {
                label: 'Closed Deals',
                data: performanceData.map(d => d.completed + Math.floor(Math.random() * 5)),
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
            },
        ],
    };

    const barChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'top' },
            title: { display: false },
        },
    };

    return (
        <div className="space-y-6 pb-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Business Analytics</h1>
                    <p className="text-gray-500 text-sm">In-depth performance reports.</p>
                </div>
                <button className="flex items-center text-sm font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-md hover:bg-blue-100">
                    <ArrowTrendingUpIcon className="h-5 w-5 mr-2" />
                    Export PDF Report
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <Card className="p-6">
                    <div className="flex items-center mb-6">
                        <div className="p-2 bg-indigo-50 rounded-lg mr-4">
                            <PresentationChartLineIcon className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Salesman Performance Matrix</h2>
                            <p className="text-sm text-gray-500">Comparison of deal volume and closing ratios across the team.</p>
                        </div>
                    </div>

                    <div className="h-96">
                        <Bar options={barChartOptions} data={barChartData} />
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {salesmen.map((name, idx) => (
                    <Card key={idx} className="p-6 border-t-4 border-indigo-500">
                        <h3 className="font-bold text-lg text-gray-900 mb-2">{name}</h3>
                        <div className="flex justify-between items-center mt-4">
                            <div>
                                <p className="text-xs text-gray-500 uppercase font-semibold">Conversion Rate</p>
                                <p className="text-2xl font-extrabold text-green-600">
                                    {Math.floor(Math.random() * 30 + 50)}%
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase font-semibold">Active Pipeline</p>
                                <p className="text-xl font-bold text-indigo-600">
                                    ₹{Math.floor(Math.random() * 50 + 10)},000
                                </p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Analytics;
