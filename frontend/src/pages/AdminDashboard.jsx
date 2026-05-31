import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import api from '../services/api'
import useWebSocket from '../hooks/useWebSocket'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import ModelStatusCard from '../components/ModelStatusCard'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const { socket, trainingStatus } = useWebSocket()
  const [clients, setClients] = useState([])
  const [rounds, setRounds] = useState([])
  const [accuracyData, setAccuracyData] = useState([])
  const [globalModel, setGlobalModel] = useState(null)
  const [isAggregating, setIsAggregating] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  // Direct WebSocket listener for immediate updates
  useEffect(() => {
    if (socket) {
      console.log('🔌 Admin: Setting up direct WebSocket listeners')

      socket.on('round:participant_joined', (data) => {
        console.log('🔔 Admin: Direct listener - participant joined:', data)
        fetchData() // Immediately refresh data
      })

      socket.on('round:started', (data) => {
        console.log('🔔 Admin: Direct listener - round started:', data)
        fetchData()
      })

      socket.on('round:ended', (data) => {
        console.log('🔔 Admin: Direct listener - round ended:', data)
        fetchData()
      })

      return () => {
        console.log('🔌 Admin: Cleaning up WebSocket listeners')
        socket.off('round:participant_joined')
        socket.off('round:started')
        socket.off('round:ended')
      }
    }
  }, [socket])

  // Keep existing trainingStatus listener as backup
  useEffect(() => {
    console.log('📊 Admin: trainingStatus changed:', trainingStatus)
    if (trainingStatus) {
      if (trainingStatus.type === 'PARTICIPANT_JOINED' || trainingStatus.type === 'ROUND_STARTED' || trainingStatus.type === 'ROUND_ENDED') {
        console.log('🔄 Admin: Backup listener triggered, fetching data...')
        fetchData()
      }
    }
  }, [trainingStatus])


  const fetchData = async () => {
    try {
      const [clientsRes, roundsRes, modelRes] = await Promise.all([
        api.get('/admin/clients'),
        api.get('/admin/rounds'),
        api.get('/admin/global-model'),
      ])
      setClients(clientsRes.data)
      setRounds(roundsRes.data)
      setGlobalModel(modelRes.data)

      const accData = roundsRes.data.map((round, idx) => ({
        round: idx + 1,
        accuracy: round.globalAccuracy || 0,
      }))
      setAccuracyData(accData)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const startFederatedRound = async () => {
    try {
      await api.post('/admin/start-round')
      // fetchData() // WebSocket will trigger update
    } catch (error) {
      console.error('Error starting round:', error)
      alert(error.response?.data?.message || 'Failed to start round')
    }
  }

  const aggregateRound = async () => {
    if (!window.confirm('Are you sure you want to aggregate and finish this round?')) return

    setIsAggregating(true)
    try {
      await api.post('/admin/aggregate-round')
      // fetchData() // WebSocket will trigger update
    } catch (error) {
      console.error('Error aggregating round:', error)
      alert(error.response?.data?.message || 'Failed to aggregate round')
    } finally {
      setIsAggregating(false)
    }
  }

  const activeRound = rounds.find(r => r.status === 'in-progress')

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-primary text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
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
            <h3 className="text-lg font-semibold text-gray-700">Total Clients</h3>
            <p className="text-3xl font-bold text-primary mt-2">{clients.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">FL Rounds</h3>
            <p className="text-3xl font-bold text-secondary mt-2">{rounds.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-700">Global Accuracy</h3>
            <p className="text-3xl font-bold text-primary mt-2">
              {globalModel?.accuracy !== undefined ? `${(globalModel.accuracy * 100).toFixed(2)}%` : 'N/A'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Model Accuracy Over Rounds</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={accuracyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="round" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="accuracy" stroke="#1E3A8A" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-4">Active Clients</h3>
            <div className="space-y-2">
              {clients.map((client) => (
                <div key={client._id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <div>
                    <p className="font-medium">{client.name}</p>
                    <p className="text-sm text-gray-600">{client.email}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-sm ${client.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                    {client.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow mb-6">
          {rounds.length === 0 && (
            <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">Ready for HOD Demo 🚀</h3>
                  <p className="text-sm text-blue-700 mt-1">
                    Click <strong>'Start New Round'</strong> to begin the Federated Learning process.
                  </p>
                </div>
              </div>
            </div>
          )}
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Federated Learning Rounds</h3>
            <div className="flex gap-2">
              {activeRound && (
                <button
                  onClick={aggregateRound}
                  disabled={isAggregating || activeRound.participants.length === 0}
                  className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
                >
                  {isAggregating ? 'Aggregating...' : `Aggregate Round (${activeRound.participants.length} Ready)`}
                </button>
              )}
              <button
                onClick={startFederatedRound}
                disabled={!!activeRound}
                className="bg-secondary text-white px-6 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
              >
                {activeRound ? 'Round In Progress' : 'Start New Round'}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-2 text-left">Round #</th>
                  <th className="px-4 py-2 text-left">Participants</th>
                  <th className="px-4 py-2 text-left">Global Accuracy</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Date</th>
                </tr>
              </thead>
              <tbody>
                {rounds.map((round) => (
                  <tr key={round._id} className="border-t">
                    <td className="px-4 py-2">{round.roundNumber}</td>
                    <td className="px-4 py-2">{round.participants?.length || 0}</td>
                    <td className="px-4 py-2">
                      {round.globalAccuracy ? `${(round.globalAccuracy * 100).toFixed(2)}%` : 'N/A'}
                    </td>
                    <td className="px-4 py-2">
                      <span className={`px-2 py-1 rounded text-sm ${round.status === 'completed' ? 'bg-green-100 text-green-800' :
                        round.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                        {round.status}
                      </span>
                    </td>
                    <td className="px-4 py-2">{new Date(round.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {globalModel && (
          <ModelStatusCard model={globalModel} />
        )}
      </div>
    </div>
  )
}

export default AdminDashboard

