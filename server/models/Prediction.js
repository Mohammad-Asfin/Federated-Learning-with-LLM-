import mongoose from 'mongoose'

const predictionSchema = new mongoose.Schema(
  {
    inputData: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    prediction: {
      type: String,
      required: true,
    },
    riskLevel: {
      type: String,
      enum: ['low', 'medium', 'high'],
    },
    confidence: {
      type: Number,
      required: true,
    },
    modelVersion: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Prediction', predictionSchema)

