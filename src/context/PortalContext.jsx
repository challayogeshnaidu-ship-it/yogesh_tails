import React, { createContext, useState, useContext, useEffect } from 'react';

const PortalContext = createContext();

export const usePortal = () => {
    return useContext(PortalContext);
};

export const PortalProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);

    // ── Tile Generation ──
    const generateTiles = () => {
        const categories = [
            { id: 'Floor Tiles', type: 'Porcelain' },
            { id: 'Kitchen Tiles', type: 'Ceramic' },
            { id: 'Bathroom Tiles', type: 'Glass' },
            { id: 'Outdoor Tiles', type: 'Stone' },
            { id: 'Industrial Tiles', type: 'Heavy Duty' }
        ];
        const sizes = ['300x300', '400x400', '600x600', '800x800', '200x1200', '100x300'];
        const adjectives = ['Premium', 'Classic', 'Modern', 'Rustic', 'Elegant', 'Minimalist', 'Royal', 'Urban'];
        const colors = ['White', 'Grey', 'Black', 'Beige', 'Blue', 'Terracotta', 'Marble', 'Oak'];
        const suffixes = ['Matte', 'Glossy', 'Satin', 'Textured', 'Polished'];
        const baseTiles = [
            { id: 'T-001', name: 'Marble Elegance', category: 'Floor Tiles', type: 'Porcelain', size: '600x600', price: 120, stock: 5000, image: 'https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=800' },
            { id: 'T-002', name: 'Rustic Oak Wood', category: 'Floor Tiles', type: 'Ceramic', size: '200x1200', price: 95, stock: 3500, image: 'https://images.unsplash.com/photo-1510627489930-0c1b0bfeb9b9?auto=format&fit=crop&q=80&w=800' },
            { id: 'T-003', name: 'Ocean Blue Mosaic', category: 'Bathroom Tiles', type: 'Glass', size: '300x300', price: 150, stock: 1200, image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800' },
            { id: 'T-004', name: 'Industrial Concrete', category: 'Industrial Tiles', type: 'Porcelain', size: '800x800', price: 110, stock: 8000, image: 'https://images.unsplash.com/photo-1600565193334-0d09472d6f7a?auto=format&fit=crop&q=80&w=800' },
            { id: 'T-005', name: 'Terracotta Outdoor', category: 'Outdoor Tiles', type: 'Ceramic', size: '400x400', price: 85, stock: 6000, image: 'https://images.unsplash.com/photo-1604147706283-d7119b5b822c?auto=format&fit=crop&q=80&w=800' },
            { id: 'T-006', name: 'White Subway', category: 'Kitchen Tiles', type: 'Ceramic', size: '100x300', price: 60, stock: 10000, image: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&q=80&w=800' },
        ];
        let generatedTiles = [...baseTiles];
        const curatedTileImages = [
            '1584622781564-1d987f7333c1', '1510627489930-0c1b0bfeb9b9', '1620626011761-996317b8d101',
            '1600565193334-0d09472d6f7a', '1604147706283-d7119b5b822c', '1556909212-d5b604d0c90d',
            '1505409859467-3a796fd5798e', '1517646287270-a5a9ca602f5c', '1522273400909-fd1a8f77637e',
            '1484154218962-a197022b5858', '1600607686527-6fb886090705', '1584622650111-993a426fbf0a',
            '1611019054707-1602c38fb420', '1628157778235-ef7da41300ce', '1588647558661-bc0120c18408',
            '1533090161767-e6ffeddb3683', '1615403916584-884d5dfd3d44', '1585128719715-40e137c8bd72',
            '1513694203202-7a0e71360699', '1591825729269-ca3b6ecba7c1'
        ];
        categories.forEach((cat, index) => {
            for (let i = 1; i <= 60; i++) {
                const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
                const color = colors[Math.floor(Math.random() * colors.length)];
                const suf = suffixes[Math.floor(Math.random() * suffixes.length)];
                const size = sizes[Math.floor(Math.random() * sizes.length)];
                const imageIndex = (index * 100 + i) % curatedTileImages.length;
                generatedTiles.push({
                    id: `T-${cat.id.substring(0, 3).toUpperCase()}-${i.toString().padStart(4, '0')}`,
                    name: `${adj} ${color} ${suf} ${cat.id.split(' ')[0]}`,
                    category: cat.id, type: cat.type, size, price: Math.floor(Math.random() * 200) + 40,
                    stock: Math.floor(Math.random() * 10000) + 500,
                    image: `https://images.unsplash.com/photo-${curatedTileImages[imageIndex]}?auto=format&fit=crop&q=80&w=800`
                });
            }
        });
        return generatedTiles;
    };

    const API_URL = 'http://localhost:8888/api';
    const [tiles, setTiles] = useState(generateTiles());
    const [deals, setDeals] = useState([]);
    const [checkins, setCheckins] = useState([]);
    const [showCheckInPopup, setShowCheckInPopup] = useState(false);
    const [credentialRequests, setCredentialRequests] = useState([]);
    const [token, setToken] = useState(localStorage.getItem('orientbell_token') || null);

    // ── Cart (localStorage persisted) ──
    const loadCart = () => {
        try {
            const saved = localStorage.getItem('orientbell_cart');
            return saved ? JSON.parse(saved) : [];
        } catch { return []; }
    };
    const [cart, setCart] = useState(loadCart());

    useEffect(() => {
        localStorage.setItem('orientbell_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (tile) => {
        setCart(prev => {
            const existing = prev.find(item => item.tileId === tile.id);
            if (existing) {
                return prev.map(item => item.tileId === tile.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, {
                tileId: tile.id,
                tileName: tile.name,
                tileImage: tile.image,
                tileSize: tile.size,
                price: tile.price,
                quantity: 1
            }];
        });
    };

    const removeFromCart = (tileId) => {
        setCart(prev => prev.filter(item => item.tileId !== tileId));
    };

    const updateCartQuantity = (tileId, quantity) => {
        if (quantity < 1) return removeFromCart(tileId);
        setCart(prev => prev.map(item => item.tileId === tileId ? { ...item, quantity } : item));
    };

    const clearCart = () => setCart([]);

    const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // ── Auth ──
    const login = async (email, password) => {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            // Handle non-JSON or other error responses
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                const text = await response.text();
                console.error('Unexpected response format:', text.substring(0, 100));
                return { success: false, error: 'Server returned an invalid response. Please check backend logs.' };
            }

            const data = await response.json();
            if (response.ok) {
                setToken(data.token); setCurrentUser(data.user);
                localStorage.setItem('orientbell_token', data.token);
                return { success: true, role: data.user.role };
            }
            return { success: false, error: data.message || 'Login failed.' };
        } catch (err) {
            console.error('Login connection error:', err);
            return { success: false, error: 'Cannot connect to server. Ensure backend is running on port 8888.' };
        }
    };

    const signup = async (name, email, password) => {
        try {
            const response = await fetch(`${API_URL}/auth/signup`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                return { success: false, error: 'Server returned an invalid response format.' };
            }

            const data = await response.json();
            if (response.ok) {
                setToken(data.token); setCurrentUser(data.user);
                localStorage.setItem('orientbell_token', data.token);
                return { success: true, role: data.user.role };
            }
            return { success: false, error: data.message || 'Sign up failed.' };
        } catch (err) {
            return { success: false, error: 'Cannot connect to server.' };
        }
    };

    const requestCredentials = async (name, email, phone, company, password) => {
        try {
            const response = await fetch(`${API_URL}/auth/request-credentials`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, phone, company, password })
            });
            const data = await response.json();
            if (response.ok) return { success: true, message: data.message };
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Server connection failed' }; }
    };

    const changePassword = async (currentPassword, newPassword) => {
        try {
            const response = await fetch(`${API_URL}/auth/change-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                body: JSON.stringify({ currentPassword, newPassword })
            });
            const data = await response.json();
            if (response.ok) return { success: true, message: data.message };
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Server connection failed' }; }
    };

    const fetchCredentialRequests = async () => {
        try {
            const response = await fetch(`${API_URL}/auth/credential-requests`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await response.json();
            if (response.ok) setCredentialRequests(data);
        } catch (err) { console.error('Failed to load credential requests', err); }
    };

    const approveCredentialRequest = async (id) => {
        try {
            const response = await fetch(`${API_URL}/auth/credential-requests/${id}/approve`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
            });
            const data = await response.json();
            if (response.ok) { await fetchCredentialRequests(); return { success: true, message: data.message }; }
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Server connection failed' }; }
    };

    const rejectCredentialRequest = async (id) => {
        try {
            const response = await fetch(`${API_URL}/auth/credential-requests/${id}/reject`, {
                method: 'POST', headers: { Authorization: `Bearer ${token}` }
            });
            if (response.ok) { await fetchCredentialRequests(); return { success: true }; }
            return { success: false };
        } catch (err) { return { success: false }; }
    };

    const logout = () => {
        setToken(null); setCurrentUser(null);
        localStorage.removeItem('orientbell_token');
        setDeals([]); setCredentialRequests([]);
    };

    // ── Deal Management (new API) ──
    const fetchDeals = async () => {
        try {
            const response = await fetch(`${API_URL}/deals`);
            const data = await response.json();
            if (Array.isArray(data)) setDeals(data);
        } catch (err) { console.error('Failed to load deals', err); }
    };

    const createDeal = async (dealData) => {
        try {
            const response = await fetch(`${API_URL}/deals`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dealData)
            });
            const data = await response.json();
            if (response.ok) {
                await fetchDeals();
                return { success: true, message: data.message, deal: data.deal };
            }
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Unable to create deal request. Please try again.' }; }
    };

    const updateDealStatus = async (id, status) => {
        try {
            const response = await fetch(`${API_URL}/deals/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            const data = await response.json();
            if (response.ok) {
                await fetchDeals();
                return { success: true };
            }
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Unable to update deal. Please try again.' }; }
    };

    const setUpiId = async (id, upiId) => {
        try {
            const response = await fetch(`${API_URL}/deals/${id}/set-upi`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ upiId })
            });
            const data = await response.json();
            if (response.ok) { await fetchDeals(); return { success: true, message: data.message }; }
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Unable to set UPI ID. Please try again.' }; }
    };

    const submitPaymentProof = async (id, paymentProof) => {
        try {
            const response = await fetch(`${API_URL}/deals/${id}/submit-payment`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ paymentProof })
            });
            const data = await response.json();
            if (response.ok) { await fetchDeals(); return { success: true, message: data.message }; }
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Unable to submit payment proof. Please try again.' }; }
    };

    // Load deals on mount and when user changes
    useEffect(() => {
        fetchDeals();
    }, []);

    // ── Check-In Management ──
    const fetchCheckins = async () => {
        try {
            const response = await fetch(`${API_URL}/checkins`);
            const data = await response.json();
            if (Array.isArray(data)) setCheckins(data);
        } catch (err) { console.error('Failed to load check-ins', err); }
    };

    const createCheckIn = async (checkInData) => {
        try {
            const response = await fetch(`${API_URL}/checkins`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(checkInData)
            });
            const data = await response.json();
            if (response.ok) {
                await fetchCheckins();
                return { success: true, message: data.message, checkIn: data.checkIn };
            }
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Unable to create check-in. Please try again.' }; }
    };

    const updateCheckInStatus = async (id, status) => {
        try {
            const response = await fetch(`${API_URL}/checkins/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status })
            });
            const data = await response.json();
            if (response.ok) {
                await fetchCheckins();
                return { success: true };
            }
            return { success: false, error: data.message };
        } catch (err) { return { success: false, error: 'Unable to update check-in status.' }; }
    };

    useEffect(() => {
        if (token && currentUser && (currentUser.role === 'salesman' || currentUser.role === 'admin')) {
            fetchCredentialRequests();
        }
    }, [token, currentUser]);

    // Tile Management
    const updateTilePrice = (id, newPrice) => {
        setTiles(prev => prev.map(t => t.id === id ? { ...t, price: newPrice } : t));
    };
    const addTile = (tileData) => {
        const id = `T-${Math.floor(100 + Math.random() * 900)}`;
        setTiles(prev => [...prev, { ...tileData, id }]);
    };

    return (
        <PortalContext.Provider value={{
            currentUser, login, signup, logout, requestCredentials, changePassword,
            tiles, updateTilePrice, addTile,
            deals, fetchDeals, createDeal, updateDealStatus, setUpiId, submitPaymentProof,
            credentialRequests, fetchCredentialRequests, approveCredentialRequest, rejectCredentialRequest,
            cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartTotal, cartCount,
            checkins, fetchCheckins, createCheckIn, updateCheckInStatus,
            showCheckInPopup, setShowCheckInPopup
        }}>
            {children}
        </PortalContext.Provider>
    );
};
