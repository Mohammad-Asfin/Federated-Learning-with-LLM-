# Setup Guide - Federated Learning Platform

## Prerequisites

1. **Node.js** (v18 or higher)
2. **Python** (v3.9 or higher)
3. **MongoDB** (running locally or connection string)
4. **npm** or **yarn**

## Installation Steps

### 1. Install Root Dependencies

```bash
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
cd ..
```

### 4. Install Python ML Service Dependencies

```bash
cd ml_service
pip install -r requirements.txt
cd ..
```

### 5. Setup Environment Variables

#### Backend (.env in server/)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fl-platform
JWT_SECRET=your-secret-key-change-in-production
ML_SERVICE_URL=http://localhost:5001
FRONTEND_URL=http://localhost:3000
```

#### ML Service (.env in ml_service/)
```env
PORT=5001
BACKEND_URL=http://localhost:5000
USE_LOCAL_LLM=true
OPENAI_API_KEY=your-openai-api-key-optional
```

### 6. Start MongoDB

```bash
# Windows
mongod

# Linux/Mac
sudo systemctl start mongod
# or
mongod --dbpath /path/to/data
```

### 7. Run the Application

#### Option 1: Run All Services Together
```bash
npm run dev
```

#### Option 2: Run Services Separately

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - ML Service:**
```bash
cd ml_service
python app.py
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **ML Service**: http://localhost:5001

## Default Login Credentials

- **Admin**: 
  - Email: `admin@fl.com`
  - Password: `admin123`

- **Client**: 
  - Email: `client@fl.com`
  - Password: `client123`

## Project Structure

```
AIML_13/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── pages/     # Portal pages
│   │   ├── components/
│   │   ├── services/
│   │   └── hooks/
│   └── package.json
├── server/            # Node.js backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── ml_service/         # Python ML service
│   ├── model/
│   ├── data/
│   ├── app.py
│   └── requirements.txt
└── package.json
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB is accessible on port 27017

### Port Already in Use
- Change ports in `.env` files
- Kill processes using the ports:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Linux/Mac
  lsof -ti:5000 | xargs kill
  ```

### Python Dependencies Error
- Use virtual environment:
  ```bash
  python -m venv venv
  source venv/bin/activate  # Linux/Mac
  venv\Scripts\activate     # Windows
  pip install -r requirements.txt
  ```

### LLM Model Download
- First run will download FLAN-T5 model (~1GB)
- Ensure stable internet connection
- Or set `USE_LOCAL_LLM=false` to use fallback explanations

## Testing the Platform

1. **Login** as Admin or Client
2. **Client Portal**: Upload dataset, train locally, participate in FL
3. **Admin Portal**: Monitor clients, start FL rounds, view accuracy
4. **AI Insights**: Chat with AI, get explanations, view predictions

## Next Steps

- Generate synthetic datasets for multiple clients
- Start a federated learning round
- Monitor training progress
- View aggregated global model
- Get AI-powered explanations

