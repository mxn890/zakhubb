# 🚨 Quick Fix: Port 3000 vs 5000 Error

## Problem
You're seeing:
```
POST http://localhost:3000/api/auth/google 404 (Not Found)
```

**The frontend is trying to connect to port 3000, but your backend is on port 5000!**

---

## ✅ Solution

### Step 1: Check Your Frontend `.env` File

Create or update `.env` file in the **root directory** (not in backend folder):

```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
```

**Important:** Make sure it says `5000`, NOT `3000`!

### Step 2: Restart Frontend Dev Server

After updating `.env`:
```bash
# Stop the frontend (Ctrl+C)
# Then restart:
npm run dev
```

### Step 3: Verify Backend is Running on Port 5000

Check backend terminal - should show:
```
🚀 ZakVibe Intelligence API Server
   Port: 5000
```

If backend is on different port, update `.env` to match.

---

## 🔍 How to Verify

### Check 1: Browser Console
Open browser DevTools (F12) → Console
Look for: `Calling Google login API: http://localhost:5000/api/auth/google`

If you see `3000` instead of `5000`, your `.env` is wrong!

### Check 2: Network Tab
1. Open DevTools → Network tab
2. Try Google login
3. Look for the request URL
4. Should be: `http://localhost:5000/api/auth/google`

### Check 3: Backend Logs
When you try to login, backend terminal should show:
```
POST /api/auth/google
```

If you don't see this, frontend is calling wrong URL!

---

## 📝 Common Issues

### Issue 1: `.env` File Not Found
**Solution:** Create `.env` file in root directory (same level as `package.json`)

### Issue 2: `.env` File in Wrong Location
**Solution:** `.env` should be in:
```
zakvibe-project/
├── .env          ← HERE (root)
├── package.json
├── backend/
│   └── .env     ← Different file (for backend)
```

### Issue 3: Vite Not Reading `.env`
**Solution:** 
1. Make sure file is named exactly `.env` (not `.env.local` or `.env.development`)
2. Restart dev server after creating/updating `.env`
3. Variables must start with `VITE_`

### Issue 4: Multiple `.env` Files
**Solution:** Check if you have:
- `.env`
- `.env.local`
- `.env.development`

Make sure `VITE_API_URL` is set in the one Vite is reading!

---

## 🧪 Test It

1. **Check API URL in console:**
   ```javascript
   // In browser console:
   console.log(import.meta.env.VITE_API_URL);
   // Should output: http://localhost:5000/api
   ```

2. **Test backend directly:**
   ```bash
   curl http://localhost:5000/health
   # Should return: {"status":"healthy",...}
   ```

3. **Test auth endpoint:**
   ```bash
   curl http://localhost:5000/api/auth/google/url
   # Should return: {"url":"https://accounts.google.com/..."}
   ```

---

## ✅ Fixed Files

I've already fixed:
- ✅ Backend CORS to allow port 3000 (just in case)
- ✅ Helmet COOP policy (Cross-Origin-Opener-Policy)
- ✅ Better error handling in backendApi.ts
- ✅ Added console logs to debug

**Now you just need to fix your `.env` file!**

---

## 🎯 Summary

**The fix is simple:**
1. Create/update `.env` in root directory
2. Set `VITE_API_URL=http://localhost:5000/api`
3. Restart frontend: `npm run dev`
4. Try Google login again

That's it! 🎉

