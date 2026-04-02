import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { HomeIcon, UserGroupIcon, ChartBarIcon, ArrowRightOnRectangleIcon, BuildingOfficeIcon, KeyIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { usePortal } from '../context/PortalContext';

const MainLayout = () => {
    const location = useLocation();
    const { currentUser, logout, cartCount } = usePortal();

    const adminNavigation = [
        { name: 'Owner Dashboard', href: '/owner-dashboard', icon: ChartBarIcon },
        { name: 'Tile Catalog', href: '/tile-catalog', icon: BuildingOfficeIcon },
        { name: 'All Deals', href: '/deal-requests', icon: UserGroupIcon },
        { name: 'Company Analytics', href: '/analytics', icon: ChartBarIcon },
    ];

    const salesmanNavigation = [
        { name: 'Salesman Dashboard', href: '/salesman-dashboard', icon: HomeIcon },
        { name: 'Tile Catalog', href: '/tile-catalog', icon: BuildingOfficeIcon },
        { name: 'Deal Requests', href: '/deal-requests', icon: UserGroupIcon },
        { name: 'Appointments', href: '/appointments', icon: ChartBarIcon },
        { name: 'Change Password', href: '/change-password', icon: KeyIcon },
    ];

    const customerNavigation = [
        { name: 'Tile Catalog', href: '/tile-catalog', icon: BuildingOfficeIcon },
        { name: 'My Cart', href: '/cart', icon: ShoppingCartIcon },
        { name: 'Dealer Portal', href: '/customer-portal', icon: HomeIcon },
        { name: 'My Deal Requests', href: '/deal-requests', icon: UserGroupIcon },
        { name: 'Change Password', href: '/change-password', icon: KeyIcon },
    ];

    let navigation = [];
    if (currentUser?.role === 'admin') navigation = adminNavigation;
    else if (currentUser?.role === 'salesman') navigation = salesmanNavigation;
    else if (currentUser?.role === 'customer' || currentUser?.role === 'dealer') navigation = customerNavigation;

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <div className="w-64 bg-white shadow-md flex flex-col">
                <div className="flex items-center justify-center h-16 border-b border-gray-200">
                    <BuildingOfficeIcon className="h-6 w-6 text-blue-600 mr-2" />
                    <span className="text-xl font-bold text-blue-600">Orientbell Management</span>
                </div>
                <div className="flex-1 overflow-y-auto py-4">
                    <nav className="px-2 space-y-1">
                        {navigation.map((item) => {
                            const isActive = location.pathname === item.href;
                            const isCart = item.href === '/cart';
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${isActive
                                        ? 'bg-blue-50 text-blue-600'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <item.icon
                                        className={`mr-3 flex-shrink-0 h-6 w-6 ${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-500'
                                            }`}
                                        aria-hidden="true"
                                    />
                                    {item.name}
                                    {isCart && cartCount > 0 && (
                                        <span className="ml-auto inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                                            {cartCount}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
                <div className="p-4 border-t border-gray-200">
                    <Link
                        to="/"
                        onClick={() => logout()}
                        className="group flex items-center px-2 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50"
                    >
                        <ArrowRightOnRectangleIcon className="mr-3 h-6 w-6 text-red-500" />
                        Logout
                    </Link>
                </div>
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Navbar */}
                <header className="bg-white shadow-sm z-10">
                    <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                        <span className="text-sm text-gray-500 font-medium">Welcome, {currentUser?.name || 'Employee'}</span>
                        {/* Cart icon in top navbar */}
                        {(currentUser?.role === 'customer' || currentUser?.role === 'dealer') && (
                            <Link to="/cart" className="relative p-2 text-gray-500 hover:text-blue-600 transition-colors">
                                <ShoppingCartIcon className="h-6 w-6" />
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        )}
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
