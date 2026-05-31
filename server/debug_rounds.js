import mongoose from 'mongoose';
import dotenv from 'dotenv';
import TrainingRound from './models/TrainingRound.js';
import Client from './models/Client.js';

dotenv.config();

async function debug() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform');
        console.log('Connected to MongoDB');

        const inProgressRounds = await TrainingRound.find({ status: 'in-progress' });
        console.log(`Found ${inProgressRounds.length} rounds in-progress:`);

        for (const round of inProgressRounds) {
            console.log(`- Round #${round.roundNumber} (ID: ${round._id})`);
            console.log(`  Participants: ${round.participants.length}`);
            for (const p of round.participants) {
                const client = await Client.findById(p.clientId);
                console.log(`    * Client: ${client ? client.name : 'Unknown'} (${p.clientId})`);
            }
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

debug();
