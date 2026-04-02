import mongoose from 'mongoose';

const customerCheckInSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    purpose: { type: String, required: true },
    timeNeeded: { type: String, required: true },
    idProof: { type: String },
    qrData: { type: String },
    source: { type: String, enum: ['customer', 'dealer'], default: 'customer' },
    status: { type: String, enum: ['waiting', 'in-progress', 'completed'], default: 'waiting' }
}, { timestamps: true });

export default mongoose.model('CustomerCheckIn', customerCheckInSchema);
