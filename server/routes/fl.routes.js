import express from 'express'
import TrainingRound from '../models/TrainingRound.js'
import Model from '../models/Model.js'

const router = express.Router()

// Get round data (for ML service)
router.get('/round/:roundId', async (req, res) => {
  try {
    const round = await TrainingRound.findById(req.params.roundId)
      .populate('participants.clientId', 'name email')
    
    if (!round) {
      return res.status(404).json({ message: 'Round not found' })
    }

    res.json(round)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Webhook endpoint for ML service to update round status
router.post('/update-round', async (req, res) => {
  try {
    const { roundId, globalWeights, globalAccuracy, status } = req.body

    const round = await TrainingRound.findByIdAndUpdate(
      roundId,
      {
        globalWeights,
        globalAccuracy,
        status: status || 'completed',
        completedAt: new Date(),
      },
      { new: true }
    )

    // Update global model
    if (globalWeights && globalAccuracy !== undefined) {
      const lastGlobalModel = await Model.findOne({ type: 'global' }).sort({ version: -1 })
      const newVersion = lastGlobalModel ? lastGlobalModel.version + 1 : 1

      await Model.findOneAndUpdate(
        { type: 'global' },
        {
          type: 'global',
          weights: globalWeights,
          accuracy: globalAccuracy,
          version: newVersion,
        },
        { upsert: true, new: true }
      )
    }

    res.json({ message: 'Round updated successfully', round })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router

