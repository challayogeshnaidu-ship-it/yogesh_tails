import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import CustomerCheckInPopup from '../components/CustomerCheckInPopup';
import { usePortal } from '../context/PortalContext';
import { MagnifyingGlassIcon, PlusIcon, TagIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';

const TileCatalog = () => {
    const { tiles, currentUser, addToCart } = usePortal();
    const location = useLocation();
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [addedFeedback, setAddedFeedback] = useState(null);

    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const categoryParam = queryParams.get('category');
        if (categoryParam) setSelectedCategory(categoryParam);
    }, [location.search]);

    const categories = ['All', ...new Set(tiles.map(t => t.category))];

    const filteredTiles = tiles.filter(tile => {
        const matchesSearch = tile.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            tile.type.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || tile.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const canEdit = currentUser?.role === 'admin' || currentUser?.role === 'salesman';

    const handleAddToCart = (tile) => {
        if (!currentUser) {
            navigate('/login/customer');
            return;
        }
        addToCart(tile);
        setAddedFeedback(tile.id);
        setTimeout(() => setAddedFeedback(null), 1500);
    };

    return (
        <>
            <CustomerCheckInPopup />
            <div className="space-y-6 pb-12">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Tile Details Catalog</h1>
                        <p className="text-gray-500 text-sm">Browse Orientbell's premium tile collections.</p>
                    </div>
                    {canEdit && (
                        <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                            <PlusIcon className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
                            Add New Tile
                        </button>
                    )}
                </div>

                <Card className="p-4 mb-8">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-1">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                placeholder="Search tiles by name or type..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex lg:overflow-x-visible overflow-x-auto whitespace-nowrap gap-2 pb-2 md:pb-0">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat
                                        ? 'bg-blue-100 text-blue-800 border border-blue-200'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-transparent'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTiles.map((tile) => (
                        <div key={tile.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="h-48 bg-gray-200 relative">
                                <img src={tile.image} alt={tile.name} className="w-full h-full object-cover" />
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 backdrop-blur-md">
                                        {tile.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{tile.name}</h3>
                                <div className="flex items-center text-sm text-gray-500 mb-2 gap-2">
                                    <TagIcon className="h-4 w-4" />
                                    <span>{tile.type}</span>
                                    <span className="text-gray-300">•</span>
                                    <span>{tile.size}</span>
                                </div>

                                <div className="flex justify-between items-end mt-4 pt-4 border-t border-gray-100">
                                    <div>
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Price per sq.ft</p>
                                        <p className="text-xl font-bold text-green-600">₹{tile.price}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase font-semibold">Stock</p>
                                        <p className={`text-sm font-bold ${tile.stock > 1000 ? 'text-blue-600' : 'text-yellow-600'}`}>
                                            {tile.stock.toLocaleString()} units
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleAddToCart(tile)}
                                    className={`mt-4 w-full text-center text-sm font-bold py-2.5 border rounded-lg transition-all flex items-center justify-center gap-2 ${addedFeedback === tile.id
                                        ? 'bg-green-600 text-white border-green-600'
                                        : 'bg-white hover:bg-[#1a237e] hover:text-white text-[#1a237e] border-[#1a237e]'
                                        }`}
                                >
                                    <ShoppingCartIcon className="h-4 w-4" />
                                    {addedFeedback === tile.id ? 'Added!' : 'Add to Cart'}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredTiles.length === 0 && (
                    <div className="text-center py-12">
                        <MagnifyingGlassIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">No tiles found</h3>
                        <p className="mt-1 text-sm text-gray-500">Try adjusting your search or category filters.</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default TileCatalog;
