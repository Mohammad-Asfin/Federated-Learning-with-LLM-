import mongoose from 'mongoose';
import dotenv from 'dotenv';
import TrainingRound from './models/TrainingRound.js';
import Client from './models/Client.js';
import Model from './models/Model.js';

dotenv.config();

async function deepProbe() {
    const uri = process.env.MONGODB_URI;
    console.log(`Connecting to: ${uri}`);

    try {
        await mongoose.connect(uri);
        console.log('Connected!');

        const rounds = await TrainingRound.find({ status: 'in-progress' }).sort({ roundNumber: -1 });
        console.log(`Active Rounds found: ${rounds.length}`);
        rounds.forEach(r => console.log(`- Round #${r.roundNumber} (ID: ${r._id})`));

        const clients = await Client.find({});
        console.log(`Total Clients: ${clients.length}`);
        for (const c of clients) {
            const m = await Model.findOne({ clientId: c._id, type: 'local' });
            console.log(`- Client: ${c.name} (ID: ${c._id}) | Model: ${!!m}`);
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

deepProbe();
