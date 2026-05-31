import mongoose from 'mongoose'

const trainingRoundSchema = new mongoose.Schema(
  {
    roundNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed', 'failed'],
      default: 'pending',
    },
    participants: [
      {
        clientId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Client',
        },
        weights: {
          type: mongoose.Schema.Types.Mixed,
        },
        accuracy: {
          type: Number,
        },
      },
    ],
    globalWeights: {
      type: mongoose.Schema.Types.Mixed,
    },
    globalAccuracy: {
      type: Number,
    },
    startedAt: {
      type: Date,
    },
    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('TrainingRound', trainingRoundSchema)

