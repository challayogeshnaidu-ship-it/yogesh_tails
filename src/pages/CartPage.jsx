import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';
import { TrashIcon, MinusIcon, PlusIcon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const CartPage = () => {
    const navigate = useNavigate();
    const { cart, removeFromCart, updateCartQuantity, cartTotal, clearCart } = usePortal();

    if (cart.length === 0) {
        return (
            <div className="space-y-6 pb-12">
                <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
                <Card className="p-12 text-center">
                    <ShoppingCartIcon className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                    <h3 className="text-lg font-bold text-gray-700 mb-2">Your cart is empty</h3>
                    <p className="text-gray-500 mb-6">Browse our tile catalog and add items to your cart.</p>
                    <Button onClick={() => navigate('/tile-catalog')}>Browse Tile Catalog</Button>
                </Card>
            </div>
        );
    }

    return (
        <div className="space-y-6 pb-12">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
                    <p className="text-gray-500 text-sm">{cart.length} item{cart.length !== 1 ? 's' : ''} in your cart</p>
                </div>
                <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700 font-medium">Clear Cart</button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="xl:col-span-2 space-y-4">
                    {cart.map(item => (
                        <Card key={item.tileId} className="p-4">
                            <div className="flex gap-4 items-center">
                                <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                                    <img src={item.tileImage} alt={item.tileName} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-base font-bold text-gray-900 truncate">{item.tileName}</h3>
                                    <p className="text-sm text-gray-500">{item.tileSize}</p>
                                    <p className="text-lg font-bold text-green-600 mt-1">₹{item.price} <span className="text-xs text-gray-400 font-normal">/ sq.ft</span></p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => updateCartQuantity(item.tileId, item.quantity - 1)}
                                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                    >
                                        <MinusIcon className="h-4 w-4" />
                                    </button>
                                    <span className="w-10 text-center font-bold text-gray-900">{item.quantity}</span>
                                    <button
                                        onClick={() => updateCartQuantity(item.tileId, item.quantity + 1)}
                                        className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                    >
                                        <PlusIcon className="h-4 w-4" />
                                    </button>
                                </div>
                                <div className="text-right min-w-[80px]">
                                    <p className="text-lg font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                                </div>
                                <button onClick={() => removeFromCart(item.tileId)} className="text-red-400 hover:text-red-600 p-2">
                                    <TrashIcon className="h-5 w-5" />
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Order Summary */}
                <div className="xl:col-span-1">
                    <Card className="p-6 sticky top-24">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Order Summary</h3>
                        <div className="space-y-3 mb-6">
                            {cart.map(item => (
                                <div key={item.tileId} className="flex justify-between text-sm">
                                    <span className="text-gray-600 truncate max-w-[200px]">{item.tileName} × {item.quantity}</span>
                                    <span className="font-medium text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between pt-4 border-t border-gray-200 mb-6">
                            <span className="text-lg font-bold text-gray-900">Total</span>
                            <span className="text-xl font-black text-green-600">₹{cartTotal.toLocaleString()}</span>
                        </div>
                        <Button
                            onClick={() => navigate('/deal-request-form')}
                            className="w-full py-3 text-base font-bold"
                        >
                            Proceed to Deal Request
                        </Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
