import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export async function connectDB(): Promise<void> {
    try {
        mongoose.set('strictQuery', false);

        if (!process.env.DB_URL) {
            throw new Error('DB_URL not found in environment variables');
        }

        await mongoose.connect(process.env.DB_URL);
        console.log('\n✅ MongoDB Connected\n');
    } catch (error) {
        console.error('❌ Database connection error:', error);
        process.exit(1);
    }
}