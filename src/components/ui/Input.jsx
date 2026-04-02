import React from 'react';

const Input = ({ label, id, error, dark = false, ...props }) => {
    return (
        <div className="flex flex-col space-y-1">
            {label && <label htmlFor={id} className={`text-sm font-medium ${dark ? 'text-gray-200' : 'text-gray-700'}`}>{label}</label>}
            <input
                id={id}
                className={`px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${dark
                        ? 'bg-white/10 border-white/20 text-white placeholder-gray-400 focus:bg-white/20 focus:border-white/30 focus:ring-blue-400'
                        : 'bg-white border-gray-300 text-gray-900 focus:ring-blue-500 hover:border-blue-400'
                    } ${error ? 'border-red-500 focus:ring-red-500' : ''}`}
                {...props}
            />
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
};

export default Input;
