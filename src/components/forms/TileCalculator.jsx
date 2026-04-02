import React, { useState } from 'react';
import { CalculatorIcon } from '@heroicons/react/24/outline';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { usePortal } from '../../context/PortalContext';

const TileCalculator = () => {
    const { tiles } = usePortal();
    const [length, setLength] = useState('');
    const [width, setWidth] = useState('');
    const [selectedTileId, setSelectedTileId] = useState('');
    const [results, setResults] = useState(null);

    const calculateTiles = () => {
        const l = parseFloat(length);
        const w = parseFloat(width);

        if (!l || !w || !selectedTileId) return;

        const tile = tiles.find(t => t.id === selectedTileId);
        if (!tile) return;

        // Area in sq ft (assuming inputs are in feet)
        const totalAreaSqFt = l * w;

        // Add 10% wastage buffer (standard practice)
        const areaWithBuffer = totalAreaSqFt * 1.1;

        // Extract tile dimensions from string like "600x600" (assuming mm)
        // Convert to sq ft for calculation: 1 sq meter = 10.764 sq ft
        // 600mm x 600mm = 0.36 sq m = ~3.87 sq ft
        const [tL, tW] = tile.size.split('x').map(Number);
        const tileAreaSqM = (tL / 1000) * (tW / 1000);
        const tileAreaSqFt = tileAreaSqM * 10.764;

        const tilesNeeded = Math.ceil(areaWithBuffer / tileAreaSqFt);
        const estimatedCost = Math.round(areaWithBuffer * tile.price);

        setResults({
            totalArea: totalAreaSqFt.toFixed(2),
            areaWithBuffer: areaWithBuffer.toFixed(2),
            tilesNeeded,
            estimatedCost,
            tileName: tile.name
        });
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                <div className="p-2 bg-indigo-50 rounded-lg">
                    <CalculatorIcon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">Tile Area Calculator</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Input
                    label="Room Length (ft)"
                    type="number"
                    min="1"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    placeholder="e.g. 12"
                />
                <Input
                    label="Room Width (ft)"
                    type="number"
                    min="1"
                    value={width}
                    onChange={(e) => setWidth(e.target.value)}
                    placeholder="e.g. 15"
                />
                <div className="flex flex-col space-y-1">
                    <label className="text-sm font-medium text-gray-700">Select Tile Type</label>
                    <select
                        className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        value={selectedTileId}
                        onChange={(e) => setSelectedTileId(e.target.value)}
                    >
                        <option value="">Choose a tile...</option>
                        {tiles.map(t => (
                            <option key={t.id} value={t.id}>{t.name} ({t.size})</option>
                        ))}
                    </select>
                </div>
            </div>

            <Button
                onClick={calculateTiles}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                disabled={!length || !width || !selectedTileId}
            >
                Calculate Materials
            </Button>

            {results && (
                <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-lg p-6 animate-fade-in-up">
                    <h4 className="text-lg font-bold text-indigo-900 mb-4 text-center">Estimation Results</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-50 flex flex-col justify-center">
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Total Area</p>
                            <p className="text-2xl font-bold text-gray-900">{results.totalArea} <span className="text-sm font-medium text-gray-500">sq.ft</span></p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-50 flex flex-col justify-center">
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">With 10% Waste</p>
                            <p className="text-2xl font-bold text-gray-900">{results.areaWithBuffer} <span className="text-sm font-medium text-gray-500">sq.ft</span></p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-50 flex flex-col justify-center">
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Tiles Required</p>
                            <p className="text-2xl font-bold text-indigo-600">{results.tilesNeeded} <span className="text-sm font-medium text-indigo-400">units</span></p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-50 flex flex-col justify-center">
                            <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Est. Material Cost</p>
                            <p className="text-2xl font-bold text-green-600">₹{results.estimatedCost.toLocaleString()}</p>
                        </div>
                    </div>
                    <p className="text-xs text-center text-gray-500 mt-4">*This is an estimate based on standard calculations for {results.tileName}. Actual requirements may vary.</p>
                </div>
            )}
        </div>
    );
};

export default TileCalculator;
