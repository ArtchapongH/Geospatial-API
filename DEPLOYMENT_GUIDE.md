# Vercel Deployment Guide

## Two Separate Projects Setup (Recommended)

You have one GitHub repository but need to deploy client and server as separate Vercel projects.

---

## 🖥️ Client Deployment

### Step 1: Create Client Project on Vercel
1. Go to Vercel Dashboard → Add New Project
2. Import your GitHub repository: `ArtchapongH/Geospatial-API`
3. Configure the project:

**Project Settings:**
- **Framework Preset:** Create React App
- **Root Directory:** `client`
- **Build Command:** `npm run build`
- **Output Directory:** `build`
- **Install Command:** `npm install`

### Step 2: Set Environment Variables
In Vercel Project Settings → Environment Variables:
```
REACT_APP_API_URL=https://your-server-deployment.vercel.app
```
Replace with your actual server URL after deploying the server.

### Step 3: Deploy
- Click "Deploy"
- Vercel will automatically build and deploy your React app

---

## 🔧 Server Deployment

### Step 1: Create Server Project on Vercel
1. Go to Vercel Dashboard → Add New Project
2. Import the SAME GitHub repository: `ArtchapongH/Geospatial-API`
3. Give it a different name (e.g., `geospatial-api-server`)

**Project Settings:**
- **Framework Preset:** Other
- **Root Directory:** `server`
- **Build Command:** (leave empty)
- **Output Directory:** (leave empty)
- **Install Command:** `npm install`

### Step 2: Use the Server Vercel Config
1. In your Vercel project settings, make sure it's using the `server/vercel.json` file
2. The existing `server/vercel.json` should work correctly

### Step 3: Set Environment Variables
In Vercel Project Settings → Environment Variables:
```
CONNECTION_STRING=postgresql://USER:PASSWORD@HOST:5432/DATABASE_NAME
PORT=5000
```
Add your actual PostgreSQL connection string.

### Step 4: Deploy
- Click "Deploy"
- Vercel will deploy your Express API as serverless functions

---

## 🔄 After Both Deployments

### Update Client Environment Variable
1. Copy your server deployment URL (e.g., `https://geospatial-api-server.vercel.app`)
2. Go to Client Project → Settings → Environment Variables
3. Update `REACT_APP_API_URL` with the server URL
4. Redeploy the client

---

## 📝 Configuration Files

### Current Setup:
- `vercel.json` (root) - Not used, can be ignored or removed
- `server/vercel.json` - Used by server deployment
- `vercel.client.json` - Reference for client setup (optional)
- `vercel.server.json` - Alternative server config (optional)

---

## 🐛 Troubleshooting

### Client Issues:

**Problem:** "Could not read package.json" with double path
**Solution:** Make sure "Root Directory" is set to `client` in Vercel project settings

**Problem:** API calls fail with CORS errors
**Solution:** Ensure `REACT_APP_API_URL` points to your server deployment

### Server Issues:

**Problem:** Database connection fails
**Solution:** Check `CONNECTION_STRING` environment variable is set correctly in Vercel

**Problem:** Routes not working
**Solution:** The server handles both `/api/tha_admin` and `/tha_admin` routes

---

## 🚀 Quick Fix for Current Deployments

If your deployments are already created:

### For Client Project:
1. Go to Settings → General → Root Directory
2. Set to: `client`
3. Go to Settings → General → Build & Development Settings
4. Build Command: `npm run build`
5. Output Directory: `build`
6. Install Command: `npm install`
7. Redeploy

### For Server Project:
1. Go to Settings → General → Root Directory
2. Set to: `server`
3. Make sure `vercel.json` exists in the server directory
4. Add environment variables
5. Redeploy

---

## 📊 Expected URLs

After deployment you'll have:
- **Client:** `https://your-client-app.vercel.app`
- **Server:** `https://your-server-api.vercel.app`
- **Server Health Check:** `https://your-server-api.vercel.app/api/health`
- **API Endpoint:** `https://your-server-api.vercel.app/api/tha_admin`

---

## 🔗 Connecting Client to Server

The client's `api.js` is already configured to use `REACT_APP_API_URL`:
```javascript
const API_URL = process.env.REACT_APP_API_URL || "";
```

Just set the environment variable in Vercel and rebuild!
