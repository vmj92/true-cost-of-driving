/**
 * True Cost of Driving - Backend Server
 * Express API server for calculating social costs of driving
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import calculateRouter from './routes/calculate.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api', calculateRouter);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'True Cost of Driving API',
    version: '1.0.0',
    description: 'Calculate the complete social cost of driving trips in Canada',
    endpoints: {
      health: 'GET /api/health',
      calculate: 'POST /api/calculate',
      parameters: 'GET /api/parameters'
    },
    documentation: 'See README.md for details'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.method} ${req.url} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An error occurred'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚗 True Cost of Driving API`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔑 API Key configured: ${process.env.OPENROUTE_API_KEY ? 'Yes' : 'No'}\n`);
});

export default app;
