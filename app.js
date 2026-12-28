import express from 'express'
import cors from 'cors'
import dotenv from "dotenv";
import api from './api/index.js';
import connectDB from './dbConfig.js';

dotenv.config();
const app = express();

// Comma-separated list of allowed frontend origins; falls back to the local Vite dev server
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

if (!process.env.CORS_ORIGINS) {
  console.warn('CORS_ORIGINS is not set; only allowing http://localhost:5173');
}

const corsOptions = {
    origin: allowedOrigins,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ['Content-Type', 'X-Requested-With'],
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '20kb' }));

app.get('/', (req, res) => {
    res.json({
      message: 'Express js Backend 🦄🌈✨👋🌎🌍🌏✨🌈🦄',
    });
  });
app.use('/api', api);

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err.message);
    process.exit(1);
  });
