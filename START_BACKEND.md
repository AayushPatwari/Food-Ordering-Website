# How to Start the Backend Server

Follow these steps to start your backend server:

## Step 1: Open a New Terminal

Open a **new terminal window** (keep your React app running in the first terminal).

## Step 2: Navigate to Server Folder

```bash
cd server
```

## Step 3: Install Dependencies (First Time Only)

If you haven't installed dependencies yet, run:

```bash
npm install
```

This will install:
- express
- mongoose
- cors
- dotenv
- nodemon (for development)

**Wait for installation to complete** - you'll see a message like "added X packages"

## Step 4: Set Up MongoDB (Choose One Option)

### Option A: Use MongoDB Atlas (Cloud - Recommended for Beginners)

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" and create an account
3. Create a new cluster (choose FREE tier)
4. Wait for cluster to be created (2-3 minutes)
5. Click "Connect" → "Connect your application"
6. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)
7. Replace `<password>` with your database password
8. Add database name: `restaurant-app`

**Create `.env` file in `server` folder:**
```bash
# In server folder, create .env file
MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster.mongodb.net/restaurant-app
PORT=5000
```

**Important:** Also click "Network Access" in Atlas and add your IP address (or 0.0.0.0/0 for development)

### Option B: Use Local MongoDB

1. Install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - **Windows:** Open Services, find "MongoDB", and start it
   - **Mac/Linux:** Run `mongod` in terminal

**Create `.env` file in `server` folder:**
```bash
MONGODB_URI=mongodb://localhost:27017/restaurant-app
PORT=5000
```

### Option C: Skip MongoDB (Server will still run, but won't save to database)

**Create `.env` file in `server` folder:**
```bash
MONGODB_URI=mongodb://localhost:27017/restaurant-app
PORT=5000
```

The server will start but show a MongoDB connection error. Orders will still be saved to localStorage in the frontend.

## Step 5: Start the Server

### For Development (with auto-restart):
```bash
npm run dev
```

### For Production:
```bash
npm start
```

## Step 6: Verify Server is Running

You should see:
```
✅ Connected to MongoDB
🚀 Server is running on http://localhost:5000
```

**If you see errors:**
- MongoDB connection error: Check your `.env` file and MongoDB setup
- Port already in use: Change PORT in `.env` to 5001 or another port

## Step 7: Test the Server

Open your browser and go to:
```
http://localhost:5000/api/health
```

You should see:
```json
{"status":"OK","message":"Server is running"}
```

## Step 8: Test Checkout

Now go back to your React app and try the checkout button. It should work!

## Quick Command Summary

```bash
# Terminal 1 (React App - keep running)
npm start

# Terminal 2 (Backend Server - new terminal)
cd server
npm install          # First time only
npm start            # Start server
```

## Troubleshooting

### "Cannot find module" error
- Make sure you're in the `server` folder
- Run `npm install` again

### "Port 5000 already in use"
- Change PORT in `server/.env` to 5001
- Update API URL in `src/components/Cart/Cart.jsx` line 43 to use port 5001

### "MongoDB connection error"
- Check your `.env` file exists in `server` folder
- Verify MongoDB connection string is correct
- For Atlas: Check IP whitelist and password

### Server starts but checkout still fails
- Make sure server is running on correct port
- Check browser console for errors
- Verify API URL in Cart.jsx matches your server port

## Need Help?

Check the console output for specific error messages. The server will tell you what's wrong!

