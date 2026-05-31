import mongoose from 'mongoose'

const clientSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    datasetPath: {
      type: String,
    },
    localModelVersion: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model('Client', clientSchema)

