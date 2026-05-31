import mongoose from 'mongoose'

const modelSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['global', 'local'],
      required: true,
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Client',
    },
    version: {
      type: Number,
      default: 1,
    },
    weights: {
      type: mongoose.Schema.Types.Mixed,
    },
    accuracy: {
      type: Number,
    },
    loss: {
      type: Number,
    },
    parameterCount: {
      type: Number,
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Model', modelSchema)

