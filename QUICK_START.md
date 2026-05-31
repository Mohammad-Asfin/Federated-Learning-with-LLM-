# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
# Install Node.js dependencies
npm install
cd frontend && npm install && cd ..
cd server && npm install && cd ..

# Install Python dependencies
cd ml_service
pip install -r requirements.txt
cd ..
```

### Step 2: Setup MongoDB

**Option A: Local MongoDB**
```bash
# Start MongoDB
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create free account at mongodb.com
- Get connection string
- Update `server/.env` with `MONGODB_URI`

### Step 3: Configure Environment

**Backend** (`server/.env`):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fl-platform
JWT_SECRET=your-secret-key
ML_SERVICE_URL=http://localhost:5001
FRONTEND_URL=http://localhost:3000
```

**ML Service** (`ml_service/.env`):
```env
PORT=5001
BACKEND_URL=http://localhost:5000
USE_LOCAL_LLM=true
```

### Step 4: Start Services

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

### Step 5: Access Application

Open browser: **http://localhost:3000**

**Login:**
- Admin: `admin@fl.com` / `admin123`
- Client: `client@fl.com` / `client123`

## 🎯 First Steps

1. **Login as Client**
2. **Upload Dataset** (or use auto-generated)
3. **Train Local Model**
4. **Login as Admin**
5. **Start FL Round**
6. **Back to Client** → Participate in FL
7. **View Results** in Admin Dashboard

## ✅ Verify Installation

- ✅ Backend running on port 5000
- ✅ ML Service running on port 5001
- ✅ Frontend running on port 3000
- ✅ MongoDB connected
- ✅ Can login with default credentials

## 🐛 Troubleshooting

**Port already in use?**
- Change ports in `.env` files

**MongoDB connection error?**
- Check if MongoDB is running
- Verify connection string

**Python import errors?**
- Ensure virtual environment activated
- Reinstall: `pip install -r requirements.txt`

**LLM model download slow?**
- First run downloads FLAN-T5 (~1GB)
- Set `USE_LOCAL_LLM=false` for fallback mode

## 📚 Next Steps

- Read `SETUP.md` for detailed configuration
- Read `PROJECT_DETAILS.md` for viva preparation
- Explore the three portals
- Test federated learning flow

