import express from 'express'
import { authenticate, authorize } from '../middleware/auth.middleware.js'
import {
  uploadDataset,
  getModel,
  getTrainingHistory,
  trainLocal,
  participateFL,
  upload,
} from '../controllers/client.controller.js'

const router = express.Router()

router.use(authenticate)
router.use(authorize('client'))

router.post('/upload-dataset', upload.single('dataset'), uploadDataset)
router.get('/model', getModel)
router.get('/training-history', getTrainingHistory)
router.post('/train-local', trainLocal)
router.post('/participate-fl', participateFL)

export default router

