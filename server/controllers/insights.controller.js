import Prediction from '../models/Prediction.js'
import axios from 'axios'

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001'

export const getPredictions = async (req, res) => {
  try {
    const predictions = await Prediction.find().sort({ createdAt: -1 }).limit(50)
    res.json(predictions)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const explainPrediction = async (req, res) => {
  try {
    const { predictionId } = req.body
    const prediction = await Prediction.findById(predictionId)
    
    if (!prediction) {
      return res.status(404).json({ message: 'Prediction not found' })
    }

    // Call LLM service for explanation
    try {
      const response = await axios.post(`${ML_SERVICE_URL}/llm/explain`, {
        inputData: prediction.inputData,
        prediction: prediction.prediction,
        confidence: prediction.confidence,
      })

      res.json({ explanation: response.data.explanation })
    } catch (error) {
      // Fallback explanation if LLM service fails
      res.json({
        explanation: `Based on the input data, the model predicted "${prediction.prediction}" with ${(prediction.confidence * 100).toFixed(2)}% confidence. The risk level is ${prediction.riskLevel || 'unknown'}.`,
      })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const generateSummary = async (req, res) => {
  try {
    const predictions = await Prediction.find().sort({ createdAt: -1 }).limit(100)
    
    // Call LLM service for summary
    try {
      const response = await axios.post(`${ML_SERVICE_URL}/llm/summary`, {
        predictions: predictions.map((p) => ({
          prediction: p.prediction,
          riskLevel: p.riskLevel,
          confidence: p.confidence,
        })),
      })

      res.json({ summary: response.data.summary })
    } catch (error) {
      // Fallback summary
      const highRisk = predictions.filter((p) => p.riskLevel === 'high').length
      const mediumRisk = predictions.filter((p) => p.riskLevel === 'medium').length
      const lowRisk = predictions.filter((p) => p.riskLevel === 'low').length

      res.json({
        summary: `Summary: ${predictions.length} total predictions. High risk: ${highRisk}, Medium risk: ${mediumRisk}, Low risk: ${lowRisk}.`,
      })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const chat = async (req, res) => {
  try {
    const { message, conversationHistory } = req.body

    // Call LLM service for chat
    try {
      const response = await axios.post(`${ML_SERVICE_URL}/llm/chat`, {
        message,
        conversationHistory,
      })

      res.json({ response: response.data.response })
    } catch (error) {
      // Fallback response
      res.json({
        response: 'I apologize, but I\'m having trouble processing your request right now. Please try again later.',
      })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

