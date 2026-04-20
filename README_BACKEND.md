# Backend Setup Guide

This guide will help you set up the MongoDB backend for the restaurant app.

## Prerequisites

1. **Node.js** (v14 or higher)
2. **MongoDB** - You can use either:
   - Local MongoDB installation
   - MongoDB Atlas (cloud database) - Free tier available

## Installation Steps

### 1. Install Backend Dependencies

Navigate to the `server` folder and install dependencies:

```bash
cd server
npm install
```

### 2. Set Up MongoDB

#### Option A: Local MongoDB

1. Install MongoDB on your machine:
   - Windows: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Mac: `brew install mongodb-community`
   - Linux: Follow [MongoDB Installation Guide](https://docs.mongodb.com/manual/installation/)

2. Start MongoDB service:
   ```bash
   # Windows (run as administrator)
   net start MongoDB
   
   # Mac/Linux
   mongod
   ```

#### Option B: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier)
4. Create a database user
5. Whitelist your IP address (or use 0.0.0.0/0 for development)
6. Get your connection string

### 3. Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cd server
   cp .env.example .env
   ```

2. Edit `.env` file and add your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/restaurant-app
   # OR for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/restaurant-app
   
   PORT=5000
   ```

### 4. Start the Backend Server

```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health` - Check if server is running

### Orders
- **POST** `/api/orders` - Create a new order
  ```json
  {
    "items": [...],
    "total": 500,
    "customerInfo": {
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "address": "123 Main St"
    }
  }
  ```

- **GET** `/api/orders` - Get all orders
- **GET** `/api/orders/:id` - Get order by ID
- **PATCH** `/api/orders/:id/status` - Update order status
- **DELETE** `/api/orders/:id` - Delete order

## Testing the API

You can test the API using:

1. **Browser**: Visit `http://localhost:5000/api/health`
2. **Postman**: Import the API endpoints
3. **curl**:
   ```bash
   curl http://localhost:5000/api/health
   ```

## Frontend Integration

The frontend is already configured to send orders to `http://localhost:5000/api/orders` when you click the checkout button.

If your backend is running on a different port or URL, update the fetch URL in:
- `src/components/Cart/Cart.jsx` (line ~45)

## Troubleshooting

### MongoDB Connection Issues

1. **Local MongoDB**: Make sure MongoDB service is running
2. **MongoDB Atlas**: 
   - Check your connection string
   - Verify IP whitelist includes your IP
   - Check username/password

### Port Already in Use

If port 5000 is already in use, change the PORT in `.env` file.

### CORS Issues

The server is configured with CORS enabled. If you still face issues, check the CORS settings in `server.js`.

## Next Steps

1. Add authentication/authorization
2. Add payment integration
3. Add email notifications
4. Add order tracking
5. Add admin dashboard

