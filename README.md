# Privacy-Preserving Federated Learning Platform with LLM Automation

A full-stack platform implementing Federated Learning (FedAvg) with LLM-powered automation for privacy-preserving AI model training.

## 🎯 Project Overview

This platform enables multiple clients to collaboratively train AI models without sharing raw data. It uses Federated Learning to aggregate model weights and LLM integration for intelligent explanations and insights.

**Key Features:**
- ✅ Federated Learning (FedAvg) implementation
- ✅ Privacy-preserving (no raw data sharing)
- ✅ LLM-powered explanations (FLAN-T5/GPT)
- ✅ Real-time training monitoring (WebSockets)
- ✅ Three portals: Admin, Client, AI Insights
- ✅ Synthetic dataset generation
- ✅ Healthcare risk prediction model

## 🏗️ Architecture

- **Frontend**: React + Vite, Tailwind CSS, Recharts, WebSockets
- **Backend**: Node.js + Express, MongoDB, WebSocket Server
- **ML Service**: Python microservice with FedAvg, ML models, and LLM integration

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- MongoDB (running locally or connection string)
- npm or yarn

### Installation

```bash
# Install all dependencies
npm run install:all

# Setup environment variables (see SETUP.md)
# Copy .env.example files and configure

# Start MongoDB (if local)
mongod

# Start all services
npm run dev
```

### Individual Services

```bash
# Frontend only (http://localhost:3000)
cd frontend && npm run dev

# Backend only (http://localhost:5000)
cd server && npm run dev

# ML Service (http://localhost:5001)
cd ml_service && python app.py
```

## 📁 Project Structure

```
AIML_13/
├── frontend/              # React + Vite frontend
│   ├── src/
│   │   ├── pages/         # AdminDashboard, ClientDashboard, InsightsAI
│   │   ├── components/    # Charts, ChatBot, ModelStatusCard
│   │   ├── services/      # API client
│   │   ├── hooks/         # useWebSocket
│   │   └── contexts/      # AuthContext
│   └── package.json
├── server/                # Node.js backend
│   ├── controllers/      # auth, admin, client, insights
│   ├── models/           # User, Client, TrainingRound, Model
│   ├── routes/           # API routes
│   ├── middleware/       # Authentication
│   └── server.js
├── ml_service/            # Python ML service
│   ├── model/            # LocalModel, FedAvg
│   ├── data/             # Generated datasets
│   ├── app.py            # Flask API
│   ├── train.py          # Training logic
│   ├── llm_explainer.py  # LLM integration
│   └── requirements.txt
├── SETUP.md              # Detailed setup guide
└── README.md
```

## 🔐 Portals

### 1. Admin Portal (`/admin`)
- View all clients and their status
- Monitor federated learning rounds
- View model accuracy graphs
- Start new FL rounds
- Global model versioning

### 2. Client Portal (`/client`)
- Upload local dataset (CSV)
- Start local model training
- View local accuracy and training history
- Participate in federated learning rounds
- Privacy status indicator

### 3. AI Insights Portal (`/insights`)
- Chat with AI assistant (LLM)
- Get prediction explanations
- View risk summaries
- Natural language insights

## 🔒 Security Features

- ✅ No raw data sharing (only model weights)
- ✅ Secure parameter transfer (HTTPS ready)
- ✅ Role-based access control (Admin/Client/Analyst)
- ✅ JWT authentication
- ✅ Audit logs (training rounds, model versions)

## 📊 Dataset

**Synthetic Healthcare Risk Prediction Dataset**

Each client generates their own dataset with:
- `age`: Patient age (25-80)
- `bp`: Blood pressure (90-180)
- `cholesterol`: Cholesterol level (150-300)
- `diabetes`: Diabetes status (0/1)
- `risk`: Risk prediction (0=low, 1=high)

**No external datasets used** - all data is synthetically generated per client.

## 🤖 AIML Flow

1. **Local Training**: Client trains model on private data
2. **Weight Upload**: Only model weights sent to server (no raw data)
3. **FedAvg Aggregation**: Server aggregates weights using FedAvg algorithm
4. **Global Model Update**: Updated model pushed to clients
5. **LLM Automation**: LLM provides explanations, insights, and chatbot support

## 🔑 Default Credentials

- **Admin**: `admin@fl.com` / `admin123`
- **Client**: `client@fl.com` / `client123`

## 📚 Documentation

- See `SETUP.md` for detailed installation and configuration
- See `ml_service/README.md` for ML service details

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Recharts
- Socket.io-client

**Backend:**
- Node.js + Express
- MongoDB (Mongoose)
- Socket.io
- JWT authentication
- Multer (file uploads)

**ML Service:**
- Python 3.9+
- Flask
- scikit-learn (Logistic Regression)
- Transformers (FLAN-T5)
- NumPy, Pandas

## 🎓 Viva-Ready Features

- ✅ Complete federated learning implementation
- ✅ LLM integration for explanations
- ✅ Real-time monitoring
- ✅ Privacy-preserving architecture
- ✅ Full-stack implementation
- ✅ Synthetic data generation
- ✅ Multiple portals with role-based access

