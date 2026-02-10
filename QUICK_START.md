# ⚡ STREAMLY - Quick Start (5 Minutes)

## 🎯 Dalam 5 menit, STREAMLY siap running!

### Prerequisites ✓

- Node.js 18+ installed
- MongoDB Atlas account (free)

---

## Step 1: Setup Database (2 menit)

```powershell
# 1. Go to https://www.mongodb.com/cloud/atlas
# 2. Create FREE cluster
# 3. Add user: streamly_user / strong_password
# 4. Whitelist IP: 0.0.0.0/0 (for dev)
# 5. Copy connection string
```

---

## Step 2: Setup Backend (1 menit)

```powershell
cd d:\xampp\htdocs\streamly\backend

# Create .env file
copy .env.example .env

# Edit .env - replace MONGODB_URI with your connection string
notepad .env

# Install & run
npm install
npm run dev
```

✅ Backend should run on http://localhost:5000

---

## Step 3: Setup Frontend (1 menit)

**New Terminal:**

```powershell
cd d:\xampp\htdocs\streamly\frontend

# Create .env.local file
copy .env.local.example .env.local

# Install & run
npm install
npm run dev
```

✅ Frontend should run on http://localhost:3000

---

## Step 4: Test It! (1 menit)

1. Open http://localhost:3000
2. Click "Register"
3. Create account
4. Login
5. ✅ Done!

---

## 🎬 Next: Add Movies

See `SETUP_GUIDE_WINDOWS.md` section "Menambahkan Video ke Platform"

---

## 📖 Full Documentation

- Setup Guide: `SETUP_GUIDE_WINDOWS.md`
- Deployment: `DEPLOYMENT_GUIDE.md`
- Development: `DEVELOPMENT_NOTES.md`
- API Docs: `backend/API_DOCUMENTATION.md`

---

**Need help?** Check the troubleshooting section in `SETUP_GUIDE_WINDOWS.md`

Happy streaming! 🚀
