# Vercel Project Settings Reference

## 📱 Client Project Settings

### ❌ What's Currently Wrong
```
Root Directory: (empty or set to root)
Install Command: npm install --prefix client && npm install --prefix server

This causes: /vercel/path0/client/client/package.json (double path!)
```

### ✅ What Should Be Set

**General → Root Directory:**
```
client
```

**Build & Development Settings:**
```
Framework Preset: Create React App
Build Command: npm run build
Output Directory: build
Install Command: npm install
Node.js Version: 18.x (or 20.x)
```

**Environment Variables:**
```
REACT_APP_API_URL = https://your-server-name.vercel.app
```

---

## 🔧 Server Project Settings

### ✅ Current Setup (Already Working!)

**General → Root Directory:**
```
server
```

**Build & Development Settings:**
```
Framework Preset: Other
Build Command: (leave empty)
Output Directory: (leave empty)
Install Command: npm install
Node.js Version: 18.x (or 20.x)
```

**Environment Variables:**
```
CONNECTION_STRING = postgresql://user:password@host:5432/database
PORT = 5000
```

**Important Files:**
- `server/vercel.json` - Already configured correctly ✅

---

## 📋 Deployment Checklist

### Initial Setup
- [ ] Create two separate Vercel projects from the same GitHub repo
- [ ] Name them differently (e.g., "gis-client" and "gis-server")
- [ ] Set correct Root Directory for each project

### Client Project
- [ ] Root Directory: `client`
- [ ] Framework: Create React App
- [ ] Build/Output settings configured
- [ ] Environment variables added
- [ ] Deploy successful
- [ ] Can access the site

### Server Project
- [ ] Root Directory: `server`
- [ ] Database CONNECTION_STRING added
- [ ] Deploy successful
- [ ] Health check works: `/api/health`
- [ ] API endpoint works: `/api/tha_admin`

### Final Connection
- [ ] Copy server URL
- [ ] Update client's REACT_APP_API_URL
- [ ] Redeploy client
- [ ] Test full application flow
- [ ] Map loads and shows data

---

## 🔍 How to Check Current Settings

1. Go to your Vercel project
2. Click **Settings** in the top menu
3. Check **General** section → Root Directory
4. Check **Build & Development Settings** section
5. Check **Environment Variables** section

---

## 🎯 Key Takeaway

**The main issue:** When you deploy from root but use `--prefix client` in the install command, AND Vercel project is already set to `client` root directory, you get a double path.

**The solution:** Set Root Directory correctly in Vercel project settings, then use simple commands without `--prefix`.
