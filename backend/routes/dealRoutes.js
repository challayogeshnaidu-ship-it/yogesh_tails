import express from 'express';
import Deal from '../models/Deal.js';

const router = express.Router();

// POST /api/deals — save deal request from customer
router.post('/', async (req, res) => {
    try {
        const { customerName, companyName, phone, email, tileProduct, quantity, meetingDate, meetingTime, source } = req.body;
        if (!customerName || !phone || !email || !tileProduct || !quantity || !meetingDate || !meetingTime) {
            return res.status(400).json({ message: 'All required fields must be provided.' });
        }
        const deal = await Deal.create({
            customerName, companyName: companyName || '', phone, email, tileProduct,
            quantity: Number(quantity), meetingDate, meetingTime, status: 'pending',
            source: source || 'customer'
        });
        res.status(201).json({ message: 'Deal request created successfully.', deal });
    } catch (error) {
        res.status(500).json({ message: 'Unable to create deal request. Please try again.', error: error.message });
    }
});

// GET /api/deals — return all deal requests
router.get('/', async (req, res) => {
    try {
        const deals = await Deal.find().sort({ createdAt: -1 });
        res.json(deals);
    } catch (error) {
        res.status(500).json({ message: 'Unable to load deal requests. Please try again.', error: error.message });
    }
});

// PUT /api/deals/:id — update deal status (general)
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['pending', 'payment_pending', 'payment_submitted', 'approved', 'completed', 'rejected'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: `Invalid status. Allowed: ${validStatuses.join(', ')}` });
        }
        const deal = await Deal.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!deal) return res.status(404).json({ message: 'Deal not found.' });
        res.json({ message: 'Deal status updated successfully.', deal });
    } catch (error) {
        res.status(500).json({ message: 'Unable to update deal. Please try again.', error: error.message });
    }
});

// PUT /api/deals/:id/set-upi — salesman adds UPI ID (moves to payment_pending)
router.put('/:id/set-upi', async (req, res) => {
    try {
        const { upiId } = req.body;
        if (!upiId || !upiId.trim()) {
            return res.status(400).json({ message: 'UPI ID is required.' });
        }
        const deal = await Deal.findById(req.params.id);
        if (!deal) return res.status(404).json({ message: 'Deal not found.' });
        if (deal.status !== 'pending') {
            return res.status(400).json({ message: 'UPI can only be set for pending deals.' });
        }
        deal.upiId = upiId.trim();
        deal.status = 'payment_pending';
        await deal.save();
        res.json({ message: `UPI ID sent to customer. Deal status updated to payment pending.`, deal });
    } catch (error) {
        res.status(500).json({ message: 'Unable to set UPI ID. Please try again.', error: error.message });
    }
});

// PUT /api/deals/:id/submit-payment — customer uploads payment proof image
router.put('/:id/submit-payment', async (req, res) => {
    try {
        const { paymentProof } = req.body;
        if (!paymentProof) {
            return res.status(400).json({ message: 'Payment proof image is required.' });
        }
        const deal = await Deal.findById(req.params.id);
        if (!deal) return res.status(404).json({ message: 'Deal not found.' });
        if (deal.status !== 'payment_pending') {
            return res.status(400).json({ message: 'Payment proof can only be submitted for payment-pending deals.' });
        }
        deal.paymentProof = paymentProof;
        deal.status = 'payment_submitted';
        await deal.save();
        res.json({ message: 'Payment proof submitted successfully. Waiting for salesman approval.', deal });
    } catch (error) {
        res.status(500).json({ message: 'Unable to submit payment proof. Please try again.', error: error.message });
    }
});

export default router;
