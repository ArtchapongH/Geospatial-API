# 📸 Vercel Settings - What To Look For

This guide shows you EXACTLY what your Vercel project settings should look like.

---

## 🎯 CLIENT PROJECT SETTINGS

### Location: Settings → General → Root Directory

**What it should say:**
```
Root Directory
  
  client                                    [Edit]
  
  ☑ Include source files outside of the Root Directory in the Build Step
```

**If it says:**
```
Root Directory
  
  [empty or something else]                 [Edit]
```
Then click **Edit**, type `client`, check the box, and **Save**.

---

### Location: Settings → Build & Development Settings

**What it should show:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Framework Preset
  Create React App                          

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Build Command
  npm run build                             [Override ✓]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Output Directory
  build                                     [Override ✓]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Install Command
  npm install                               [Override ✓]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Node.js Version
  18.x                                      (or 20.x)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**If you see different values**, click the **Override** button next to each field and enter the correct value.

---

### Location: Settings → Environment Variables

**What you need:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAME                      VALUE

REACT_APP_API_URL        https://your-server.vercel.app

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**To add:**
1. Click **Add** button
2. Name: `REACT_APP_API_URL`
3. Value: Your server URL (from server deployment)
4. Environment: Production, Preview, Development (all checked)
5. Click **Save**

---

## 🔧 SERVER PROJECT SETTINGS

### Location: Settings → General → Root Directory

**What it should say:**
```
Root Directory
  
  server                                    [Edit]
  
  ☑ Include source files outside of the Root Directory in the Build Step
```

---

### Location: Settings → Build & Development Settings

**What it should show:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Framework Preset
  Other                                     

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Build Command
  (empty)                                   

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Output Directory
  (empty)                                   

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Install Command
  npm install                               [Override ✓]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Node.js Version
  18.x                                      (or 20.x)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

### Location: Settings → Environment Variables

**What you need:**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NAME                      VALUE

CONNECTION_STRING        postgresql://user:pass@host:5432/db

PORT                     5000

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 🚨 Common Mistakes

### ❌ WRONG - Root Directory
```
Root Directory
  
  ./client          ← Don't use ./
  /client           ← Don't use /
  client/           ← Don't use trailing /
```

### ✅ CORRECT - Root Directory
```
Root Directory
  
  client            ← Just the folder name
```

---

### ❌ WRONG - Install Command
```
Install Command
  npm install --prefix client          ← Don't use --prefix
  npm install --prefix client && ...   ← This is what was breaking it!
```

### ✅ CORRECT - Install Command
```
Install Command
  npm install                          ← Simple, just this
```

---

## 🎯 Checklist

Before redeploying, verify:

**Client Project:**
- [ ] Root Directory = `client` (exactly)
- [ ] Build Command = `npm run build`
- [ ] Output Directory = `build`
- [ ] Install Command = `npm install`
- [ ] Framework = Create React App

**Server Project:**
- [ ] Root Directory = `server` (exactly)
- [ ] Framework = Other
- [ ] Install Command = `npm install`
- [ ] Environment variables added

---

## 🔄 How to Access Settings

1. Go to https://vercel.com
2. Click on your project
3. Click **Settings** in the top menu bar
4. Use the left sidebar to navigate:
   - General
   - Build & Development Settings
   - Environment Variables

---

## ⏭️ After Setting Everything

1. Go to **Deployments** tab
2. Click **Redeploy** on latest deployment
3. **Uncheck** "Use existing Build Cache"
4. Click **Redeploy**
5. Watch the logs!

---

**Remember:** The `vercel.json` file has been deleted, so now Vercel will use these project settings instead!
