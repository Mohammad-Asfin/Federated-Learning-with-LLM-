import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Model from './models/Model.js'

dotenv.config()

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform')
    .then(async () => {
        console.log('Connected to MongoDB')

        // Check if global model exists
        let globalModel = await Model.findOne({ type: 'global' })

        if (!globalModel) {
            console.log('Creating initial global model...')
            globalModel = await Model.create({
                type: 'global',
                version: 1,
                accuracy: 0,
                weights: {
                    coefficients: [[0, 0, 0, 0]],
                    intercept: [0]
                }
            })
            console.log('Initial global model created with accuracy: 0')
        } else {
            console.log('Global model already exists')
            console.log('  Version:', globalModel.version)
            console.log('  Accuracy:', globalModel.accuracy)
        }

        process.exit(0)
    })
    .catch((error) => {
        console.error('Error:', error)
        process.exit(1)
    })
