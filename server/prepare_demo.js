import mongoose from 'mongoose';
import dotenv from 'dotenv';
import TrainingRound from './models/TrainingRound.js';
import User from './models/User.js';
import Client from './models/Client.js';
import Model from './models/Model.js';
import bcrypt from 'bcryptjs';

dotenv.config();

async function prepareDemo() {
    const uri = process.env.MONGODB_URI;
    console.log('--- HOD Demo Preparation Starting ---');

    try {
        await mongoose.connect(uri);
        console.log('✅ Connected to Database');

        // 1. Clear all training rounds to start fresh
        const roundResult = await TrainingRound.deleteMany({});
        console.log(`✅ Cleared ${roundResult.deletedCount} existing training rounds.`);

        // 2. Clear all global models
        const modelResult = await Model.deleteMany({ type: 'global' });
        console.log(`✅ Cleared ${modelResult.deletedCount} global models.`);

        // 3. Ensure Default Admin exists
        const adminEmail = 'admin@fl.com';
        let admin = await User.findOne({ email: adminEmail });
        if (!admin) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            admin = await User.create({
                email: adminEmail,
                password: hashedPassword,
                name: 'Admin User',
                role: 'admin'
            });
            console.log('✅ Created default admin: admin@fl.com / admin123');
        }

        // 4. Ensure Default Client exists
        const clientEmail = 'client@fl.com';
        let clientUser = await User.findOne({ email: clientEmail });
        if (!clientUser) {
            const hashedPassword = await bcrypt.hash('client123', 10);
            clientUser = await User.create({
                email: clientEmail,
                password: hashedPassword,
                name: 'Client User',
                role: 'client'
            });
            console.log('✅ Created default client: client@fl.com / client123');
        }

        // 5. Ensure Client Profile exists
        let clientProfile = await Client.findOne({ userId: clientUser._id });
        if (!clientProfile) {
            clientProfile = await Client.create({
                userId: clientUser._id,
                name: 'Demo Client Node',
                email: clientEmail,
                isActive: true
            });
            console.log('✅ Created default client profile.');
        }

        console.log('\n🚀 SYSTEM READY FOR DEMO!');
        console.log('1. Start the server (npm run dev)');
        console.log('2. Log in as Admin');
        console.log('3. Click "Start New Round"');
        console.log('4. Log in as Client in another tab');
        console.log('5. Participate and Aggregate!');

        process.exit(0);
    } catch (err) {
        console.error('❌ Error during demo preparation:', err);
        process.exit(1);
    }
}

prepareDemo();
