import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import CredentialRequest from '../models/CredentialRequest.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret';

// Auth middleware (reusable)
const auth = (req, res, next) => {
    const token = req.header('Authorization')?.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });
    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch (e) {
        res.status(400).json({ message: 'Token is not valid' });
    }
};

// ─── Seed initial users ───
router.post('/seed', async (req, res) => {
    try {
        await User.deleteMany();
        const salt = await bcrypt.genSalt(10);
        // Salesman – fixed credentials
        const salesmanHash = await bcrypt.hash('kedhar@7', salt);
        await User.create({ name: 'Kedhar Naidu', email: 'kedharnaidu@tiles.in', passwordHash: salesmanHash, role: 'salesman' });
        // Admin
        const adminHash = await bcrypt.hash('password123', salt);
        await User.create({ name: 'Admin User', email: 'admin@orientbell.com', passwordHash: adminHash, role: 'admin' });
        res.json({ message: 'Users seeded successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── Customer Signup (only @gmail.com) ───
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'All fields are required.' });
        }
        if (!email.endsWith('@gmail.com')) {
            return res.status(400).json({ message: 'Only @gmail.com email addresses are allowed for customer sign-up.' });
        }
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ message: 'An account with this email already exists. Please log in.' });
        }
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);
        const user = await User.create({ name, email, passwordHash, role: 'customer' });
        const token = jwt.sign({ id: user._id, role: user.role, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
        res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── Login (Customer uses @gmail.com, Salesman uses fixed creds) ───
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not registered. Please sign up first.' });
        }
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Incorrect password.' });
        }
        const token = jwt.sign({ id: user._id, role: user.role, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '1d' });
        res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── Change Password ───
router.post('/change-password', auth, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            return res.status(400).json({ message: 'Both current and new password are required.' });
        }
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found.' });

        const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
        if (!isMatch) return res.status(401).json({ message: 'Current password is incorrect.' });

        const salt = await bcrypt.genSalt(10);
        user.passwordHash = await bcrypt.hash(newPassword, salt);
        await user.save();
        res.json({ message: 'Password changed successfully.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── Request Dealer Credentials (public – dealer sets own password) ───
router.post('/request-credentials', async (req, res) => {
    try {
        const { name, email, phone, company, password } = req.body;
        if (!name || !email || !phone || !password) {
            return res.status(400).json({ message: 'Name, email, phone and password are required.' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters.' });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'An account with this email already exists. Please log in.' });
        }
        const existing = await CredentialRequest.findOne({ email, status: 'pending' });
        if (existing) {
            return res.status(409).json({ message: 'A credential request for this email is already pending.' });
        }
        // Store hashed password in the credential request
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);
        const cr = await CredentialRequest.create({ name, email, phone, company, passwordHash });
        res.status(201).json({ message: 'Credential request submitted successfully! The salesman will review your request. Once approved, you can login with your email and password.', id: cr._id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── Salesman: Get all credential requests ───
router.get('/credential-requests', auth, async (req, res) => {
    try {
        if (req.user.role !== 'salesman' && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const requests = await CredentialRequest.find().sort({ createdAt: -1 });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── Salesman: Approve credential request (creates dealer user with pre-set password) ───
router.post('/credential-requests/:id/approve', auth, async (req, res) => {
    try {
        if (req.user.role !== 'salesman' && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }

        const cr = await CredentialRequest.findById(req.params.id);
        if (!cr) return res.status(404).json({ message: 'Request not found.' });
        if (cr.status !== 'pending') return res.status(400).json({ message: 'Request already processed.' });

        // Create dealer user with the password they set during request
        await User.create({ name: cr.name, email: cr.email, passwordHash: cr.passwordHash, role: 'dealer' });

        cr.status = 'approved';
        await cr.save();

        res.json({ message: `Dealer account approved for ${cr.email}. They can now login with their credentials.` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── Salesman: Reject credential request ───
router.post('/credential-requests/:id/reject', auth, async (req, res) => {
    try {
        if (req.user.role !== 'salesman' && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized' });
        }
        const cr = await CredentialRequest.findById(req.params.id);
        if (!cr) return res.status(404).json({ message: 'Request not found.' });
        cr.status = 'rejected';
        await cr.save();
        res.json({ message: 'Credential request rejected.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ─── DEBUG: Get all users (Remove in production) ───
router.get('/debug/users', async (req, res) => {
    try {
        const users = await User.find({}, '-passwordHash');
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
