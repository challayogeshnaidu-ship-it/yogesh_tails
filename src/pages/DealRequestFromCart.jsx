import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

const DealRequestFromCart = () => {
    const navigate = useNavigate();
    const { cart, currentUser, createDeal, clearCart } = usePortal();

    const [formData, setFormData] = useState({
        customerName: currentUser?.name || '',
        companyName: '',
        phone: '',
        email: currentUser?.email || '',
        meetingDate: '',
        meetingTime: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    // Build tile product string from cart
    const tileProduct = cart.map(item => `${item.tileName} (${item.tileSize})`).join(', ');
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await createDeal({
            customerName: formData.customerName,
            companyName: formData.companyName,
            phone: formData.phone,
            email: formData.email,
            tileProduct,
            quantity: totalQuantity,
            meetingDate: formData.meetingDate,
            meetingTime: formData.meetingTime
        });

        setLoading(false);
        if (result.success) {
            setSuccess('Deal request created successfully! Our sales team will contact you shortly.');
            clearCart();
            setTimeout(() => navigate('/tile-catalog'), 3000);
        } else {
            setError(result.error || 'Failed to create deal request.');
        }
    };

    if (cart.length === 0 && !success) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="space-y-6 pb-12">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Deal Request</h1>
                <p className="text-gray-500 text-sm">Complete your deal request for the selected tiles.</p>
            </div>

            {success && (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded shadow-sm flex items-start gap-3">
                    <CheckCircleIcon className="h-6 w-6 text-green-500" />
                    <div>
                        <h3 className="text-sm font-bold text-green-800">Success</h3>
                        <p className="text-sm text-green-700">{success}</p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                    <Card className="p-6 md:p-8">
                        {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded mb-4 border border-red-200">{error}</div>}

                        {/* Auto-filled cart summary */}
                        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <h3 className="text-sm font-bold text-blue-800 mb-2">Selected Products</h3>
                            {cart.map(item => (
                                <div key={item.tileId} className="flex justify-between text-sm py-1">
                                    <span className="text-blue-700">{item.tileName} ({item.tileSize})</span>
                                    <span className="font-bold text-blue-900">Qty: {item.quantity}</span>
                                </div>
                            ))}
                            <div className="mt-2 pt-2 border-t border-blue-200 flex justify-between">
                                <span className="font-bold text-blue-800">Total Quantity</span>
                                <span className="font-black text-blue-900">{totalQuantity} units</span>
                            </div>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <Input label="Customer Name" id="customerName" required value={formData.customerName} onChange={handleChange} />
                                <Input label="Company Name" id="companyName" value={formData.companyName} onChange={handleChange} />
                            </div>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <Input label="Phone Number" id="phone" type="tel" required value={formData.phone} onChange={handleChange} />
                                <Input label="Email Address" id="email" type="email" required value={formData.email} onChange={handleChange} />
                            </div>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <Input label="Preferred Meeting Date" id="meetingDate" type="date" required value={formData.meetingDate} onChange={handleChange} />
                                <Input label="Preferred Meeting Time" id="meetingTime" type="time" required value={formData.meetingTime} onChange={handleChange} />
                            </div>
                            <div className="pt-4">
                                <Button type="submit" className="w-full sm:w-auto px-8 py-3" disabled={loading || !!success}>
                                    {loading ? 'Submitting...' : 'Submit Deal Request'}
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>

                <div className="xl:col-span-1">
                    <Card className="p-6">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Cart Summary</h3>
                        {cart.map(item => (
                            <div key={item.tileId} className="flex gap-3 items-center py-2 border-b border-gray-100 last:border-0">
                                <img src={item.tileImage} alt={item.tileName} className="w-12 h-12 rounded object-cover" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-gray-900 truncate">{item.tileName}</p>
                                    <p className="text-xs text-gray-500">₹{item.price} × {item.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default DealRequestFromCart;
