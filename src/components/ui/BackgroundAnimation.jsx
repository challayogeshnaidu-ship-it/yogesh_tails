import React, { useEffect, useState } from 'react';

const BackgroundAnimation = ({ children }) => {
    return (
        <div className="min-h-screen relative flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-900 animate-gradient-xy bg-[linear-gradient(135deg,#0f172a,#1e3a8a,#4f46e5,#7c3aed)] overflow-x-hidden">

            {/* Ambient Lighting Orbs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none fixed">
                <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] rounded-full bg-blue-500/20 blur-3xl animate-float mix-blend-screen"></div>
                <div className="absolute top-[40%] right-[10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-3xl animate-float-delayed mix-blend-screen"></div>
                <div className="absolute bottom-[10%] left-[30%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-3xl animate-pulse-slow mix-blend-screen"></div>
            </div>

            {/* 3D Flying Robot / Drone SVG */}
            <div className="absolute bottom-1/4 right-[15%] z-0 pointer-events-none fixed animate-robot drop-shadow-2xl opacity-80 mix-blend-screen hidden lg:block">
                <svg width="200" height="180" viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g filter="url(#glow)">
                        {/* Robot Body */}
                        <path d="M100 40C66.8629 40 40 66.8629 40 100C40 133.137 66.8629 160 100 160C133.137 160 160 133.137 160 100C160 66.8629 133.137 40 100 40Z" fill="url(#bot-gradient)" stroke="#4F46E5" strokeWidth="4" />

                        {/* Robot Eye */}
                        <ellipse cx="100" cy="90" rx="30" ry="15" fill="#1E1E1E" />
                        <ellipse cx="100" cy="90" rx="20" ry="8" fill="#00FFCC" filter="url(#eye-glow)" />

                        {/* Antenna Base */}
                        <rect x="95" y="25" width="10" height="15" fill="#4F46E5" />

                        {/* Antenna Bulb */}
                        <circle cx="100" cy="15" r="10" fill="#FF3366" filter="url(#eye-glow)" />

                        {/* Left Wing / Engine */}
                        <path d="M40 100Q20 120 10 100Q20 80 40 100Z" fill="url(#bot-gradient)" />
                        <ellipse cx="25" cy="100" rx="8" ry="15" fill="#00FFCC" filter="url(#eye-glow)" />

                        {/* Right Wing / Engine */}
                        <path d="M160 100Q180 120 190 100Q180 80 160 100Z" fill="url(#bot-gradient)" />
                        <ellipse cx="175" cy="100" rx="8" ry="15" fill="#00FFCC" filter="url(#eye-glow)" />
                    </g>

                    <defs>
                        <radialGradient id="bot-gradient" cx="0.5" cy="0.5" r="0.5" fx="0.3" fy="0.3">
                            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                            <stop offset="50%" stopColor="#818CF8" stopOpacity="0.7" />
                            <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.9" />
                        </radialGradient>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="8" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                        <filter id="eye-glow">
                            <feGaussianBlur stdDeviation="4" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>
                </svg>
            </div>

            {/* Main Content Wrapper */}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>

        </div>
    );
};

export default BackgroundAnimation;
