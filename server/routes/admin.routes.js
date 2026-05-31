import express from 'express'
import { authenticate, authorize } from '../middleware/auth.middleware.js'
import {
  getClients,
  getRounds,
  getGlobalModel,
  startFederatedRound,
  aggregateRound,
} from '../controllers/admin.controller.js'

const router = express.Router()

router.use(authenticate)
router.use(authorize('admin'))

router.get('/clients', getClients)
router.get('/rounds', getRounds)
router.get('/global-model', getGlobalModel)
router.post('/start-round', startFederatedRound)
router.post('/aggregate-round', aggregateRound)

export default router

