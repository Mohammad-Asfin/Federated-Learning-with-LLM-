import Client from '../models/Client.js'
import TrainingRound from '../models/TrainingRound.js'
import Model from '../models/Model.js'
import axios from 'axios'

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001'

export const getClients = async (req, res) => {
  try {
    const clients = await Client.find().populate('userId', 'email name')
    res.json(clients)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getRounds = async (req, res) => {
  try {
    const rounds = await TrainingRound.find()
      .populate('participants.clientId', 'name email')
      .sort({ roundNumber: -1 })
    res.json(rounds)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getGlobalModel = async (req, res) => {
  try {
    const globalModel = await Model.findOne({ type: 'global' }).sort({ version: -1 })
    res.json(globalModel || {})
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const startFederatedRound = async (req, res) => {
  try {
    const io = req.app.get('io')

    // Ensure NO other rounds are in-progress before starting a new one
    await TrainingRound.updateMany(
      { status: 'in-progress' },
      { $set: { status: 'failed' } }
    )

    // Get last round number
    const lastRound = await TrainingRound.findOne().sort({ roundNumber: -1 })
    const roundNumber = lastRound ? lastRound.roundNumber + 1 : 1

    // Create new round
    const round = await TrainingRound.create({
      roundNumber,
      status: 'in-progress',
      participants: []
    })

    // Emit to all clients
    io.emit('round:started', {
      roundId: round._id,
      roundNumber,
    })

    res.json({ message: 'Federated learning round started', round })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const aggregateRound = async (req, res) => {
  try {
    const io = req.app.get('io')

    const round = await TrainingRound.findOne({ status: 'in-progress' }).sort({ roundNumber: -1 })
    if (!round) {
      return res.status(400).json({ message: 'No round in progress' })
    }

    if (round.participants.length === 0) {
      return res.status(400).json({ message: 'No participants in this round' })
    }

    // Notify ML service to start aggregation
    try {
      const response = await axios.post(`${ML_SERVICE_URL}/fl/aggregate`, {
        roundId: round._id,
        roundNumber: round.roundNumber,
      })

      // Update round status
      round.status = 'completed'
      // Handle potential NaN or missing values from ML service
      const accuracy = parseFloat(response.data.globalAccuracy)
      const loss = parseFloat(response.data.globalLoss)

      round.globalAccuracy = !isNaN(accuracy) ? accuracy : 0
      round.globalLoss = !isNaN(loss) ? loss : 0
      await round.save()

      // Create/Update Global Model
      // Note: In a real app, ML service would return weights or save them
      // Here we simulate by taking the result

      // Emit to all clients
      io.emit('round:ended', {
        roundId: round._id,
        roundNumber: round.roundNumber,
        accuracy: round.globalAccuracy
      })

      res.json({ message: 'Round aggregated successfully', round })
    } catch (error) {
      console.error('Error calling ML service:', error)
      res.status(500).json({ message: 'Aggregation failed: ' + error.message })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

