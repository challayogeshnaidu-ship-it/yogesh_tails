import React, { useState } from 'react';
import { usePortal } from '../../context/PortalContext';
import Input from '../ui/Input';
import Button from '../ui/Button';

const DealRequestForm = ({ onSuccess }) => {
    const { tiles, createDeal, currentUser } = usePortal();

    const [formData, setFormData] = useState({
        customerName: currentUser?.name || '',
        companyName: '',
        phone: '',
        email: currentUser?.email || '',
        tileId: '',
        quantity: '',
        meetingDate: '',
        meetingTime: '',
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Find the selected tile name
        const selectedTile = tiles.find(t => t.id === formData.tileId);
        const tileProduct = selectedTile ? `${selectedTile.name} (${selectedTile.size})` : formData.tileId;

        const result = await createDeal({
            customerName: formData.customerName,
            companyName: formData.companyName,
            phone: formData.phone,
            email: formData.email,
            tileProduct,
            quantity: Number(formData.quantity),
            meetingDate: formData.meetingDate,
            meetingTime: formData.meetingTime,
            source: 'dealer'
        });

        setLoading(false);
        if (result.success) {
            if (onSuccess) onSuccess(result.deal || { quantity: formData.quantity });
            setFormData({ customerName: currentUser?.name || '', companyName: '', phone: '', email: currentUser?.email || '', tileId: '', quantity: '', meetingDate: '', meetingTime: '' });
        } else {
            setError(result.error || 'Failed to submit deal request.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="text-red-600 text-sm bg-red-50 p-3 rounded border border-red-200">{error}</div>}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input label="Dealer Name" id="customerName" required value={formData.customerName} onChange={handleChange} />
                <Input label="Company Name" id="companyName" required value={formData.companyName} onChange={handleChange} />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input label="Phone Number" id="phone" type="tel" required value={formData.phone} onChange={handleChange} />
                <Input label="Email Address" id="email" type="email" required value={formData.email} onChange={handleChange} />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div className="flex flex-col space-y-1">
                    <label htmlFor="tileId" className="text-sm font-medium text-gray-700">Interested Tile Product</label>
                    <select
                        id="tileId" required
                        className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        value={formData.tileId} onChange={handleChange}
                    >
                        <option value="">Select a tile...</option>
                        {tiles.map(t => (
                            <option key={t.id} value={t.id}>{t.name} ({t.size})</option>
                        ))}
                    </select>
                </div>
                <Input label="Estimated Quantity (sq.ft / boxes)" id="quantity" type="number" min="1" required value={formData.quantity} onChange={handleChange} />
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Input label="Preferred Meeting Date" id="meetingDate" type="date" required value={formData.meetingDate} onChange={handleChange} />
                <Input label="Preferred Meeting Time" id="meetingTime" type="time" required value={formData.meetingTime} onChange={handleChange} />
            </div>

            <div className="pt-4">
                <Button type="submit" className="w-full sm:w-auto px-8" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Deal Request'}
                </Button>
            </div>
        </form>
    );
};

export default DealRequestForm;
