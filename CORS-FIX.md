# 🔧 CORS & Google Sign-In Fix Guide

## Problem
You're getting these errors:
- `ERR_FAILED` - Network error
- `Server did not send the correct CORS headers`
- `FedCM get() rejects with IdentityCredentialError`

## ✅ Solution Applied

### 1. Backend CORS Configuration Fixed

Updated `backend/src/server.ts` to:
- ✅ Allow Google OAuth domains (`accounts.google.com`)
- ✅ Allow multiple frontend origins
- ✅ Proper CORS headers for credentials
- ✅ Handle preflight OPTIONS requests

### 2. Google Sign-In Implementation Fixed

Updated `components/Login.tsx` to:
- ✅ Use Google Sign-In button rendering (more reliable)
- ✅ Proper error handling
- ✅ Fallback options

### 3. Helmet Security Configuration

Updated to allow Google Sign-In:
- ✅ Disabled `crossOriginEmbedderPolicy` (required for Google OAuth)
- ✅ Added CSP directives for Google domains

---

## 🚀 Quick Fix Steps

### Step 1: Restart Backend Server

```bash
cd backend
npm run dev
```

Make sure backend is running on port 5000.

### Step 2: Check Environment Variables

**Backend `.env`:**
```env
GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-client-secret
FRONTEND_URL=http://localhost:5173
```

**Frontend `.env`:**
```env
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com
```

**Important:** Use the SAME `GOOGLE_CLIENT_ID` in both files!

### Step 3: Verify Google Cloud Console Settings

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Navigate to **APIs & Services → Credentials**
3. Click on your OAuth 2.0 Client ID
4. Verify these settings:

**Authorized JavaScript origins:**
```
http://localhost:5173
http://localhost:5000
```

**Authorized redirect URIs:**
```
http://localhost:5173
http://localhost:5173/auth/google/callback
```

### Step 4: Clear Browser Cache

- Clear browser cache and cookies
- Or use Incognito/Private mode
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

### Step 5: Test Again

1. Open `http://localhost:5173`
2. Click "Continue with Google"
3. Should see Google Sign-In popup

---

## 🔍 Troubleshooting

### Still Getting CORS Errors?

**Check 1: Backend is Running**
```bash
curl http://localhost:5000/health
```
Should return: `{"status":"healthy",...}`

**Check 2: CORS Headers**
Open browser DevTools → Network tab → Look for OPTIONS request
Headers should include:
```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Credentials: true
```

**Check 3: Google Client ID**
Make sure `VITE_GOOGLE_CLIENT_ID` is set in frontend `.env`
Check browser console for: `Google Client ID not configured`

### Google Sign-In Not Showing?

**Option 1: Use Button Instead of Prompt**

The code now uses button rendering which is more reliable. The button should appear automatically.

**Option 2: Manual Button**

If button doesn't appear, you can manually trigger:

```typescript
// In Login.tsx, add this useEffect:
useEffect(() => {
  const initGoogleSignIn = () => {
    const google = (window as any).google;
    if (google && google.accounts && import.meta.env.VITE_GOOGLE_CLIENT_ID) {
      google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleGoogleCallback
      });
    }
  };
  
  // Wait for Google script to load
  if ((window as any).google) {
    initGoogleSignIn();
  } else {
    window.addEventListener('load', initGoogleSignIn);
  }
}, []);
```

### FedCM Error?

This is a browser security feature. Try:

1. **Use Chrome/Edge** (best support)
2. **Disable FedCM** (for testing only):
   - Chrome: `chrome://flags/#fedcm` → Disable
   - Restart browser

3. **Use Different Browser** - Firefox or Safari

---

## 📝 Alternative: Simpler Google Sign-In Flow

If you're still having issues, here's a simpler approach:

### Backend: Add Direct Google Token Endpoint

```typescript
// In auth.routes.ts
router.post('/google/token', asyncHandler(async (req, res) => {
  const { credential } = req.body; // ID token from Google
  
  try {
    const googleUser = await verifyGoogleToken(credential);
    // ... rest of login logic
  } catch (error) {
    res.status(401).json({ error: 'Invalid Google token' });
  }
}));
```

### Frontend: Use Google Sign-In Button

```html
<!-- In index.html -->
<div id="g_id_onload"
     data-client_id="YOUR_CLIENT_ID"
     data-callback="handleGoogleSignIn">
</div>
<div class="g_id_signin" 
     data-type="standard"
     data-size="large"
     data-theme="outline"
     data-text="sign_in_with"
     data-shape="rectangular">
</div>
```

---

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] `.env` files configured correctly
- [ ] Google Cloud Console settings correct
- [ ] Browser cache cleared
- [ ] CORS headers visible in Network tab
- [ ] Google Sign-In script loaded (check console)

---

## 🆘 Still Not Working?

1. **Check Browser Console** - Look for specific error messages
2. **Check Network Tab** - See which requests are failing
3. **Check Backend Logs** - Look for CORS or auth errors
4. **Try Email/Password Login** - Verify backend is working

If email/password works but Google doesn't, it's a Google OAuth configuration issue.

---

**The CORS configuration is now fixed. Make sure your Google Cloud Console settings match!** 🎉

