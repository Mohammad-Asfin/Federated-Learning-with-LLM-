import multer from 'multer'
import path from 'path'
import fs from 'fs'
import Client from '../models/Client.js'
import Model from '../models/Model.js'
import TrainingRound from '../models/TrainingRound.js'
import axios from 'axios'

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001'

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/datasets'
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`
    cb(null, `client-${req.user._id}-${uniqueSuffix}${path.extname(file.originalname)}`)
  },
})

export const upload = multer({ storage })

export const uploadDataset = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' })
    }

    // Update or create client record
    let client = await Client.findOne({ userId: req.user._id })
    if (!client) {
      client = await Client.create({
        userId: req.user._id,
        name: req.user.name,
        email: req.user.email,
      })
    }

    client.datasetPath = req.file.path
    await client.save()

    res.json({ message: 'Dataset uploaded successfully', path: req.file.path })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getModel = async (req, res) => {
  try {
    const client = await Client.findOne({ userId: req.user._id })
    if (!client) {
      return res.json({})
    }

    const model = await Model.findOne({
      type: 'local',
      clientId: client._id,
    }).sort({ version: -1 })

    res.json(model || {})
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getTrainingHistory = async (req, res) => {
  try {
    const client = await Client.findOne({ userId: req.user._id })
    if (!client) {
      return res.json([])
    }

    // Get training history from rounds where client participated
    const rounds = await TrainingRound.find({
      'participants.clientId': client._id,
    }).sort({ createdAt: -1 })

    const history = rounds.map((round) => {
      const participant = round.participants.find(
        (p) => p.clientId.toString() === client._id.toString()
      )
      return {
        accuracy: participant?.accuracy || 0,
        loss: 0,
        roundNumber: round.roundNumber,
        createdAt: round.createdAt,
      }
    })

    res.json(history)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const trainLocal = async (req, res) => {
  try {
    const io = req.app.get('io')
    const client = await Client.findOne({ userId: req.user._id })

    if (!client || !client.datasetPath) {
      return res.status(400).json({ message: 'No dataset found. Please upload a dataset first.' })
    }

    // Call ML service to train local model
    try {
      const response = await axios.post(`${ML_SERVICE_URL}/train/local`, {
        clientId: client._id.toString(),
        datasetPath: client.datasetPath,
      })

      // Update local model
      const model = await Model.findOneAndUpdate(
        { type: 'local', clientId: client._id },
        {
          type: 'local',
          clientId: client._id,
          weights: response.data.weights,
          accuracy: response.data.accuracy,
          loss: response.data.loss,
          $inc: { version: 1 },
        },
        { upsert: true, new: true }
      )

      // Emit training status
      io.to(req.user._id.toString()).emit('training:update', {
        status: 'completed',
        accuracy: response.data.accuracy,
      })

      res.json({ message: 'Local training completed', model })
    } catch (error) {
      console.error('Error calling ML service:', error)
      res.status(500).json({ message: 'Training failed' })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const participateFL = async (req, res) => {
  try {
    console.log('=== participateFL called ===')
    console.log('User ID from token:', req.user._id)

    const client = await Client.findOne({ userId: req.user._id })
    if (!client) {
      console.log('ERROR: Client not found for user:', req.user._id)
      return res.status(400).json({ message: 'Client not found' })
    }
    console.log('Client found:', client._id, client.name)

    // Get latest active round
    const activeRound = await TrainingRound.findOne({ status: 'in-progress' }).sort({ roundNumber: -1 })
    if (!activeRound) {
      console.log('ERROR: No active round found')
      return res.status(400).json({ message: 'No active federated learning round' })
    }
    console.log('Active round found:', activeRound._id, 'Round #', activeRound.roundNumber)

    // Get local model
    const localModel = await Model.findOne({
      type: 'local',
      clientId: client._id,
    }).sort({ version: -1 })

    if (!localModel) {
      console.log('ERROR: No local model found for client:', client._id)
      return res.status(400).json({ message: 'No local model found. Please train locally first.' })
    }
    console.log('Local model found - Version:', localModel.version, 'Accuracy:', localModel.accuracy)

    // Add client to round participants
    const participantExists = activeRound.participants.some(
      (p) => p.clientId.toString() === client._id.toString()
    )

    if (!participantExists) {
      console.log(`Client ${client._id} joining round with accuracy: ${localModel.accuracy}`)
      activeRound.participants.push({
        clientId: client._id,
        weights: localModel.weights,
        accuracy: localModel.accuracy,
      })
      await activeRound.save()
      console.log(`Round ${activeRound._id} now has ${activeRound.participants.length} participants`)

      // Notify admin/others
      const io = req.app.get('io')
      const eventData = {
        roundId: activeRound._id,
        clientId: client._id,
        name: client.name,
        email: client.email
      }
      console.log('📡 Emitting round:participant_joined event:', eventData)
      io.emit('round:participant_joined', eventData)
      console.log('✅ Event emitted successfully')
    }

    res.json({ message: 'Successfully joined federated learning round', round: activeRound })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

