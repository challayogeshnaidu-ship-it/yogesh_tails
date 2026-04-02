import React from 'react';
import { Link } from 'react-router-dom';
import {
    ShoppingCartIcon,
    MagnifyingGlassIcon,
    MapPinIcon,
    Bars3Icon
} from '@heroicons/react/24/outline';
import { usePortal } from '../context/PortalContext';

const Home = () => {
    const { tiles, currentUser, addToCart } = usePortal();

    const categories = [
        { name: 'Bathroom Tiles', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200' },
        { name: 'Kitchen Tiles', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=200' },
        { name: 'Floor Tiles', image: 'https://images.unsplash.com/photo-1600607688969-a5bfcd64bd28?auto=format&fit=crop&q=80&w=200' },
        { name: 'Outdoor Tiles', image: 'https://images.unsplash.com/photo-1604709187311-2eb2db73b6b6?auto=format&fit=crop&q=80&w=200' },
        { name: 'Wall Tiles', image: 'https://images.unsplash.com/photo-1505691938895-1758d7bef511?auto=format&fit=crop&q=80&w=200' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Top Header - Official Orientbell Style */}
            <header className="bg-white sticky top-0 z-40 shadow-sm border-b border-gray-200">
                {/* Top strip */}
                <div className="bg-[#fbc02d] text-yellow-900 px-4 py-1.5 flex justify-between items-center text-xs font-bold tracking-wide">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1"><MapPinIcon className="h-3.5 w-3.5" /> Deliver to 110001</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="https://www.orientbell.com" target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-1">Visit Official Orientbell.com &rarr;</a>
                    </div>
                </div>

                {/* Main Header */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
                    {/* Logo Area */}
                    <div className="flex items-center gap-3">
                        <Bars3Icon className="h-6 w-6 text-gray-700 lg:hidden cursor-pointer" />
                        <Link to="/" className="flex items-center">
                            <h1 className="text-2xl font-black tracking-tighter text-[#1a237e]">
                                ORIENT<span className="text-[#fbc02d]">BELL</span> <span className="text-sm font-medium tracking-normal text-gray-500 hidden sm:inline-block border-l-2 border-gray-300 ml-2 pl-2">Tiles</span>
                            </h1>
                        </Link>
                    </div>

                    {/* Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-2xl mx-8 relative">
                        <input
                            type="text"
                            placeholder="Search for Wall, Floor or Bathroom Tiles..."
                            className="w-full bg-gray-100 border border-gray-200 rounded py-2.5 pl-4 pr-10 focus:ring-2 focus:ring-[#fbc02d] focus:border-[#fbc02d] focus:bg-white transition-all text-sm outline-none shadow-inner"
                        />
                        <button className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-[#fbc02d]">
                            <MagnifyingGlassIcon className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Specific Login Actions requested by user */}
                    <div className="flex items-center gap-3 shrink-0">
                        <Link to="/login/customer" className="hidden sm:flex text-sm font-bold text-[#1a237e] hover:bg-yellow-50 px-4 py-2 rounded border border-[#1a237e]/30 transition-colors">
                            Customer Login
                        </Link>
                        <Link to="/login/dealer" className="hidden sm:flex text-sm font-bold text-[#fbc02d] hover:bg-yellow-50 px-4 py-2 rounded border border-[#fbc02d]/50 transition-colors">
                            Request a Deal
                        </Link>
                        <Link to="/login/salesman" className="text-sm font-bold bg-[#1a237e] text-white hover:bg-blue-900 px-4 py-2 rounded shadow-sm transition-colors whitespace-nowrap">
                            Salesman Login
                        </Link>
                    </div>
                </div>

                {/* Mobile Search */}
                <div className="md:hidden px-4 pb-3">
                    <div className="relative">
                        <input type="text" placeholder="Search for Tiles..." className="w-full bg-gray-100 border border-gray-200 rounded py-2 pl-3 pr-10 text-sm outline-none shadow-inner" />
                        <MagnifyingGlassIcon className="absolute right-3 top-2.5 h-4 w-4 text-gray-500" />
                    </div>
                </div>
            </header>

            {/* Floating "Make a Deal" button (Requested by user) */}
            <div className="fixed left-6 bottom-6 z-50 animate-bounce cursor-pointer hover:scale-105 transition-transform">
                <Link to="/login/dealer">
                    <button className="bg-[#fbc02d] text-yellow-900 hover:bg-yellow-400 font-black py-3.5 px-6 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center gap-2 border border-yellow-300">
                        <ShoppingCartIcon className="h-6 w-6 stroke-2" />
                        <span className="tracking-wide">Make a Deal</span>
                    </button>
                </Link>
            </div>

            {/* Hero Carousel Area */}
            <div className="w-full bg-gray-200 relative overflow-hidden">
                <div className="w-full h-[300px] md:h-[450px] relative">
                    <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=1600" alt="Beautiful Living Room Tiles" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1a237e]/90 via-[#1a237e]/60 to-transparent flex flex-col justify-center px-8 md:px-24 text-white">
                        <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight drop-shadow-md">Transform Your<br /><span className="text-[#fbc02d]">Living Space</span></h2>
                        <p className="text-lg md:text-xl font-medium max-w-lg mb-8 text-gray-200 drop-shadow">Discover our premium range of vitrified and ceramic floor tiles with 600+ unique 3D designs.</p>
                        <Link to="/login/dealer" className="bg-[#fbc02d] text-yellow-900 font-extrabold px-8 py-3.5 w-max rounded text-sm uppercase tracking-wider hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/30">
                            Request Deal Now
                        </Link>
                    </div>
                </div>
            </div>

            {/* Shop by Category */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <h3 className="text-2xl font-black text-[#1a237e] mb-8 uppercase tracking-wider relative inline-block">
                    Shop By Category
                    <span className="absolute bottom-0 left-0 w-1/2 h-1.5 bg-[#fbc02d] -mb-3 rounded-full"></span>
                </h3>

                <div className="flex overflow-x-auto gap-8 pb-4 pt-4 hide-scrollbar snap-x">
                    {categories.map((cat, idx) => (
                        <Link to={`/tile-catalog?category=${cat.name}`} key={idx} className="flex flex-col items-center flex-shrink-0 group cursor-pointer snap-start">
                            <div className="h-32 w-32 md:h-40 md:w-40 rounded-full overflow-hidden border-4 border-white shadow-lg group-hover:border-[#fbc02d] group-hover:shadow-yellow-500/20 transition-all relative">
                                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <span className="mt-4 text-sm font-bold text-gray-800 group-hover:text-[#1a237e]">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Best Selling Products */}
            <div className="bg-white border-t border-gray-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <h3 className="text-2xl font-black text-[#1a237e] mb-10 uppercase tracking-wider relative inline-block">
                        Best Selling Tiles
                        <span className="absolute bottom-0 left-0 w-1/3 h-1.5 bg-[#fbc02d] -mb-3 rounded-full"></span>
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                        {tiles.slice(0, 10).map((tile) => (
                            <div key={tile.id} className="bg-white border border-gray-200 hover:border-[#1a237e]/30 rounded-lg hover:shadow-xl transition-all duration-300 group flex flex-col relative overflow-hidden">
                                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 relative">
                                    <img src={tile.image} alt={tile.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider rounded">{tile.category.split(' ')[0]}</div>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <h4 className="text-sm font-bold text-gray-900 line-clamp-2 leading-snug mb-2 group-hover:text-[#1a237e] transition-colors">{tile.name}</h4>
                                    <p className="text-[11px] font-medium text-gray-500 mb-3 bg-gray-50 inline-block px-2 py-1 rounded w-max">{tile.size} • {tile.type}</p>

                                    <div className="mt-auto">
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Price</p>
                                        <div className="flex items-end gap-1.5">
                                            <p className="text-lg font-black text-gray-900 leading-none">₹{tile.price}</p>
                                            <p className="text-[10px] text-gray-500 font-medium mb-0.5">/ sq.ft</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => {
                                            if (!currentUser) { window.location.href = '/login/customer'; return; }
                                            addToCart(tile);
                                        }}
                                        className="mt-5 w-full text-center bg-white hover:bg-[#1a237e] hover:text-white text-[#1a237e] text-xs font-bold py-2.5 border border-[#1a237e] transition-colors rounded shadow-sm flex items-center justify-center gap-1.5"
                                    >
                                        <ShoppingCartIcon className="h-4 w-4" />
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}} />
        </div>
    );
};

export default Home;
