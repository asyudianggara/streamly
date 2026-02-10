# STREAMLY - GitHub Push & Deployment Guide

## 🔧 Git Setup untuk Pertama Kali

### 1. Configure Git

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 2. Initialize Repository

```powershell
cd d:\xampp\htdocs\streamly
git init
```

### 3. Create .gitignore (sudah ada)

Pastikan file `.gitignore` sudah berada di root project dengan isi:

```
node_modules/
.env
.env.local
.DS_Store
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.next/
out/
build/
dist/
.idea/
.vscode/settings.json
*.swp
*.swo
```

---

## 🚀 Push ke GitHub

### 1. Create Repository di GitHub

1. Login ke https://github.com
2. Klik "+" → "New repository"
3. Nama: `streamly`
4. Description: `Professional Video Streaming Platform`
5. **JANGAN** initialize dengan README (karena kita punya yang sendiri)
6. Click "Create repository"
7. Copy repo URL (akan seperti: `https://github.com/yourusername/streamly.git`)

### 2. Add Remote & Push

```powershell
cd d:\xampp\htdocs\streamly

# Add remote repository
git remote add origin https://github.com/yourusername/streamly.git

# Verify remote
git remote -v

# Stage all files
git add .

# Initial commit
git commit -m "Initial STREAMLY commit: Full-stack video streaming platform"

# Push ke GitHub
git branch -M main
git push -u origin main
```

### 3. Verify Push

1. Buka https://github.com/yourusername/streamly
2. Pastikan file sudah terupload
3. Periksa struktur folder sudah benar

---

## 📝 Git Workflow untuk Development

### Setiap kali ada perubahan:

```powershell
# Check status
git status

# Stage changes
git add .

# Commit dengan message deskriptif
git commit -m "Feature: Add watchlist functionality"

# Push ke GitHub
git push origin main
```

### Contoh Commit Messages:

- `"Feature: Add recommendation engine"`
- `"Fix: Resolve login token issue"`
- `"Refactor: Optimize API response times"`
- `"Docs: Update README with setup guide"`
- `"Style: Fix dark theme colors"`

---

## 🌍 Deploy ke Vercel (Frontend)

### Method 1: Vercel CLI

```powershell
npm install -g vercel

cd d:\xampp\htdocs\streamly\frontend

vercel
```

Follow prompts dan enter environment variables.

### Method 2: Vercel Dashboard

1. Login ke https://vercel.com
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Select `frontend` folder sebagai root
5. Add environment variables:
   ```
   NEXT_PUBLIC_API_BASE_URL=https://your-backend-url/api
   ```
6. Deploy

### Setting Custom Domain

1. Di Vercel project settings
2. Domains → Add domain
3. Configure DNS records di domain registrar

---

## 🚀 Deploy ke Render (Backend)

### 1. Push ke GitHub Dulu

```powershell
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

### 2. Create Render Account

1. Login ke https://render.com
2. Create new account atau sign in dengan GitHub

### 3. Deploy Backend

1. Click "New +" → "Web Service"
2. Connect GitHub repository
3. Setup Build & Start Commands:
   ```
   Build Command: npm install
   Start Command: npm start
   ```
4. Add Environment Variables:
   ```
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   JWT_REFRESH_SECRET=your_refresh_secret
   NODE_ENV=production
   ```
5. Select Free tier
6. Click "Create Web Service"

### 4. Get Backend URL

- Render akan generate URL seperti: `https://streamly-backend.onrender.com`
- Update `NEXT_PUBLIC_API_BASE_URL` di Vercel frontend:
  ```
  https://streamly-backend.onrender.com/api
  ```

---

## 🔐 Environment Variables untuk Production

### Backend (.env di Render)

```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/streamly
JWT_SECRET=min_32_characters_very_secure_secret_key_12345
JWT_REFRESH_SECRET=another_min_32_chars_secret_9876543210
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
PORT=5000
NODE_ENV=production
```

### Frontend (Vercel)

```
NEXT_PUBLIC_API_BASE_URL=https://streamly-backend.onrender.com/api
NEXT_PUBLIC_APP_NAME=STREAMLY
```

---

## 🔄 Continuous Deployment

Setelah setup pertama, deployment menjadi automatic:

### Frontend (Vercel)

- Setiap push ke `main` branch → auto deploy
- Check deployment status di Vercel Dashboard

### Backend (Render)

- Setiap push ke `main` branch → auto deploy
- Check logs di Render Dashboard

---

## ✅ Deployment Checklist

- [ ] MongoDB Atlas configured
- [ ] Backend .env di Render dengan values production
- [ ] Frontend .env.local dengan backend URL yang benar
- [ ] CORS enabled di backend untuk production domain
- [ ] SSL certificate enabled (auto di Vercel & Render)
- [ ] Database backups configured
- [ ] Error logging configured
- [ ] Performance monitoring setup

---

## 🐛 Troubleshooting Deployment

### Vercel: Build fails

```
Check: Frontend built successfully locally?
npm run build
```

### Render: Cannot connect to MongoDB

```
Check: MongoDB URI correct?
Check: IP whitelist includes Render IP?
```

### CORS errors di production

```
Update backend CORS:
origin: process.env.FRONTEND_URL || 'http://localhost:3000'
```

---

## 📊 Monitoring & Logs

### Vercel Logs

- Buka project → Deployments → klik deployment
- Check console output untuk errors

### Render Logs

- Buka service → Logs
- Real-time logs dari backend

### MongoDB Logs

- Atlas Dashboard → Logs
- Query profiling & performance

---

## 🔄 Rolling Back

Jika ada masalah di production:

### Frontend (Vercel)

1. Buka Vercel Dashboard
2. Deployments → select previous version
3. Click "Redeploy"

### Backend (Render)

1. Buka Render Dashboard
2. Logs → check error
3. Fix code → push to GitHub
4. Auto redeploy

---

## 🎉 Production Tips

1. **Enable HTTPS everywhere** ✅ (auto di Vercel & Render)
2. **Monitor uptime** (setup monitoring service)
3. **Regular backups** (MongoDB Atlas auto-backup)
4. **Rate limiting** (add untuk prevent abuse)
5. **API versioning** (untuk future compatibility)
6. **Error tracking** (setup Sentry atau similar)

---

## 📞 Support

Untuk deployment issues:

- Check Vercel docs: https://vercel.com/docs
- Check Render docs: https://render.com/docs
- Check GitHub: create issue di repository

Selamat! STREAMLY sudah live di production! 🚀🎬
