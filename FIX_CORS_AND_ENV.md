# 🔧 Fix CORS Error - Environment Variables

## 🔍 Current Problem

Your deployments are working, but the client can't fetch data due to:
1. **CORS error** - Server needs to allow requests from client domain
2. **Missing environment variable** - Client needs to know the server URL

---

## ✅ What I Fixed (Code)

### 1. Updated Server CORS Configuration
- Added proper CORS headers for Vercel deployments
- Configured to allow all `*.vercel.app` domains
- Updated `server/index.js` with explicit CORS settings
- Updated `server/vercel.json` with CORS headers

---

## 🎯 What YOU Need To Do

### Step 1: Get Your Server URL

1. Go to your **SERVER project** on Vercel
2. Click on the latest deployment
3. Copy the URL (looks like: `https://geospatial-api-server.vercel.app`)

---

### Step 2: Add Environment Variable to Client

1. Go to your **CLIENT project** on Vercel
2. Click **Settings** → **Environment Variables**
3. Click **Add New**

**Add this variable:**
```
Name: REACT_APP_API_URL
Value: https://your-server-url.vercel.app
Environment: Production, Preview, Development (all checked)
```

**IMPORTANT:** Replace `your-server-url.vercel.app` with your actual server URL!

4. Click **Save**

---

### Step 3: Redeploy BOTH Projects

#### Redeploy Server First:
1. Go to your **SERVER project**
2. Click **Deployments** → Find latest
3. Click **...** → **Redeploy**
4. Wait for deployment to complete

#### Then Redeploy Client:
1. Go to your **CLIENT project**
2. Click **Deployments** → Find latest
3. Click **...** → **Redeploy**
4. **Important:** Uncheck "Use existing Build Cache" (environment variable needs to be baked in)
5. Wait for deployment to complete

---

## 🔍 Verify Server Environment Variables

While you're in the SERVER project settings:

**Required environment variables:**
```
CONNECTION_STRING = postgresql://user:password@host:5432/database
```

If this is missing, add it:
1. Settings → Environment Variables
2. Add `CONNECTION_STRING` with your PostgreSQL connection string
3. Redeploy

---

## 🧪 Test Your Server

After redeploying the server, test it in your browser:

**Health Check:**
```
https://your-server-url.vercel.app/api/health
```
Should return: `{"ok": true}`

**API Endpoint:**
```
https://your-server-url.vercel.app/api/tha_admin
```
Should return GeoJSON data (or error if CONNECTION_STRING is not set)

---

## 🎯 Expected Result

After completing all steps:

1. ✅ Server responds with CORS headers
2. ✅ Client knows where to find the server (via REACT_APP_API_URL)
3. ✅ Client can fetch data successfully
4. ✅ Map displays with data!

---

## 🐛 Troubleshooting

### Still Getting CORS Errors?

**Check 1:** Is the server URL correct in client environment variables?
- Go to Client → Settings → Environment Variables
- Verify `REACT_APP_API_URL` is set correctly

**Check 2:** Did you redeploy the client WITHOUT cache?
- Environment variables are only applied during build
- Must redeploy without cache after adding/changing them

**Check 3:** Is the server responding?
- Test: `https://your-server-url.vercel.app/api/health`
- Should return `{"ok": true}`

### Server Returns Error?

**Check:** Environment variables on server
- Go to Server → Settings → Environment Variables
- Verify `CONNECTION_STRING` is set
- Redeploy server after adding it

### Still Can't Fetch Data?

**Check the browser console:**
- Open Developer Tools (F12)
- Look at the Console tab
- Look for the actual error message
- Check the Network tab to see the failed request

---

## 📋 Complete Checklist

Server Project:
- [ ] `CONNECTION_STRING` environment variable is set
- [ ] Server redeployed with new CORS configuration
- [ ] Health check works: `/api/health` returns `{"ok": true}`
- [ ] API endpoint responds: `/api/tha_admin` returns data or proper error

Client Project:
- [ ] `REACT_APP_API_URL` environment variable is set to server URL
- [ ] Client redeployed WITHOUT cache
- [ ] Can access the client site
- [ ] Browser console shows no CORS errors
- [ ] Data loads successfully

---

## 🎉 Success Indicators

You'll know it's working when:
1. Browser console shows successful API calls (200 status)
2. No CORS errors in console
3. Map displays on the page
4. GIS data loads and renders on the map

---

## 📝 Example Environment Variables

### Client Project:
```
REACT_APP_API_URL=https://geospatial-api-server.vercel.app
```

### Server Project:
```
CONNECTION_STRING=postgresql://user:password@host.example.com:5432/gis_database
PORT=5000
```

---

**Remember:** Environment variables only take effect when you REBUILD the project. Always redeploy without cache after changing them!
