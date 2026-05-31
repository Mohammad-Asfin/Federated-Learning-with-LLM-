import express from 'express'
import { authenticate } from '../middleware/auth.middleware.js'
import {
  getPredictions,
  explainPrediction,
  generateSummary,
  chat,
} from '../controllers/insights.controller.js'

const router = express.Router()

router.use(authenticate)

router.get('/predictions', getPredictions)
router.post('/explain', explainPrediction)
router.post('/summary', generateSummary)
router.post('/chat', chat)

export default router

