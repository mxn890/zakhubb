# 🚀 Quick Start Guide - Fix "Failed to fetch"

## Problem
You're seeing "Failed to fetch" error when trying to login.

## ✅ Solution (3 Steps)

### Step 1: Start Backend Server

Open a **new terminal** and run:
```bash
cd backend
npm install  # Only first time
npm run dev
```

You should see:
```
🚀 ZakVibe Intelligence API Server
   Status: ✅ Running
   Port: 5000
```

**Keep this terminal open!** Backend must be running.

### Step 2: Start Frontend Server

Open **another terminal** and run:
```bash
npm install  # Only first time
npm run dev
```

You should see:
```
VITE v6.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### Step 3: Open Browser

Navigate to: **http://localhost:5173** (or whatever port Vite shows)

---

## ✅ Verification

### Check Backend is Running:
```bash
curl http://localhost:5000/health
```

Should return: `{"status":"healthy",...}`

### Check Frontend API URL:
In browser console:
```javascript
console.log(import.meta.env.VITE_API_URL);
```

Should show: `http://localhost:5000/api`

---

## 🔧 If Still Not Working

### Issue 1: Backend Not Starting
**Check for errors in backend terminal:**
- Database connection issues?
- Port 5000 already in use?
- Missing dependencies? Run `npm install` in backend folder

### Issue 2: Wrong Port
**Check `.env` files:**

Frontend `.env` (root folder):
```env
VITE_API_URL=http://localhost:5000/api
```

Backend `.env` (backend folder):
```env
FRONTEND_URL=http://localhost:5173
PORT=5000
```

### Issue 3: CORS Error
**If you see CORS error:**
1. Check backend is running
2. Check `FRONTEND_URL` in backend `.env` matches your frontend port
3. Restart backend after changing `.env`

---

## 📋 Complete Checklist

- [ ] Backend is running (`cd backend && npm run dev`)
- [ ] Frontend is running (`npm run dev`)
- [ ] Backend shows "Port: 5000" in terminal
- [ ] Frontend `.env` has `VITE_API_URL=http://localhost:5000/api`
- [ ] Can access `http://localhost:5000/health` in browser
- [ ] No errors in backend terminal
- [ ] Browser shows login page without errors

---

## 🎯 Most Common Issue

**Backend not running!**

Make sure you have **two terminals open**:
1. Terminal 1: Backend (`cd backend && npm run dev`)
2. Terminal 2: Frontend (`npm run dev`)

Both must be running at the same time! 🚀

