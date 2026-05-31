import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'
import useWebSocket from '../hooks/useWebSocket'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const ClientDashboard = () => {
  const { user, logout } = useAuth()
  const [dataset, setDataset] = useState(null)
  const [localModel, setLocalModel] = useState(null)
  const [trainingHistory, setTrainingHistory] = useState([])
  const [isTraining, setIsTraining] = useState(false)
  const { trainingStatus } = useWebSocket()

  useEffect(() => {
    fetchClientData()
  }, [])

  useEffect(() => {
    if (trainingStatus) {
      if (trainingStatus.status === 'training') {
        setIsTraining(true)
      } else if (trainingStatus.status === 'completed') {
        setIsTraining(false)
        fetchClientData()
        alert('Local Training Completed Successfully!')
      } else if (trainingStatus.type === 'PARTICIPANT_JOINED') {
        // Optional: Show notification that you/someone joined
      } else if (trainingStatus.type === 'ROUND_ENDED') {
        alert('Federated Learning Round Completed! Global model updated.')
        fetchClientData()
      }
    }
  }, [trainingStatus])

  const fetchClientData = async () => {
    try {
      const [modelRes, historyRes] = await Promise.all([
        api.get('/client/model'),
        api.get('/client/training-history'),
      ])
      setLocalModel(modelRes.data)
      setTrainingHistory(historyRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const formData = new FormData()
    formData.append('dataset', file)

    try {
      await api.post('/client/upload-dataset', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setDataset({ name: file.name, size: file.size })
      alert('Dataset uploaded successfully!')
    } catch (error) {
      console.error('Error uploading dataset:', error)
      alert('Failed to upload dataset')
    }
  }

  const startLocalTraining = async () => {
    setIsTraining(true)
    try {
      await api.post('/client/train-local')
      setIsTraining(false)
      fetchClientData()
      alert('Local Training Completed Successfully!')
    } catch (error) {
      console.error('Error starting training:', error)
      setIsTraining(false)
      alert('Training failed. check console for details.')
    }
  }

  const participateInFL = async () => {
    try {
      await api.post('/client/participate-fl')
      alert('Successfully joined federated learning round!')
    } catch (error) {
      console.error('Error participating in FL:', error)
      alert('Failed to join FL round')
    }
  }

  const accuracyData = trainingHistory.map((entry, idx) => ({
    epoch: idx + 1,
    accuracy: entry.accuracy || 0,
    loss: entry.loss || 0,
  }))

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-primary text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Client Dashboard</h1>
        <div className="flex items-center gap-4">
          <span>{user?.email}</span>
          <button onClick={logout} className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">
            Logout
          </button>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Local Accuracy</h3>
            <p className="text-3xl font-bold text-primary mt-2">
              {localModel?.accuracy ? `${(localModel.accuracy * 100).toFixed(2)}%` : 'N/A'}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Training Status</h3>
            <p className="text-2xl font-bold mt-2">
              <span className={isTraining ? 'text-yellow-600' : 'text-green-600'}>
                {isTraining ? 'Training...' : 'Idle'}
              </span>
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Privacy Status</h3>
            <p className="text-2xl font-bold text-green-600 mt-2">✓ Secure</p>
            <p className="text-sm text-gray-600 mt-1">No data shared</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Training History</h3>
            {accuracyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={accuracyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="epoch" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="accuracy" stroke="#1E3A8A" strokeWidth={2} name="Accuracy" />
                  <Line type="monotone" dataKey="loss" stroke="#EF4444" strokeWidth={2} name="Loss" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-8">No training history yet</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Actions</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Dataset (CSV)
                </label>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md"
                />
                {dataset && (
                  <p className="text-sm text-gray-600 mt-2">
                    ✓ {dataset.name} ({(dataset.size / 1024).toFixed(2)} KB)
                  </p>
                )}
              </div>
              <button
                onClick={startLocalTraining}
                disabled={isTraining}
                className="w-full bg-primary text-white py-2 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
              >
                {isTraining ? 'Training...' : 'Start Local Training'}
              </button>
              <button
                onClick={participateInFL}
                className="w-full bg-secondary text-white py-2 rounded-md hover:bg-green-600"
              >
                Participate in Federated Learning
              </button>
            </div>
          </div>
        </div>

        {localModel && (
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Model Information</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Model Version</p>
                <p className="font-semibold">{localModel.version || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Updated</p>
                <p className="font-semibold">
                  {localModel.updatedAt ? new Date(localModel.updatedAt).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold text-green-600">Active</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ClientDashboard

