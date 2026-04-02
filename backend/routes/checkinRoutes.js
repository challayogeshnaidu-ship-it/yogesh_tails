import express from 'express';
import CustomerCheckIn from '../models/CustomerCheckIn.js';

const router = express.Router();

// ─── Create a new customer check-in ───
router.post('/', async (req, res) => {
    try {
        const { customerName, customerEmail, age, gender, purpose, timeNeeded, idProof, source } = req.body;
        if (!customerName || !customerEmail || !age || !gender || !purpose || !timeNeeded) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        // Validate ID proof size (base64 string ~1.37x original, so 10MB file ≈ 13.7MB string)
        if (idProof && idProof.length > 14 * 1024 * 1024) {
            return res.status(400).json({ message: 'ID proof must be less than 10MB.' });
        }

        const checkIn = await CustomerCheckIn.create({
            customerName,
            customerEmail,
            age,
            gender,
            purpose,
            timeNeeded,
            idProof: idProof || '',
            source: source || 'customer',
            qrData: '' // will be set after we have the _id
        });

        // Generate QR data with the check-in ID included
        const qrPayload = JSON.stringify({
            id: checkIn._id,
            name: customerName,
            email: customerEmail,
            age,
            gender,
            purpose,
            timeNeeded,
            source: source || 'customer',
            checkedInAt: checkIn.createdAt
        });

        checkIn.qrData = qrPayload;
        await checkIn.save();

        res.status(201).json({ message: 'Check-in successful!', checkIn });
    } catch (error) {
        res.status(500).json({ message: 'Failed to create check-in.', error: error.message });
    }
});

// ─── Get all check-ins (for salesman dashboard) ───
router.get('/', async (req, res) => {
    try {
        const checkIns = await CustomerCheckIn.find().sort({ createdAt: -1 });
        res.json(checkIns);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch check-ins.', error: error.message });
    }
});

// ─── Update check-in status ───
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;
        if (!['waiting', 'in-progress', 'completed'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status value.' });
        }

        const checkIn = await CustomerCheckIn.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!checkIn) return res.status(404).json({ message: 'Check-in not found.' });
        res.json({ message: 'Status updated.', checkIn });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update status.', error: error.message });
    }
});

export default router;
