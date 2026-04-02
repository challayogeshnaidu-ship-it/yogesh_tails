import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { usePortal } from '../context/PortalContext';
import { XMarkIcon, CheckCircleIcon, UserIcon, ClockIcon, ChatBubbleLeftRightIcon, DocumentArrowUpIcon } from '@heroicons/react/24/outline';

const CustomerCheckInPopup = () => {
    const { currentUser, createCheckIn, showCheckInPopup, setShowCheckInPopup } = usePortal();

    const [step, setStep] = useState('form'); // 'form' | 'qr'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [qrValue, setQrValue] = useState('');
    const [checkInResult, setCheckInResult] = useState(null);

    // Form fields
    const [name, setName] = useState(currentUser?.name || '');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [purpose, setPurpose] = useState('');
    const [timeNeeded, setTimeNeeded] = useState('');
    const [idProof, setIdProof] = useState('');
    const [idProofName, setIdProofName] = useState('');

    if (!showCheckInPopup) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!name || !age || !gender || !purpose || !timeNeeded) {
            setError('Please fill in all fields.');
            return;
        }
        if (age < 1 || age > 120) {
            setError('Please enter a valid age.');
            return;
        }
        if (!idProof) {
            setError('Please upload your ID proof.');
            return;
        }

        setLoading(true);
        const result = await createCheckIn({
            customerName: name,
            customerEmail: currentUser?.email || 'guest@orientbell.com',
            age: parseInt(age),
            gender,
            purpose,
            timeNeeded,
            idProof,
            source: currentUser?.role === 'dealer' ? 'dealer' : 'customer'
        });
        setLoading(false);

        if (result.success) {
            setCheckInResult(result.checkIn);
            setQrValue(result.checkIn.qrData);
            setStep('qr');
        } else {
            setError(result.error || 'Check-in failed. Please try again.');
        }
    };

    const handleClose = () => {
        setShowCheckInPopup(false);
        setStep('form');
        setError('');
        setQrValue('');
        setCheckInResult(null);
        setAge('');
        setGender('');
        setPurpose('');
        setTimeNeeded('');
        setIdProof('');
        setIdProofName('');
    };

    const purposeOptions = [
        'Buying Tiles for Home',
        'Buying Tiles for Office',
        'Renovation Project',
        'Bulk / Commercial Order',
        'Price Enquiry',
        'Showroom Visit',
        'Complaint / Return',
        'Other'
    ];

    const timeOptions = [
        '15 minutes',
        '30 minutes',
        '45 minutes',
        '1 hour',
        '1+ hours'
    ];

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            setError('ID proof must be less than 10MB.');
            e.target.value = '';
            return;
        }
        setError('');
        setIdProofName(file.name);
        const reader = new FileReader();
        reader.onloadend = () => {
            setIdProof(reader.result);
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={handleClose}>
            <div
                className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 rounded-2xl shadow-2xl border border-white/10 w-full max-w-md max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-blue-500/20">
                            <UserIcon className="h-5 w-5 text-blue-400" />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-white">
                                {step === 'form' ? 'Welcome! Check In' : 'Your QR Pass'}
                            </h2>
                            <p className="text-xs text-blue-300/70">
                                {step === 'form' ? 'Please provide your visit details' : 'Show this to the salesman'}
                            </p>
                        </div>
                    </div>
                    <button onClick={handleClose} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                        <XMarkIcon className="h-5 w-5 text-white/60 hover:text-white" />
                    </button>
                </div>

                {/* Body */}
                <div className="px-6 py-5">
                    {error && (
                        <div className="text-red-400 text-sm bg-red-900/30 p-3 rounded-lg mb-4 border border-red-500/20">
                            {error}
                        </div>
                    )}

                    {step === 'form' ? (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-blue-200 mb-1.5">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400/50 transition-all"
                                    placeholder="Your full name"
                                    required
                                />
                            </div>

                            {/* Age & Gender Row */}
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-blue-200 mb-1.5">Age</label>
                                    <input
                                        type="number"
                                        value={age}
                                        onChange={e => setAge(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400/50 transition-all"
                                        placeholder="e.g. 28"
                                        min="1"
                                        max="120"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-blue-200 mb-1.5">Gender</label>
                                    <select
                                        value={gender}
                                        onChange={e => setGender(e.target.value)}
                                        className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400/50 transition-all appearance-none cursor-pointer"
                                        required
                                    >
                                        <option value="" className="bg-slate-900">Select</option>
                                        <option value="Male" className="bg-slate-900">Male</option>
                                        <option value="Female" className="bg-slate-900">Female</option>
                                        <option value="Other" className="bg-slate-900">Other</option>
                                    </select>
                                </div>
                            </div>

                            {/* Purpose */}
                            <div>
                                <label className="block text-sm font-medium text-blue-200 mb-1.5">
                                    <ChatBubbleLeftRightIcon className="inline h-4 w-4 mr-1 -mt-0.5" />
                                    Purpose of Visit
                                </label>
                                <select
                                    value={purpose}
                                    onChange={e => setPurpose(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400/50 transition-all appearance-none cursor-pointer"
                                    required
                                >
                                    <option value="" className="bg-slate-900">Select purpose</option>
                                    {purposeOptions.map(opt => (
                                        <option key={opt} value={opt} className="bg-slate-900">{opt}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Time Needed */}
                            <div>
                                <label className="block text-sm font-medium text-blue-200 mb-1.5">
                                    <ClockIcon className="inline h-4 w-4 mr-1 -mt-0.5" />
                                    Time Needed with Salesman
                                </label>
                                <select
                                    value={timeNeeded}
                                    onChange={e => setTimeNeeded(e.target.value)}
                                    className="w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-400/50 transition-all appearance-none cursor-pointer"
                                    required
                                >
                                    <option value="" className="bg-slate-900">Select time</option>
                                    {timeOptions.map(opt => (
                                        <option key={opt} value={opt} className="bg-slate-900">{opt}</option>
                                    ))}
                                </select>
                            </div>

                            {/* ID Proof Upload */}
                            <div>
                                <label className="block text-sm font-medium text-blue-200 mb-1.5">
                                    <DocumentArrowUpIcon className="inline h-4 w-4 mr-1 -mt-0.5" />
                                    ID Proof <span className="text-blue-400/60 font-normal">(max 10MB)</span>
                                </label>
                                <div className="relative">
                                    <input
                                        type="file"
                                        accept="image/*,.pdf"
                                        onChange={handleFileUpload}
                                        className="hidden"
                                        id="id-proof-upload"
                                    />
                                    <label
                                        htmlFor="id-proof-upload"
                                        className="flex items-center gap-3 w-full px-4 py-2.5 bg-white/5 border border-white/15 rounded-xl text-white cursor-pointer hover:bg-white/10 transition-all"
                                    >
                                        <DocumentArrowUpIcon className="h-5 w-5 text-blue-400 flex-shrink-0" />
                                        <span className={`text-sm truncate ${idProofName ? 'text-white' : 'text-white/30'}`}>
                                            {idProofName || 'Click to upload ID proof (Aadhaar, PAN, etc.)'}
                                        </span>
                                    </label>
                                </div>
                                {idProof && (
                                    <div className="mt-2 flex items-center gap-2">
                                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/20 bg-white/5">
                                            {idProof.startsWith('data:image') ? (
                                                <img src={idProof} alt="ID Preview" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-blue-300 text-[10px] font-bold">PDF</div>
                                            )}
                                        </div>
                                        <span className="text-xs text-green-400 font-medium">✓ Uploaded</span>
                                        <button type="button" onClick={() => { setIdProof(''); setIdProofName(''); }} className="text-xs text-red-400 hover:text-red-300 ml-auto">Remove</button>
                                    </div>
                                )}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 mt-2 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm tracking-wide"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Generating QR Pass...
                                    </span>
                                ) : 'Generate My QR Pass'}
                            </button>
                        </form>
                    ) : (
                        /* QR Code Result */
                        <div className="text-center space-y-5">
                            <div className="flex items-center justify-center gap-2 text-green-400">
                                <CheckCircleIcon className="h-6 w-6" />
                                <span className="font-bold text-sm">Check-In Successful!</span>
                            </div>

                            {/* QR Code */}
                            <div className="bg-white rounded-2xl p-5 mx-auto w-fit shadow-xl">
                                <QRCode
                                    value={qrValue}
                                    size={200}
                                    level="H"
                                    bgColor="#FFFFFF"
                                    fgColor="#1e293b"
                                />
                            </div>

                            {/* Details Summary */}
                            {checkInResult && (
                                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-left space-y-2">
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                            <span className="text-blue-300 font-medium">Name:</span>
                                            <p className="text-white">{checkInResult.customerName}</p>
                                        </div>
                                        <div>
                                            <span className="text-blue-300 font-medium">Age:</span>
                                            <p className="text-white">{checkInResult.age}</p>
                                        </div>
                                        <div>
                                            <span className="text-blue-300 font-medium">Gender:</span>
                                            <p className="text-white">{checkInResult.gender}</p>
                                        </div>
                                        <div>
                                            <span className="text-blue-300 font-medium">Time:</span>
                                            <p className="text-white">{checkInResult.timeNeeded}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <span className="text-blue-300 font-medium text-sm">Purpose:</span>
                                        <p className="text-white text-sm">{checkInResult.purpose}</p>
                                    </div>
                                </div>
                            )}

                            <p className="text-blue-200/60 text-xs">Show this QR code to the salesman at the counter</p>

                            <button
                                onClick={handleClose}
                                className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-500/25 transition-all text-sm"
                            >
                                Continue Browsing
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CustomerCheckInPopup;
