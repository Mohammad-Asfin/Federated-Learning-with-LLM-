import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import { createServer } from 'http'
import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import authRoutes from './routes/auth.routes.js'
import adminRoutes from './routes/admin.routes.js'
import clientRoutes from './routes/client.routes.js'
import insightsRoutes from './routes/insights.routes.js'
import flRoutes from './routes/fl.routes.js'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
})

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/client', clientRoutes)
app.use('/api/insights', insightsRoutes)
app.use('/api/fl', flRoutes)

// Socket.IO connection handling
// Socket.IO connection handling
io.use((socket, next) => {
  const token = socket.handshake.auth.token
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
      socket.userId = decoded.userId
      next()
    } catch (err) {
      next(new Error('Authentication error'))
    }
  } else {
    next(new Error('Authentication error'))
  }
})

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)

  if (socket.userId) {
    socket.join(socket.userId)
    console.log(`Socket ${socket.id} joined room ${socket.userId}`)
  }

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

// Make io available to routes
app.set('io', io)

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/fl-platform')
  .then(() => {
    console.log('Connected to MongoDB')
    // Initialize default admin user
    initializeDefaultUsers()
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error)
  })

// Initialize default users
async function initializeDefaultUsers() {
  const User = (await import('./models/User.js')).default
  const bcrypt = (await import('bcryptjs')).default

  const adminExists = await User.findOne({ email: 'admin@fl.com' })
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10)
    await User.create({
      email: 'admin@fl.com',
      password: hashedPassword,
      role: 'admin',
      name: 'Admin User',
    })
    console.log('Default admin user created')
  }

  const clientExists = await User.findOne({ email: 'client@fl.com' })
  if (!clientExists) {
    const hashedPassword = await bcrypt.hash('client123', 10)
    await User.create({
      email: 'client@fl.com',
      password: hashedPassword,
      role: 'client',
      name: 'Client User',
    })
    console.log('Default client user created')
  }
}

const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export { io }

