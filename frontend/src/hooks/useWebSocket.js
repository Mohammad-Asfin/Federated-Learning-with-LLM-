import { useEffect, useState, useRef } from 'react'
import { io } from 'socket.io-client'

const useWebSocket = (url = 'http://localhost:5000') => {
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)
  const [trainingStatus, setTrainingStatus] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const newSocket = io(url, {
      auth: { token },
    })

    newSocket.on('connect', () => {
      setIsConnected(true)
    })

    newSocket.on('disconnect', () => {
      setIsConnected(false)
    })

    newSocket.on('training:update', (data) => {
      setTrainingStatus(data)
    })

    newSocket.on('round:started', (data) => {
      console.log('🔔 WebSocket: round:started received:', data)
      setTrainingStatus({ type: 'ROUND_STARTED', timestamp: Date.now(), ...data })
    })

    newSocket.on('round:ended', (data) => {
      console.log('🔔 WebSocket: round:ended received:', data)
      setTrainingStatus({ type: 'ROUND_ENDED', timestamp: Date.now(), ...data })
    })

    newSocket.on('round:participant_joined', (data) => {
      console.log('🔔 WebSocket: round:participant_joined received:', data)
      setTrainingStatus({ type: 'PARTICIPANT_JOINED', timestamp: Date.now(), ...data })
    })

    setSocket(newSocket)

    return () => {
      newSocket.close()
    }
  }, [url])

  const emit = (event, data) => {
    if (socket) {
      socket.emit(event, data)
    }
  }

  return { socket, isConnected, trainingStatus, emit }
}

export default useWebSocket

