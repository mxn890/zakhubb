# ZakVibe Intelligence Backend API

Complete backend API with authentication, Google OAuth, and Neon PostgreSQL database.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the `backend` directory (copy from `env.example`):

```bash
cp env.example .env
```

Edit `.env` with your actual values:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Neon Database URL (Get this from your Neon dashboard)
DATABASE_URL=postgresql://username:password@your-neon-hostname.neon.tech/zakvibe?sslmode=require

# JWT Secret (Generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# Google OAuth (Get from Google Cloud Console)
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 3. Get Neon Database URL

1. Go to [Neon.tech](https://neon.tech)
2. Sign up or log in
3. Create a new project
4. Copy your connection string from the dashboard
5. Paste it into `DATABASE_URL` in your `.env` file

### 4. Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
5. Set authorized JavaScript origins: `http://localhost:5173`
6. Set authorized redirect URIs: `http://localhost:5173/auth/google/callback`
7. Copy Client ID and Client Secret to your `.env` file

### 5. Run Database Migration

```bash
npm run db:migrate
```

This will create all necessary tables in your Neon database.

### 6. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

The server will start at `http://localhost:5000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register with email/password
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/google` - Login/Register with Google
- `GET /api/auth/google/url` - Get Google OAuth URL
- `GET /api/auth/verify` - Verify JWT token

### User
- `GET /api/user/profile` - Get user profile
- `PATCH /api/user/profile` - Update user profile
- `POST /api/user/upgrade` - Upgrade user plan
- `GET /api/user/credits` - Get user credits
- `POST /api/user/credits/deduct` - Deduct credits

### Leads
- `GET /api/leads` - Get all leads
- `POST /api/leads` - Create new lead
- `PATCH /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead
- `POST /api/leads/:leadId/lists/:listId` - Add lead to list
- `DELETE /api/leads/:leadId/lists/:listId` - Remove lead from list

### Campaigns
- `GET /api/campaigns` - Get all campaigns
- `POST /api/campaigns` - Create campaign
- `PATCH /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign
- `POST /api/campaigns/:id/enroll` - Enroll lead in campaign

### Conversations (Inbox)
- `GET /api/conversations` - Get all conversations
- `POST /api/conversations` - Create conversation (send email)
- `POST /api/conversations/:id/reply` - Reply to conversation
- `PATCH /api/conversations/:id/read` - Mark as read
- `PATCH /api/conversations/:id/deal-won` - Mark as deal won
- `PATCH /api/conversations/:id/archive` - Archive conversation

### Lists
- `GET /api/lists` - Get all lists
- `POST /api/lists` - Create list
- `PATCH /api/lists/:id` - Update list
- `DELETE /api/lists/:id` - Delete list

### Activity Log
- `GET /api/activity` - Get activity log
- `POST /api/activity` - Log activity

### Alerts
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts` - Create alert
- `PATCH /api/alerts/:id/read` - Mark as read
- `DELETE /api/alerts/:id` - Delete alert

### Integrations
- `GET /api/integrations` - Get all integrations
- `POST /api/integrations/:name/toggle` - Toggle integration

## 🔒 Authentication

All endpoints except `/api/auth/*` require authentication. Include the JWT token in requests:

**Header:**
```
Authorization: Bearer <your-jwt-token>
```

**Or Cookie:**
```
token=<your-jwt-token>
```

## 🗄️ Database Schema

The database includes the following tables:

- **users** - User accounts and profiles
- **leads** - Lead/prospect information
- **lead_lists** - Custom lead lists
- **lead_list_items** - Lead-to-list relationships
- **campaigns** - Email campaigns
- **campaign_steps** - Campaign sequence steps
- **conversations** - Email conversations/threads
- **messages** - Individual messages in conversations
- **activity_log** - User activity tracking
- **alerts** - System alerts and notifications
- **integrations** - Third-party integrations
- **youtube_channels** - YouTube discovery cache
- **companies** - Company discovery cache
- **linkedin_profiles** - LinkedIn discovery cache

## 🛠️ Development

### Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── database.ts          # Neon PostgreSQL connection
│   ├── db/
│   │   ├── schema.sql            # Database schema
│   │   └── migrate.ts            # Migration script
│   ├── middleware/
│   │   ├── auth.middleware.ts    # Authentication middleware
│   │   ├── error.middleware.ts   # Error handling
│   │   └── validation.middleware.ts
│   ├── routes/
│   │   ├── auth.routes.ts        # Auth endpoints
│   │   ├── user.routes.ts        # User endpoints
│   │   ├── leads.routes.ts       # Leads endpoints
│   │   ├── campaigns.routes.ts   # Campaign endpoints
│   │   ├── conversations.routes.ts
│   │   ├── lists.routes.ts
│   │   ├── activity.routes.ts
│   │   ├── alerts.routes.ts
│   │   └── integrations.routes.ts
│   ├── utils/
│   │   ├── auth.ts               # JWT & password utilities
│   │   └── google-auth.ts        # Google OAuth utilities
│   └── server.ts                 # Main server file
├── package.json
├── tsconfig.json
├── .env
└── README.md
```

## 📝 License

MIT License

