# Project Details - Viva Preparation

## Problem Statement

Traditional AI systems require centralized data collection, which poses:
- **Privacy risks**: Sensitive data exposure
- **Data leakage**: Security vulnerabilities
- **Legal issues**: GDPR, HIPAA compliance in healthcare/finance

## Solution

Privacy-Preserving Federated Learning Platform that:
- ✅ Keeps data local (never shared)
- ✅ Uses Federated Learning (FedAvg) for collaborative training
- ✅ Integrates LLM for intelligent explanations
- ✅ Provides secure, intelligent AI platform

## Technical Implementation

### 1. Federated Learning (FedAvg)

**Algorithm:**
```
GlobalWeights = (w1 + w2 + w3 + ... + wn) / n
```

**Process:**
1. Clients train locally on private data
2. Only model weights uploaded to server
3. Server aggregates weights using FedAvg
4. Global model distributed back to clients

**Implementation:**
- `ml_service/model/fedavg.py` - FedAvg algorithm
- `ml_service/model/local_model.py` - Local training
- `server/controllers/admin.controller.js` - Round management

### 2. LLM Integration

**Purpose:**
- Prediction explanations
- Risk summaries
- Natural language insights
- Chatbot support

**Implementation:**
- `ml_service/llm_explainer.py` - LLM service
- Uses FLAN-T5 for local inference
- Optional GPT API integration
- Fallback explanations if LLM unavailable

### 3. Synthetic Dataset

**Domain:** Healthcare Risk Prediction

**Features:**
- Age (25-80)
- Blood Pressure (90-180)
- Cholesterol (150-300)
- Diabetes (0/1)
- Risk (0=low, 1=high)

**Generation:**
- `ml_service/data_generator.py`
- Unique dataset per client
- No external datasets used

### 4. Model Architecture

**Algorithm:** Logistic Regression
- Simple, interpretable
- Fast training
- Good for binary classification
- Compatible with federated learning

**Features:** 4 input features → 1 output (risk)

## Portal Features

### Admin Portal
- Monitor all clients
- View FL rounds and accuracy
- Start new federated rounds
- Global model versioning
- Real-time charts

### Client Portal
- Upload dataset (CSV)
- Local model training
- View training history
- Participate in FL
- Privacy status indicator

### AI Insights Portal
- LLM chatbot
- Prediction explanations
- Risk summaries
- Natural language insights

## Security & Privacy

1. **No Raw Data Sharing**
   - Only model weights transferred
   - Data stays on client side

2. **Secure Communication**
   - JWT authentication
   - HTTPS ready
   - Role-based access

3. **Audit Logs**
   - Training rounds tracked
   - Model versions maintained
   - Client participation logged

## Why This Project is Strong

1. **Hot Topic**: Federated Learning is cutting-edge
2. **LLM Integration**: 2024-2026 trend
3. **Full-Stack**: Complete implementation
4. **Privacy-First**: Addresses real concerns
5. **Real-World Use**: Healthcare, finance applications
6. **Production-Ready**: Proper architecture, error handling

## Key Files to Know

**Frontend:**
- `frontend/src/pages/AdminDashboard.jsx` - Admin portal
- `frontend/src/pages/ClientDashboard.jsx` - Client portal
- `frontend/src/pages/InsightsAI.jsx` - AI insights

**Backend:**
- `server/controllers/admin.controller.js` - FL round management
- `server/controllers/client.controller.js` - Client operations
- `server/models/TrainingRound.js` - FL round schema

**ML Service:**
- `ml_service/model/fedavg.py` - FedAvg algorithm
- `ml_service/train.py` - Local training
- `ml_service/llm_explainer.py` - LLM integration

## Demo Flow

1. **Client uploads dataset** → Stored locally
2. **Client trains locally** → Model weights generated
3. **Admin starts FL round** → Round created
4. **Clients participate** → Weights uploaded
5. **FedAvg aggregation** → Global model created
6. **Global model distributed** → Clients updated
7. **LLM explains predictions** → User gets insights

## Future Enhancements

- Differential Privacy
- Secure Multi-Party Computation
- More complex models (CNN, LSTM)
- Additional LLM models
- Mobile app support
- Cloud deployment

