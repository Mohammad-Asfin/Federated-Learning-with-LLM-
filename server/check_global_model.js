import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Model from './models/Model.js'

dotenv.config()

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform')
    .then(async () => {
        console.log('Connected to MongoDB')

        const globalModel = await Model.findOne({ type: 'global' }).sort({ version: -1 })

        if (globalModel) {
            console.log('Global Model found:')
            console.log('  Version:', globalModel.version)
            console.log('  Accuracy:', globalModel.accuracy)
            console.log('  Updated:', globalModel.updatedAt)
        } else {
            console.log('No global model found in database')
        }

        process.exit(0)
    })
    .catch((error) => {
        console.error('Error:', error)
        process.exit(1)
    })
