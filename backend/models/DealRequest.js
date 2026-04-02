import mongoose from 'mongoose';

const dealRequestSchema = new mongoose.Schema({
    dealerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    customerName: { type: String, required: true },
    company: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    tileId: { type: String, required: true },
    quantity: { type: Number, required: true },
    meetingDate: { type: String, required: true },
    meetingTime: { type: String, required: true },
    message: { type: String },
    status: { type: String, enum: ['Pending', 'Approved', 'Rejected', 'Meeting Completed'], default: 'Pending' },
    salesman: { type: String }
}, { timestamps: true });

export default mongoose.model('DealRequest', dealRequestSchema);
