import mongoose from 'mongoose'
import dotenv from 'dotenv'
import bcrypt from 'bcryptjs'
import User from './models/User.js'

dotenv.config()

async function resetUsers() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform')
        console.log('Connected to MongoDB')

        const salt = await bcrypt.genSalt(10)

        // Reset Admin
        const adminPass = await bcrypt.hash('admin123', salt)
        const admin = await User.findOneAndUpdate(
            { email: 'admin@fl.com' },
            {
                password: adminPass,
                role: 'admin',
                name: 'Admin User'
            },
            { new: true, upsert: true }
        )
        console.log('Admin user reset: admin@fl.com / admin123')

        // Reset Client
        const clientPass = await bcrypt.hash('client123', salt)
        const client = await User.findOneAndUpdate(
            { email: 'client@fl.com' },
            {
                password: clientPass,
                role: 'client',
                name: 'Client User'
            },
            { new: true, upsert: true }
        )
        console.log('Client user reset: client@fl.com / client123')

    } catch (error) {
        console.error('Error:', error)
    } finally {
        await mongoose.disconnect()
    }
}

resetUsers()
