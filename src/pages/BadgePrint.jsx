import React, { useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import QRCode from 'react-qr-code';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import Button from '../components/ui/Button';
import BackgroundAnimation from '../components/ui/BackgroundAnimation';
import { UserCircleIcon, BuildingOfficeIcon, UserIcon, CheckCircleIcon, ClockIcon } from '@heroicons/react/24/outline';

const BadgePrint = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const visitor = location.state?.visitor;
    const badgeRef = useRef(null);

    // If no visitor data is passed, redirect to home
    if (!visitor) {
        return (
            <BackgroundAnimation>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="glass-card p-8 text-center text-white">
                        <h2 className="text-2xl font-bold mb-4">No Visitor Data Found</h2>
                        <Button variant="outline-dark" onClick={() => navigate('/')}>Return Home</Button>
                    </div>
                </div>
            </BackgroundAnimation>
        );
    }

    // Calculate generic expiry time (8 hours from check-in)
    const [checkInDate, checkInTime] = visitor.checkInTime ? visitor.checkInTime.split(' ') : [visitor.visitDate, visitor.visitTime];

    const handleDownloadPdf = async () => {
        const element = badgeRef.current;
        if (!element) return;

        try {
            const canvas = await html2canvas(element, {
                scale: 2, // Higher resolution
                useCORS: true,
                backgroundColor: '#ffffff'
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: [86, 130] // Standard ID card size approximate (CR80 is 54x86, but we need slightly taller for the layout)
            });

            // Calculate dimensions to fit the PDF
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Visitor_Badge_${visitor.visitorName.replace(/\s+/g, '_')}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Failed to generate PDF. Please try again.');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <BackgroundAnimation>
            <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center overflow-x-hidden pt-20 pb-20 print-layout">

                {/* Badge Container (This is what gets captured/printed) */}
                <div
                    ref={badgeRef}
                    className="w-[350px] bg-white rounded-2xl shadow-2xl overflow-hidden relative border border-gray-100 flex flex-col badge-print-target"
                >
                    {/* Header Strip */}
                    <div className="h-24 bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
                        {/* Abstract background elements mapping corporate identity */}
                        <div className="absolute top-[-50%] left-[-10%] w-[120%] h-[120%] bg-white/10 rounded-full rotate-12 blur-sm"></div>
                        <h1 className="text-2xl font-black text-white tracking-widest uppercase z-10 drop-shadow-md">Visitor Pass</h1>
                    </div>

                    {/* Profile Area */}
                    <div className="flex flex-col items-center mt-[-40px] z-10">
                        <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg flex items-center justify-center">
                            <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300">
                                <UserCircleIcon className="h-16 w-16 text-gray-400" />
                            </div>
                        </div>
                        <h2 className="mt-4 text-2xl font-bold text-slate-800 text-center px-4 leading-tight">{visitor.visitorName}</h2>
                        <span className="mt-1 px-3 py-1 bg-green-100 text-green-800 text-xs font-bold rounded-full uppercase tracking-wide border border-green-200">
                            Authorized
                        </span>
                    </div>

                    {/* Visitor Details Area */}
                    <div className="p-6 flex-grow flex flex-col space-y-4">
                        <div className="flex items-start space-x-3 text-slate-700">
                            <BuildingOfficeIcon className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-xs text-gray-400 font-semibold uppercase">Company</p>
                                <p className="text-sm font-medium">{visitor.company}</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3 text-slate-700">
                            <UserIcon className="h-5 w-5 text-purple-500 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-xs text-gray-400 font-semibold uppercase">Host</p>
                                <p className="text-sm font-medium">{visitor.hostEmployee}</p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3 text-slate-700">
                            <CheckCircleIcon className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="text-xs text-gray-400 font-semibold uppercase">Purpose</p>
                                <p className="text-sm font-medium">{visitor.purpose}</p>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-3 mt-1 flex justify-between">
                            <div className="flex flex-col items-start text-slate-700">
                                <p className="text-xs text-gray-400 font-semibold uppercase flex border-0"><ClockIcon className="h-3 w-3 mr-1 inline" /> Check In</p>
                                <p className="text-xs font-bold">{checkInTime || 'N/A'}</p>
                            </div>
                            <div className="flex flex-col items-end text-slate-700">
                                <p className="text-xs text-gray-400 font-semibold uppercase flex border-0">Valid Until</p>
                                <p className="text-xs font-bold text-red-500">End of Day</p>
                            </div>
                        </div>
                    </div>

                    {/* Footer QR Area */}
                    <div className="bg-slate-50 p-6 border-t border-gray-100 flex flex-col items-center rounded-b-2xl">
                        <div className="bg-white p-2 rounded-lg shadow-sm mb-2 border border-gray-200">
                            <QRCode value={visitor.id} size={90} level="M" />
                        </div>
                        <p className="text-[10px] text-gray-400 font-mono tracking-wider">{visitor.id}</p>
                        <p className="text-[10px] text-gray-400 mt-2 text-center uppercase tracking-widest">Orientbell Smart Portal</p>
                    </div>
                </div>

                {/* Actions (Hidden during print) */}
                <div className="mt-8 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 z-10 no-print">
                    <Button onClick={handlePrint} variant="gradient" className="min-w-[150px] shadow-lg">
                        <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                        Print Badge
                    </Button>
                    <Button onClick={handleDownloadPdf} className="min-w-[150px] bg-white text-slate-800 hover:bg-slate-50 shadow-lg">
                        <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        Download PDF
                    </Button>
                    <Button onClick={() => navigate('/check-in')} variant="outline-dark" className="min-w-[150px]">
                        Close
                    </Button>
                </div>
            </div>
        </BackgroundAnimation>
    );
};

export default BadgePrint;
