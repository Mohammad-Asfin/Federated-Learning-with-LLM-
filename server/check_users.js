import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from './models/User.js'

dotenv.config()

async function checkUsers() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform')
        console.log('Connected to MongoDB')

        const users = await User.find({})
        console.log('Found users:', users.length)
        users.forEach(u => {
            console.log(`- ${u.email} (${u.role})`)
        })

        if (users.length === 0) {
            console.log('No users found! Default users might not have been created.')
        }
    } catch (error) {
        console.error('Error:', error)
    } finally {
        await mongoose.disconnect()
    }
}

checkUsers()
