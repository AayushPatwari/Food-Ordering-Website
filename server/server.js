const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- MONGODB ---------------- */
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/restaurant-app";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB error:", err));

/* ---------------- SCHEMA ---------------- */
const orderSchema = new mongoose.Schema(
  {
    items: Array,
    total: Number,
    customerInfo: Object,
    status: {
      type: String,
      default: "pending",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { strict: false } // 🔥 prevents schema mismatch errors
);

const Order = mongoose.model("Order", orderSchema);

/* ---------------- ROUTES ---------------- */

// Health
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server running" });
});

// Place order
app.post("/api/orders", async (req, res) => {
  try {
    console.log("Order received:", req.body);

    const { items, total, customerInfo } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const order = new Order({
      items,
      total,
      customerInfo,
    });

    const savedOrder = await order.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderId: savedOrder._id,
    });
  } catch (error) {
    console.error("Save error:", error);
    res.status(500).json({ error: "Failed to save order" });
  }
});

// Get orders
app.get("/api/orders", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

/* ---------------- START ---------------- */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
