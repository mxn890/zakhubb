import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

// Import routes
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import leadsRoutes from './routes/leads.routes.js';
import campaignsRoutes from './routes/campaigns.routes.js';
import conversationsRoutes from './routes/conversations.routes.js';
import listsRoutes from './routes/lists.routes.js';
import activityRoutes from './routes/activity.routes.js';
import alertsRoutes from './routes/alerts.routes.js';
import integrationsRoutes from './routes/integrations.routes.js';
import paymentRoutes from './routes/payment.routes.js';
import paymentWebhooksRoutes from './routes/payment-webhooks.routes.js';
import discoveryRoutes from './routes/discovery.routes.js';

// Import middleware
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js';
import { pool } from './config/database.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Security middleware - Configure helmet to allow Google OAuth
app.use(helmet({
  crossOriginEmbedderPolicy: false, // Allow Google Sign-In
  crossOriginOpenerPolicy: false, // Allow window.postMessage for Google OAuth
  crossOriginResourcePolicy: { policy: "cross-origin" }, // Allow Google resources
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://accounts.google.com", "https://cdn.tailwindcss.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: [
        "'self'", 
        "http://localhost:5000",
        "http://localhost:5173",
        "https://accounts.google.com", 
        "https://*.googleapis.com"
      ],
      frameSrc: ["'self'", "https://accounts.google.com"]
    }
  }
}));

// CORS configuration - Allow multiple origins including Google OAuth
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'http://localhost:3000', // Common React dev port
  'http://localhost:5173', // Vite default
  'http://localhost:5174',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
  'https://accounts.google.com' // For Google OAuth
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    
    // Check if origin is in allowed list
    const isAllowed = allowedOrigins.some(allowed => {
      if (allowed.includes('*')) {
        const pattern = allowed.replace('*', '.*');
        return new RegExp(pattern).test(origin);
      }
      return origin === allowed || origin.startsWith(allowed.replace('*', ''));
    });
    
    if (isAllowed) {
      callback(null, true);
    } else {
      // In development, allow all localhost origins
      if (process.env.NODE_ENV === 'development' && origin.includes('localhost')) {
        callback(null, true);
      } else {
        console.warn(`CORS blocked origin: ${origin}`);
        callback(new Error('Not allowed by CORS'));
      }
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type', 
    'Authorization', 
    'X-Requested-With',
    'Accept',
    'Origin',
    'Access-Control-Request-Method',
    'Access-Control-Request-Headers'
  ],
  exposedHeaders: ['Authorization'],
  optionsSuccessStatus: 200,
  preflightContinue: false
}));

// Handle preflight requests
app.options('*', cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime() 
  });
});

// Database health check
app.get('/health/db', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'database connected' });
  } catch (error) {
    res.status(500).json({ status: 'database error', error: String(error) });
  }
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/campaigns', campaignsRoutes);
app.use('/api/conversations', conversationsRoutes);
app.use('/api/lists', listsRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/alerts', alertsRoutes);
app.use('/api/integrations', integrationsRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/webhooks/payment', paymentWebhooksRoutes); // Webhooks don't need auth
app.use('/api/discovery', discoveryRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'ZakVibe Intelligence API',
    version: '1.0.0',
    documentation: '/api/docs',
    endpoints: {
      auth: '/api/auth',
      user: '/api/user',
      leads: '/api/leads',
      campaigns: '/api/campaigns',
      conversations: '/api/conversations',
      lists: '/api/lists',
      activity: '/api/activity',
      alerts: '/api/alerts',
      integrations: '/api/integrations',
      payment: '/api/payment'
    }
  });
});

// Error handlers (must be last)
app.use(notFoundHandler);
app.use(errorHandler);

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  pool.end(() => {
    console.log('Database pool closed');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  pool.end(() => {
    console.log('Database pool closed');
  });
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║                                               ║
║   🚀 ZakVibe Intelligence API Server          ║
║                                               ║
║   Status: ✅ Running                          ║
║   Port: ${PORT}                                  ║
║   Environment: ${process.env.NODE_ENV || 'development'}                  ║
║   Frontend: ${process.env.FRONTEND_URL || 'http://localhost:5173'}    ║
║                                               ║
║   📚 API Documentation: http://localhost:${PORT}    ║
║                                               ║
╚═══════════════════════════════════════════════╝
  `);
});

export default app;

