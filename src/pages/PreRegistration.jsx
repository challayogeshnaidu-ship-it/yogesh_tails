import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import { useVisitor } from '../context/VisitorContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import BackgroundAnimation from '../components/ui/BackgroundAnimation';

const PreRegistration = () => {
    const navigate = useNavigate();
    const { addVisitor } = useVisitor();
    const [registeredVisitor, setRegisteredVisitor] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = {
            visitorName: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            company: formData.get('company'),
            purpose: formData.get('purpose'),
            hostEmployee: formData.get('host'),
            visitDate: formData.get('date'),
            visitTime: formData.get('time'),
        };
        const newVisitor = addVisitor(data);
        setRegisteredVisitor(newVisitor);
    };

    if (registeredVisitor) {
        return (
            <BackgroundAnimation>
                <div className="min-h-screen relative flex flex-col justify-center py-12 sm:px-6 lg:px-8 overflow-hidden">
                    <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center">
                        <div className="glass-card p-8">
                            <div className="mx-auto bg-white p-4 rounded-xl shadow-sm inline-block mb-6">
                                <QRCode value={registeredVisitor.id} size={200} />
                            </div>
                            <h2 className="text-3xl font-extrabold text-white">Registration Successful</h2>
                            <p className="mt-2 text-xl text-blue-200 font-bold">Visitor ID: {registeredVisitor.id}</p>
                            <p className="mt-2 text-sm text-gray-300">
                                Please save this QR code or Visitor ID.
                            </p>
                            <div className="mt-4 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500 text-left mx-6">
                                <p className="text-yellow-800 font-bold text-sm">Status: Pending</p>
                                <p className="text-yellow-600 text-xs mt-1">You will be authorized to check in at the kiosk only after your host approves your visit.</p>
                            </div>
                            <div className="mt-6">
                                <Button variant="outline-dark" className="w-full" onClick={() => navigate('/')}>Return Home</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </BackgroundAnimation>
        );
    }

    return (
        <BackgroundAnimation>
            <div className="min-h-screen relative py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="relative z-10 max-w-2xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-white drop-shadow-md">Visitor Pre-Registration</h2>
                        <p className="mt-2 text-blue-200">Please fill out the form below before your visit.</p>
                    </div>

                    <div className="glass-card p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <Input label="Full Name" id="name" name="name" required dark />
                                <Input label="Phone Number" id="phone" name="phone" type="tel" required dark />
                                <Input label="Email Address" id="email" name="email" type="email" required dark />
                                <Input label="Company Name" id="company" name="company" required dark />
                            </div>

                            <Input label="Purpose of Visit" id="purpose" name="purpose" required dark />
                            <Input label="Host Employee Name" id="host" name="host" required dark />

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <Input label="Visit Date" id="date" name="date" type="date" required dark />
                                <Input label="Visit Time" id="time" name="time" type="time" required dark />
                            </div>

                            <div className="pt-4 flex justify-end space-x-4">
                                <Button type="button" variant="outline-dark" onClick={() => navigate('/')}>Cancel</Button>
                                <Button type="submit" variant="gradient">Submit Registration</Button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </BackgroundAnimation>
    );
};

export default PreRegistration;
