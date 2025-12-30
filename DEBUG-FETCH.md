# 🔍 Debug "Failed to fetch" Error

## Quick Checks

### 1. Is Backend Running?

Check if backend is running on port 5000:
```bash
curl http://localhost:5000/health
```

Should return: `{"status":"healthy",...}`

**If not running:**
```bash
cd backend
npm run dev
```

### 2. Check API URL

In browser console, check what URL is being called:
```javascript
console.log(import.meta.env.VITE_API_URL);
```

Should output: `http://localhost:5000/api`

**If wrong, check `.env` file:**
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Check Network Tab

1. Open Browser DevTools (F12)
2. Go to **Network** tab
3. Try to login
4. Look for the failed request
5. Check:
   - **Request URL** - Should be `http://localhost:5000/api/auth/google`
   - **Status Code** - What error code?
   - **CORS Error?** - Look for CORS-related errors

### 4. Check Backend Logs

Look at backend terminal. Should see:
```
POST /api/auth/google
```

If you don't see this, the request isn't reaching the backend.

---

## Common Issues & Fixes

### Issue 1: Backend Not Running
**Error:** `Failed to fetch` or `ERR_CONNECTION_REFUSED`

**Fix:**
```bash
cd backend
npm run dev
```

Should see:
```
🚀 ZakVibe Intelligence API Server
   Port: 5000
```

### Issue 2: Wrong Port
**Error:** Request going to wrong port

**Fix:**
1. Check frontend `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
2. Restart frontend after changing `.env`

### Issue 3: CORS Blocking
**Error:** `Access to fetch... has been blocked by CORS policy`

**Fix:**
1. Check backend `.env`:
   ```env
   FRONTEND_URL=http://localhost:3000
   ```
2. Restart backend
3. Check backend logs for CORS warnings

### Issue 4: Backend Crashed
**Error:** Backend was running but stopped

**Fix:**
1. Check backend terminal for errors
2. Look for syntax errors or database connection issues
3. Restart backend:
   ```bash
   cd backend
   npm run dev
   ```

---

## Step-by-Step Debugging

### Step 1: Verify Backend
```bash
# Terminal 1 - Check if backend is running
curl http://localhost:5000/health

# If not, start it
cd backend
npm run dev
```

### Step 2: Verify Frontend Config
```bash
# Check .env file exists and has correct URL
cat .env | grep VITE_API_URL

# Should show:
# VITE_API_URL=http://localhost:5000/api
```

### Step 3: Test API Directly
```bash
# Test the Google auth endpoint
curl -X POST http://localhost:5000/api/auth/google \
  -H "Content-Type: application/json" \
  -d '{"token":"test"}'

# Should return an error (not connection refused)
```

### Step 4: Check Browser Console
1. Open browser DevTools (F12)
2. Console tab - Look for errors
3. Network tab - Look for failed requests
4. Check the exact error message

---

## Quick Fix Checklist

- [ ] Backend is running (`curl http://localhost:5000/health`)
- [ ] Frontend `.env` has `VITE_API_URL=http://localhost:5000/api`
- [ ] Backend `.env` has `FRONTEND_URL=http://localhost:3000`
- [ ] Both servers restarted after `.env` changes
- [ ] No errors in backend terminal
- [ ] No CORS errors in browser console
- [ ] Browser cache cleared (or Incognito mode)

---

## If Still Not Working

### Check Backend Logs
Look at backend terminal output. Common errors:
- Database connection failed
- Syntax errors in code
- Port already in use

### Check Frontend Console
Look at browser console for:
- Exact error message
- Which URL is being called
- CORS error details

### Test Manually
Try calling the API directly:
```bash
curl -v http://localhost:5000/api/auth/google/url
```

This will show detailed connection info.

---

**Most common cause: Backend not running!** 🚀

