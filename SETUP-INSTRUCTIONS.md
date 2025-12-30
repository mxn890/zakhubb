# 🚀 ZakVibe Intelligence - Complete Setup Guide

This guide will walk you through setting up your complete full-stack application with backend, database, and authentication.

---

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- A Neon database account (free tier available)
- A Google Cloud account (for OAuth)

---

## 🔧 Part 1: Backend Setup

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Get Your Neon Database

1. Go to **[Neon.tech](https://neon.tech)**
2. Sign up or log in (free tier is perfect for this project)
3. Click **"Create Project"**
4. Give your project a name (e.g., "zakvibe")
5. Select a region close to you
6. Click **"Create Project"**
7. Once created, click **"Connection Details"**
8. Copy the **Connection String** (it looks like this):
   ```
   postgresql://username:password@ep-xxxxx.us-east-1.aws.neon.tech/zakvibe?sslmode=require
   ```

### Step 3: Set Up Google OAuth

1. Go to **[Google Cloud Console](https://console.cloud.google.com)**
2. Create a new project or select an existing one
3. In the sidebar, go to **"APIs & Services" → "Credentials"**
4. Click **"+ CREATE CREDENTIALS" → "OAuth client ID"**
5. If prompted, configure the OAuth consent screen:
   - User Type: **External**
   - App name: **ZakVibe Intelligence**
   - User support email: Your email
   - Developer contact: Your email
   - Click **"Save and Continue"**
6. Back to creating OAuth client ID:
   - Application type: **Web application**
   - Name: **ZakVibe Web Client**
   - Authorized JavaScript origins:
     - `http://localhost:5173`
     - `http://localhost:5000`
   - Authorized redirect URIs:
     - `http://localhost:5173/auth/google/callback`
   - Click **"CREATE"**
7. Copy the **Client ID** and **Client Secret**

### Step 4: Configure Backend Environment

```bash
# In the backend directory
cp env.example .env
```

Now edit `.env` file with your actual values:

```env
PORT=5000
NODE_ENV=development

# Paste your Neon connection string here
DATABASE_URL=postgresql://username:password@ep-xxxxx.us-east-1.aws.neon.tech/zakvibe?sslmode=require

# Generate a secure random string (you can use: openssl rand -base64 32)
JWT_SECRET=your-generated-secret-key-here

JWT_EXPIRES_IN=7d

# Paste your Google OAuth credentials here
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret

FRONTEND_URL=http://localhost:5173
```

### Step 5: Create Database Tables

```bash
npm run db:migrate
```

You should see a success message with all tables created!

### Step 6: Start the Backend

```bash
npm run dev
```

The backend will start at **http://localhost:5000**

You should see:
```
✅ Connected to Neon PostgreSQL database
🚀 ZakVibe Intelligence API Server
   Status: ✅ Running
   Port: 5000
```

---

## 🎨 Part 2: Frontend Setup

### Step 1: Install Frontend Dependencies

Open a **new terminal window** (keep backend running):

```bash
# Go to project root (not backend folder)
cd ..
npm install
```

### Step 2: Configure Frontend Environment

```bash
cp env-example.txt .env
```

Edit `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your-same-google-client-id.apps.googleusercontent.com
```

**Important:** Use the **same Google Client ID** from Step 3 of backend setup!

### Step 3: Start the Frontend

```bash
npm run dev
```

The frontend will start at **http://localhost:5173**

---

## ✅ Testing Your Setup

### 1. Open Your Browser

Navigate to **http://localhost:5173**

You should see the **Login/Register page**.

### 2. Test Registration

- Click **"Sign Up"**
- Enter your name, email, and password
- Click **"Create Account"**
- You should be logged in and see the dashboard!

### 3. Test Google Login

- Click **"Continue with Google"**
- Select your Google account
- Authorize the app
- You should be logged in!

### 4. Test Features

Try these features to verify everything works:

- ✅ **Dashboard** - View your stats
- ✅ **Leads** - Add a new lead
- ✅ **Campaigns** - Create a campaign
- ✅ **Settings** - Update your profile
- ✅ **Integrations** - Toggle an integration

---

## 🔍 Troubleshooting

### Backend won't start?

**Error:** "Connection refused" or "Database error"
- Check that your `DATABASE_URL` is correct in `backend/.env`
- Verify your Neon database is active (check Neon dashboard)

**Error:** "JWT_SECRET not defined"
- Make sure you set `JWT_SECRET` in `backend/.env`
- Generate one: `openssl rand -base64 32`

### Frontend shows "Network Error"?

- Check that backend is running on port 5000
- Verify `VITE_API_URL=http://localhost:5000/api` in `.env`
- Clear browser cache and reload

### Google login not working?

- Check that `GOOGLE_CLIENT_ID` is the same in both backend and frontend `.env` files
- Verify authorized origins in Google Cloud Console include `http://localhost:5173`
- Make sure the Google Sign-In script is loaded (check browser console)

### Database migration fails?

- Make sure your Neon database is active
- Check that connection string includes `?sslmode=require`
- Try running: `cd backend && npm run db:migrate` again

---

## 📚 API Documentation

Your backend API is now running! Test endpoints:

### Health Check
```bash
curl http://localhost:5000/health
```

### Register New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

Full API documentation available at: **http://localhost:5000**

---

## 🎉 You're All Set!

Your complete full-stack application is now running with:

- ✅ **Backend API** - Node.js + Express
- ✅ **Database** - Neon PostgreSQL (serverless)
- ✅ **Authentication** - JWT + Google OAuth
- ✅ **Frontend** - React + TypeScript + Tailwind CSS

### What's Next?

1. **Customize** - Add your own features and logic
2. **Deploy** - Deploy to Vercel, Netlify, or your preferred host
3. **Scale** - Upgrade your Neon database plan as you grow

### Need Help?

- Backend docs: `backend/README.md`
- Check logs in terminal where backend/frontend are running
- Verify all environment variables are set correctly

---

## 📁 Project Structure

```
zakvibe-project/
├── backend/                 # Backend API
│   ├── src/
│   │   ├── config/         # Database config
│   │   ├── db/             # Schema & migrations
│   │   ├── middleware/     # Auth & error handling
│   │   ├── routes/         # API endpoints
│   │   ├── utils/          # Helpers
│   │   └── server.ts       # Main server
│   ├── .env               # Backend environment (YOU CREATE THIS)
│   └── package.json
├── components/            # React components
├── services/             
│   ├── api.ts            # Mock API (for demo mode)
│   └── backendApi.ts     # Real backend API
├── .env                  # Frontend environment (YOU CREATE THIS)
└── package.json
```

---

## 🔒 Security Notes

- **Never commit `.env` files** - They contain secrets!
- **Use strong JWT secrets** - Generate with `openssl rand -base64 32`
- **Enable HTTPS in production** - Use SSL certificates
- **Rotate secrets regularly** - Change JWT_SECRET periodically

---

**Congratulations! Your application is ready to use! 🎊**

