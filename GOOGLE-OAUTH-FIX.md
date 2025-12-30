# 🔧 Google OAuth 403 Error Fix

## Problem
You're getting **403 errors** from Google:
```
The given origin is not allowed for the given client ID
```

This means your frontend origin (`localhost:3000`) is **not configured** in Google Cloud Console.

---

## ✅ Solution

### Step 1: Update Google Cloud Console

1. Go to **[Google Cloud Console](https://console.cloud.google.com)**
2. Navigate to **APIs & Services → Credentials**
3. Click on your OAuth 2.0 Client ID (the one ending in `.apps.googleusercontent.com`)
4. Scroll down to **Authorized JavaScript origins**
5. Click **+ ADD URI** and add:
   ```
   http://localhost:3000
   ```
6. Also make sure these are there:
   ```
   http://localhost:5173
   http://localhost:5000
   ```
7. Scroll to **Authorized redirect URIs**
8. Add:
   ```
   http://localhost:3000
   http://localhost:3000/auth/google/callback
   ```
9. Click **SAVE**

### Step 2: Update Frontend `.env`

Make sure your frontend `.env` file has:
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=403524198196-ogmgusccvb4nq9hj0g2kbqfa6b7ko30e.apps.googleusercontent.com
```

### Step 3: Update Backend `.env`

Make sure your backend `.env` file has:
```env
FRONTEND_URL=http://localhost:3000
GOOGLE_CLIENT_ID=403524198196-ogmgusccvb4nq9hj0g2kbqfa6b7ko30e.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
```

### Step 4: Restart Both Servers

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
npm run dev
```

### Step 5: Clear Browser Cache

- Clear browser cache and cookies
- Or use **Incognito/Private mode**
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

---

## 🔍 Verification

### Check 1: Google Cloud Console
- ✅ `http://localhost:3000` is in **Authorized JavaScript origins**
- ✅ `http://localhost:3000` is in **Authorized redirect URIs**

### Check 2: Environment Variables
- ✅ Frontend `.env` has `VITE_GOOGLE_CLIENT_ID`
- ✅ Backend `.env` has `FRONTEND_URL=http://localhost:3000`

### Check 3: Browser Console
After fixing, you should see:
- ✅ No more 403 errors
- ✅ Google Sign-In button loads
- ✅ Can click and authenticate

---

## 🚨 Common Issues

### Issue 1: Still Getting 403
**Solution:** 
- Wait 5-10 minutes after updating Google Cloud Console (changes take time to propagate)
- Make sure you saved the changes in Google Cloud Console
- Check that the Client ID matches exactly

### Issue 2: CORS Error
**Solution:**
- Backend CORS is now configured for port 3000
- Make sure backend is running
- Check `FRONTEND_URL` in backend `.env`

### Issue 3: Button Not Showing
**Solution:**
- Check browser console for errors
- Make sure Google Sign-In script is loaded
- Try refreshing the page

---

## 📝 Quick Checklist

- [ ] Added `http://localhost:3000` to Google Cloud Console authorized origins
- [ ] Added redirect URIs in Google Cloud Console
- [ ] Updated frontend `.env` with correct Client ID
- [ ] Updated backend `.env` with `FRONTEND_URL=http://localhost:3000`
- [ ] Restarted both servers
- [ ] Cleared browser cache
- [ ] Tested in Incognito mode

---

## ✅ After Fix

Once fixed, you should be able to:
1. See Google Sign-In button
2. Click it without 403 errors
3. Authenticate with Google
4. Get redirected back to your app
5. Be logged in successfully

**The main fix is adding `localhost:3000` to Google Cloud Console!** 🎉

