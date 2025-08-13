import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();
const app = express();

// Basic health check
app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'To-Do API running' });
});

// Middlewares
app.use(express.json());
app.use(cors({
  origin: (process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : ['*']),
  credentials: true
}));

// Routes
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;
const uri = process.env.MONGO_URI;

if (!uri || typeof uri !== 'string' || uri.trim() === '') {
  console.error('❌ MONGO_URI is missing in .env');
  process.exit(1);
}

mongoose.connect(uri, {
  dbName: process.env.DB_NAME || undefined
}).then(() => {
  console.log('✅ MongoDB connected');
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
}).catch((err) => {
  console.error('❌ Mongo connection error:', err.message);
  process.exit(1);
});
