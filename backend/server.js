import express from "express";
import dotenv from "dotenv";
import cors from "cors";

// ✅ Load env FIRST
dotenv.config();

// 🔥 ADD DEBUG HERE
console.log("Cloud:", process.env.CLOUD_NAME);
console.log("Key:", process.env.CLOUD_API_KEY);

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";

// Connect DB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API Running");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});