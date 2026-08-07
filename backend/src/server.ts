import express from 'express';
import cors from 'cors';
import { config } from './config/env';

import aiRoutes from './routes/aiRoutes';
import navigationRoutes from './routes/navigationRoutes';
import locationRoutes from './routes/locationRoutes';
import emergencyRoutes from './routes/emergencyRoutes';
import adminRoutes from './routes/adminRoutes';
import authRoutes from './routes/authRoutes';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Request logger
app.use((req, res, next) => {
  if (config.nodeEnv === 'development') {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  }
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    appName: 'GuideEye Campus Navigation API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    aiEngine: config.geminiApiKey ? 'Gemini 2.5 Flash' : 'Local Smart Engine',
  });
});

// API Routes
app.use('/api/ai', aiRoutes);
app.use('/api/navigation', navigationRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/auth', authRoutes);

// Error Handling Middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

// Start Server
const server = app.listen(config.port, () => {
  console.log(`====================================================`);
  console.log(`🚀 GuideEye Campus Navigation Backend Server Running`);
  console.log(`📍 PORT: ${config.port}`);
  console.log(`🤖 AI Engine: ${config.geminiApiKey ? 'Google Gemini API Connected' : 'Local Fallback Engine Active'}`);
  console.log(`====================================================`);
});

export default app;
