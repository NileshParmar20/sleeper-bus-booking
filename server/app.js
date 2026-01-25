import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import initDb from './src/config/initDb.js'; // The new automated script
import authRoutes from './src/routes/authRoutes.js';
import busRoutes from './src/routes/busRoutes.js';
import bookingRoutes from './src/routes/bookingRoutes.js'

dotenv.config();

const app = express();

// Middleware
// In server/src/app.js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173', // Fallback for local development 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bus', busRoutes);
app.use('/api/bookings', bookingRoutes);

// Health Check
app.get('/test-connection', (req, res) => {
  res.json({ message: "Backend is running and accessible!" });
});

const PORT = process.env.PORT || 5000;

// Optimized Start Function
const startServer = async () => {
  try {
    // 1. Run the Database Initialization (Create DB, Tables, and Seed Data)
    await initDb();
    
    // 2. Start the Express Server only after DB is ready
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`✨ Database "${process.env.DB_NAME}" is ready to use.`);
    });
  } catch (error) {
    console.error("❌ Failed to start server due to DB error:", error.message);
    process.exit(1); // Exit if database setup fails
  }
};

startServer();