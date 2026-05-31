import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'
import ChatBot from '../components/ChatBot'

const InsightsAI = () => {
  const { user, logout } = useAuth()
  const [predictions, setPredictions] = useState([])
  const [selectedPrediction, setSelectedPrediction] = useState(null)
  const [explanation, setExplanation] = useState('')

  useEffect(() => {
    fetchPredictions()
  }, [])

  useEffect(() => {
    if (selectedPrediction) {
      fetchExplanation()
    }
  }, [selectedPrediction])

  const fetchPredictions = async () => {
    try {
      const response = await api.get('/insights/predictions')
      setPredictions(response.data)
    } catch (error) {
      console.error('Error fetching predictions:', error)
    }
  }

  const fetchExplanation = async () => {
    try {
      const response = await api.post('/insights/explain', {
        predictionId: selectedPrediction._id,
      })
      setExplanation(response.data.explanation)
    } catch (error) {
      console.error('Error fetching explanation:', error)
    }
  }

  const generateSummary = async () => {
    try {
      const response = await api.post('/insights/summary')
      alert(response.data.summary)
    } catch (error) {
      console.error('Error generating summary:', error)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-primary text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">AI Insights Portal</h1>
        <div className="flex items-center gap-4">
          <span>{user?.email}</span>
          <button onClick={logout} className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">
            Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Predictions & Insights</h3>
              <button
                onClick={generateSummary}
                className="bg-secondary text-white px-4 py-2 rounded hover:bg-green-600"
              >
                Generate Summary
              </button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {predictions.map((pred) => (
                <div
                  key={pred._id}
                  onClick={() => setSelectedPrediction(pred)}
                  className={`p-4 border rounded cursor-pointer transition-colors ${
                    selectedPrediction?._id === pred._id
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-primary'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">Risk Prediction</p>
                      <p className="text-sm text-gray-600">
                        {pred.inputData ? JSON.stringify(pred.inputData) : 'N/A'}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded text-sm font-semibold ${
                        pred.riskLevel === 'high'
                          ? 'bg-red-100 text-red-800'
                          : pred.riskLevel === 'medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}
                    >
                      {pred.riskLevel || pred.prediction}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Confidence: {(pred.confidence * 100).toFixed(2)}%
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">AI Explanation</h3>
            {selectedPrediction ? (
              <div>
                <div className="mb-4 p-4 bg-gray-50 rounded">
                  <p className="text-sm text-gray-600 mb-2">Selected Prediction:</p>
                  <p className="font-semibold">
                    Risk Level: {selectedPrediction.riskLevel || selectedPrediction.prediction}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Confidence: {(selectedPrediction.confidence * 100).toFixed(2)}%
                  </p>
                </div>
                {explanation ? (
                  <div className="p-4 bg-blue-50 rounded">
                    <p className="text-gray-700 whitespace-pre-wrap">{explanation}</p>
                  </div>
                ) : (
                  <p className="text-gray-500">Loading explanation...</p>
                )}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                Select a prediction to see AI explanation
              </p>
            )}
          </div>
        </div>

        <div className="mt-6">
          <ChatBot />
        </div>
      </div>
    </div>
  )
}

export default InsightsAI

