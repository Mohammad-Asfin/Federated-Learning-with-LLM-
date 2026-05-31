import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from './models/User.js'
import Client from './models/Client.js'

dotenv.config()

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform')
    .then(async () => {
        console.log('Connected to MongoDB\n')

        // Find all users with role 'client'
        const users = await User.find({ role: 'client' })
        console.log(`Found ${users.length} users with role 'client':\n`)

        for (const user of users) {
            console.log(`User: ${user.email}`)
            console.log(`  User ID: ${user._id}`)

            // Check if there's a matching Client record
            const client = await Client.findOne({ userId: user._id })
            if (client) {
                console.log(`  ✓ Client record found`)
                console.log(`    Client ID: ${client._id}`)
                console.log(`    Client name: ${client.name}`)
            } else {
                console.log(`  ✗ NO Client record found!`)
            }
            console.log('')
        }

        process.exit(0)
    })
    .catch((error) => {
        console.error('Error:', error)
        process.exit(1)
    })
