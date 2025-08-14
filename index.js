require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./config/db.js');
const cors = require('cors');

// Connect DB
connectDB();

const app = express();
app.use(express.json());

// CORS setup — allow local dev + Vercel frontend
app.use(cors({
  origin: [
    "http://localhost:3000", // Local development
    "https://wellness-hub-aap9.vercel.app/" // <-- Replace with your actual Vercel frontend URL
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// Test route to check backend connectivity
app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "Backend is connected!" });
});

// Routes
const authRoutes = require('./routes/authRoutes');
const journalRoutes = require('./routes/journalRoutes.js');
const chatbotRoutes = require('./routes/chatbotRoutes.js');

app.use('/api/auth', authRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/chatbot', chatbotRoutes);

// Dynamic PORT for Render
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
