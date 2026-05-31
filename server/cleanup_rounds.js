import mongoose from 'mongoose';
import dotenv from 'dotenv';
import TrainingRound from './models/TrainingRound.js';

dotenv.config();

async function cleanup() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform');
        console.log('Connected to MongoDB');

        // Get all in-progress rounds
        const rounds = await TrainingRound.find({ status: 'in-progress' }).sort({ roundNumber: -1 });

        if (rounds.length <= 1) {
            console.log('Database is already clean or has at most one active round.');
            process.exit(0);
        }

        // Keep the latest round, mark others as failed
        const latestRoundId = rounds[0]._id;
        const others = rounds.slice(1).map(r => r._id);

        console.log(`Keeping Round #${rounds[0].roundNumber} (ID: ${latestRoundId})`);
        console.log(`Marking ${others.length} other rounds as failed...`);

        const result = await TrainingRound.updateMany(
            { _id: { $in: others } },
            { $set: { status: 'failed' } }
        );

        console.log(`Success: ${result.modifiedCount} rounds updated.`);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

cleanup();
