import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import ChangePassword from '../pages/ChangePassword';
import CartPage from '../pages/CartPage';
import DealRequestFromCart from '../pages/DealRequestFromCart';

// Tile Portal Pages
import CustomerPortal from '../pages/CustomerPortal';
import SalesmanDashboard from '../pages/SalesmanDashboard';
import OwnerDashboard from '../pages/OwnerDashboard';
import TileCatalog from '../pages/TileCatalog';
import DealRequests from '../pages/DealRequests';
import Appointments from '../pages/Appointments';
import Analytics from '../pages/Analytics';

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/login/:role" element={<Login />} />
                <Route path="/change-password" element={<ChangePassword />} />

                {/* Protected Dashboard Routes */}
                <Route element={<MainLayout />}>
                    <Route path="/customer-portal" element={<CustomerPortal />} />
                    <Route path="/salesman-dashboard" element={<SalesmanDashboard />} />
                    <Route path="/owner-dashboard" element={<OwnerDashboard />} />

                    {/* Cart & Deal Request */}
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/deal-request-form" element={<DealRequestFromCart />} />

                    {/* Shared Resource Routes */}
                    <Route path="/tile-catalog" element={<TileCatalog />} />
                    <Route path="/deal-requests" element={<DealRequests />} />
                    <Route path="/appointments" element={<Appointments />} />
                    <Route path="/analytics" element={<Analytics />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
