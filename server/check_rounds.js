import mongoose from 'mongoose'
import dotenv from 'dotenv'
import TrainingRound from './models/TrainingRound.js'

dotenv.config()

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform')
    .then(async () => {
        console.log('Connected to MongoDB')

        const rounds = await TrainingRound.find().sort({ roundNumber: -1 }).limit(5)

        console.log(`\nFound ${rounds.length} rounds:\n`)

        rounds.forEach(round => {
            console.log(`Round #${round.roundNumber}:`)
            console.log(`  Status: ${round.status}`)
            console.log(`  Participants: ${round.participants.length}`)
            if (round.participants.length > 0) {
                round.participants.forEach((p, i) => {
                    console.log(`    ${i + 1}. Client ID: ${p.clientId}, Accuracy: ${p.accuracy}`)
                })
            }
            console.log(`  Created: ${round.createdAt}`)
            console.log('')
        })

        process.exit(0)
    })
    .catch((error) => {
        console.error('Error:', error)
        process.exit(1)
    })
