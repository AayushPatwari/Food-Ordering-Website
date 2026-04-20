# Quick Start Guide - Fix "Failed to fetch" Error

## The Problem
You're seeing "Failed to fetch" because the backend server is not running.

## Quick Fix (3 Steps)

### Step 1: Install Backend Dependencies
Open a new terminal and run:
```bash
cd server
npm install
```

### Step 2: Start MongoDB (Choose one option)

**Option A: Use MongoDB Atlas (Cloud - Easiest)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free
3. Create a cluster
4. Get your connection string
5. Create `server/.env` file:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   PORT=5000
   ```

**Option B: Use Local MongoDB**
1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service
3. Create `server/.env` file:
   ```
   MONGODB_URI=mongodb://localhost:27017/restaurant-app
   PORT=5000
   ```

**Option C: Skip MongoDB for now (Orders saved locally)**
- The app will save orders to browser localStorage
- You can set up MongoDB later

### Step 3: Start Backend Server
In the `server` folder terminal, run:
```bash
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Server is running on http://localhost:5000
```

## Verify It's Working

1. Open browser: http://localhost:5000/api/health
2. You should see: `{"status":"OK","message":"Server is running"}`
3. Now try checkout again - it should work!

## Troubleshooting

### Port 5000 already in use?
Change PORT in `server/.env` to another port (e.g., 5001), then update the API URL in `src/components/Cart/Cart.jsx` line 43.

### Still not working?
- Check if MongoDB is running
- Check if backend server is running
- Check browser console for detailed errors
- Make sure both frontend (port 3000) and backend (port 5000) are running

## Current Behavior

Even if backend is not running, the app will:
- ✅ Save orders to localStorage as backup
- ✅ Show order confirmation
- ✅ Clear the cart
- ⚠️ Display a warning that backend is not connected

