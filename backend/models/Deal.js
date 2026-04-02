import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    companyName: { type: String, default: '' },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    tileProduct: { type: String, required: true },
    quantity: { type: Number, required: true },
    meetingDate: { type: String, required: true },
    meetingTime: { type: String, required: true },
    status: {
        type: String,
        enum: ['pending', 'payment_pending', 'payment_submitted', 'approved', 'completed', 'rejected'],
        default: 'pending'
    },
    source: { type: String, enum: ['customer', 'dealer'], default: 'customer' },
    upiId: { type: String, default: '' },
    paymentProof: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Deal', dealSchema);
