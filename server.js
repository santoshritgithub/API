import dotenv from "dotenv";
dotenv.config(); // 👈 must be first

import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// ✅ Read values from .env
const MONGO_URI = process.env.MONGO_URI;
const PORT = process.env.PORT || 3000;

// Connect MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // Exit on failure
  }
};

connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Hello from MongoDB + Express 🚀");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
