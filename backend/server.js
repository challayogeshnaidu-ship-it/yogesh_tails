import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import dealRoutes from './routes/dealRoutes.js';
import checkinRoutes from './routes/checkinRoutes.js';
import { MongoMemoryServer } from 'mongodb-memory-server';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8888;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Database connection setup with fallback
const startServer = async () => {
    try {
        const mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();
        await mongoose.connect(mongoUri);
        console.log('MongoDB connected securely via Memory Server to orientbell mock database');

        // Auto-seed users on startup
        const { default: bcrypt } = await import('bcryptjs');
        const { default: User } = await import('./models/User.js');
        const salt = await bcrypt.genSalt(10);

        // Salesman
        const salesmanHash = await bcrypt.hash('kedhar@7', salt);
        await User.create({ name: 'Kedhar Naidu', email: 'kedharnaidu@tiles.in', passwordHash: salesmanHash, role: 'salesman' });

        // Admin
        const adminHash = await bcrypt.hash('password123', salt);
        await User.create({ name: 'Admin User', email: 'admin@orientbell.com', passwordHash: adminHash, role: 'admin' });

        const users = await User.find({});
        console.log(`Auto-seeded salesman and admin users. Current users count: ${users.length}`);

        // Start listening only after DB is ready and seeded
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error('Database/Server startup error:', err);
        process.exit(1);
    }
};

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/checkins', checkinRoutes);

app.get('/', (req, res) => {
    res.send('Orientbell Backend API is running');
});

startServer();
