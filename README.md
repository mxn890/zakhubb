# 🚀 ZakVibe Intelligence Platform

**Complete Full-Stack Application with Backend, Authentication & Neon Database**

A modern intelligence platform for lead generation, campaign management, and business intelligence with real backend API, JWT authentication, Google OAuth login, and PostgreSQL database.

## ✨ Features

### 🔐 Authentication System
- ✅ **Email/Password Registration & Login**
- ✅ **Google OAuth 2.0 Sign-In**
- ✅ **JWT Token-based Authentication**
- ✅ **Secure Password Hashing (bcrypt)**
- ✅ **Session Management**

### 🗄️ Database (Neon PostgreSQL)
- ✅ **Complete Database Schema**
- ✅ **User Management**
- ✅ **Leads & Campaigns**
- ✅ **Conversations & Messages**
- ✅ **Activity Logging**
- ✅ **Integrations Management**

### 🎯 Core Features
- **Lead Management** - Create, track, and manage leads
- **Campaign Builder** - Email sequences and automation
- **Inbox** - Conversation management
- **Discovery Tools** - YouTube, Google, LinkedIn integrations
- **Analytics Dashboard** - Real-time stats and metrics
- **Integrations** - Connect with 30+ third-party services
- **Activity Tracking** - Complete audit log

---

## 🚀 Quick Start

### 📖 [**Complete Setup Guide**](./SETUP-INSTRUCTIONS.md)

Follow the detailed setup instructions to get your app running with:
1. Backend API setup
2. Neon database configuration
3. Google OAuth setup
4. Frontend configuration

---

## 📦 What's Included

### Backend (`/backend`)
```
backend/
├── src/
│   ├── config/
│   │   └── database.ts              # Neon PostgreSQL connection
│   ├── db/
│   │   ├── schema.sql                # Database schema (14 tables)
│   │   └── migrate.ts                # Migration script
│   ├── middleware/
│   │   ├── auth.middleware.ts        # JWT authentication
│   │   ├── error.middleware.ts       # Error handling
│   │   └── validation.middleware.ts  # Request validation
│   ├── routes/
│   │   ├── auth.routes.ts            # Register, Login, Google OAuth
│   │   ├── user.routes.ts            # User profile management
│   │   ├── leads.routes.ts           # Lead CRUD operations
│   │   ├── campaigns.routes.ts       # Campaign management
│   │   ├── conversations.routes.ts   # Inbox & messaging
│   │   ├── lists.routes.ts           # Lead lists
│   │   ├── activity.routes.ts        # Activity logging
│   │   ├── alerts.routes.ts          # Alert notifications
│   │   └── integrations.routes.ts    # Third-party integrations
│   ├── utils/
│   │   ├── auth.ts                   # JWT & password utilities
│   │   └── google-auth.ts            # Google OAuth handler
│   └── server.ts                     # Express server
├── package.json
├── tsconfig.json
└── README.md
```

### Frontend (`/`)
```
/
├── components/                    # React components
│   ├── Login.tsx                 # Login/Register page ✨ NEW
│   ├── Dashboard.tsx             # Main dashboard
│   ├── Leads.tsx                 # Lead management
│   ├── CampaignBuilder.tsx       # Campaign creation
│   ├── Inbox.tsx                 # Email conversations
│   ├── Settings.tsx              # User settings
│   └── ... (25+ components)
├── services/
│   ├── api.ts                    # Mock API (demo mode)
│   └── backendApi.ts             # Real backend API ✨ NEW
├── context/
│   └── AppContext.tsx            # Global state management
├── App.tsx                       # Main app with auth ✨ UPDATED
├── index.html                    # HTML with Google Sign-In ✨ UPDATED
└── package.json
```

---

## 🛠️ Technology Stack

### Backend
- **Node.js** + **Express** - Server framework
- **TypeScript** - Type safety
- **PostgreSQL (Neon)** - Serverless database
- **JWT** - Token-based authentication
- **bcryptjs** - Password hashing
- **Google OAuth Library** - Google Sign-In
- **Helmet** - Security headers
- **express-rate-limit** - API rate limiting

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Recharts** - Data visualization
- **Vite** - Build tool

---

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register          - Register with email/password
POST   /api/auth/login             - Login with email/password
POST   /api/auth/google            - Login with Google OAuth
GET    /api/auth/google/url        - Get Google OAuth URL
GET    /api/auth/verify            - Verify JWT token
```

### User Management
```
GET    /api/user/profile           - Get user profile
PATCH  /api/user/profile           - Update profile
POST   /api/user/upgrade           - Upgrade plan
GET    /api/user/credits           - Get credits
POST   /api/user/credits/deduct    - Deduct credits
```

### Leads
```
GET    /api/leads                  - Get all leads
POST   /api/leads                  - Create lead
PATCH  /api/leads/:id              - Update lead
DELETE /api/leads/:id              - Delete lead
POST   /api/leads/:id/lists/:listId - Add to list
```

### Campaigns
```
GET    /api/campaigns              - Get all campaigns
POST   /api/campaigns              - Create campaign
PATCH  /api/campaigns/:id          - Update campaign
DELETE /api/campaigns/:id          - Delete campaign
POST   /api/campaigns/:id/enroll   - Enroll lead
```

### And more... (see backend/README.md for full API docs)

---

## 🗄️ Database Schema

14 Tables:
- **users** - User accounts with OAuth support
- **leads** - Lead/prospect information
- **lead_lists** - Custom lead lists
- **lead_list_items** - List memberships
- **campaigns** - Email campaigns
- **campaign_steps** - Campaign sequences
- **conversations** - Email threads
- **messages** - Individual messages
- **activity_log** - Activity tracking
- **alerts** - Notifications
- **integrations** - Third-party connections
- **youtube_channels** - Discovery cache
- **companies** - Company discovery cache
- **linkedin_profiles** - Profile discovery cache

---

## 🔒 Security Features

- ✅ **JWT Authentication** - Secure token-based auth
- ✅ **Password Hashing** - bcrypt with salt rounds
- ✅ **Google OAuth 2.0** - Verified Google login
- ✅ **SQL Injection Protection** - Parameterized queries
- ✅ **XSS Protection** - Helmet security headers
- ✅ **Rate Limiting** - API request throttling
- ✅ **CORS Configuration** - Controlled access
- ✅ **Environment Variables** - Secret management

---

## 🌍 Deployment Ready

### Backend Deployment
- Deploy to **Vercel**, **Railway**, **Render**, or **Heroku**
- Neon database is already serverless and production-ready
- Set environment variables on your hosting platform

### Frontend Deployment
- Deploy to **Vercel**, **Netlify**, or **GitHub Pages**
- Update `VITE_API_URL` to your backend URL
- Build command: `npm run build`

---

## 📝 Environment Variables

### Backend (`.env` in `/backend`)
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://...neon.tech/zakvibe?sslmode=require
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
FRONTEND_URL=http://localhost:5173
```

### Frontend (`.env` in `/`)
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
```

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone <your-repo>
cd zakvibe-project
```

### 2. Follow Setup Guide
Read the **[Complete Setup Guide](./SETUP-INSTRUCTIONS.md)** for step-by-step instructions.

### 3. Start Development

**Terminal 1 - Backend:**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm install
npm run dev
```

### 4. Open Browser
Navigate to **http://localhost:5173** and create your account!

---

## 📚 Documentation

- **[Setup Instructions](./SETUP-INSTRUCTIONS.md)** - Complete setup guide
- **[Backend README](./backend/README.md)** - Backend API documentation
- **[Database Schema](./backend/src/db/schema.sql)** - Full database schema

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

MIT License - feel free to use this project for your own purposes!

---

## 🎉 What You Get

✅ **Complete Backend** - Production-ready Node.js API  
✅ **Real Database** - Neon PostgreSQL (serverless)  
✅ **Full Authentication** - Email + Google OAuth  
✅ **Modern Frontend** - React + TypeScript + Tailwind  
✅ **API Documentation** - Complete endpoint docs  
✅ **Security** - JWT, bcrypt, rate limiting  
✅ **Deployment Ready** - Easy to deploy anywhere  

---

**Built with ❤️ for the modern web**

Need help? Check the [Setup Guide](./SETUP-INSTRUCTIONS.md) or open an issue!
