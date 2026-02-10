# 📋 STREAMLY LOCAL SETUP - RINGKASAN SINGKAT

## ⚡ QUICK COMMANDS (Copy-Paste)

### Step 1: Setup Backend

```powershell
cd d:\xampp\htdocs\streamly\backend
copy .env.example .env
notepad .env
# Edit: MONGODB_URI dengan connection string MongoDB Atlas Anda
npm install
npm run dev
```

✅ Expected: "Server running on http://localhost:5000"

---

### Step 2: Setup Frontend (Terminal Baru)

```powershell
cd d:\xampp\htdocs\streamly\frontend
copy .env.local.example .env.local
npm install
npm run dev
```

✅ Expected: "Ready in 2.5s | Local: http://localhost:3000"

---

### Step 3: Test di Browser

1. Buka: http://localhost:3000
2. Klik **"Daftar"**
3. Buat akun: `test@streamly.com` / `Test123456!`
4. Login
5. ✅ Lihat halaman HOME dengan film

---

## 🎯 Yang Perlu Dipersiapan Sebelumnya

- ✅ Node.js 18+ installed ([Download](https://nodejs.org/))
- ✅ MongoDB Atlas account ([Sign up gratis](https://www.mongodb.com/cloud/atlas))
- ✅ MongoDB Cluster dibuat & connection string disimpan

---

## 📚 Dokumentasi Lengkap

- **Detail Setup:** [LOCAL_SETUP_WINDOWS.md](./LOCAL_SETUP_WINDOWS.md) ← Baca ini!
- **API Reference:** [backend/API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md)
- **Troubleshooting:** [SETUP_GUIDE_WINDOWS.md](./SETUP_GUIDE_WINDOWS.md)
- **Deployment:** [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

**Go to: [LOCAL_SETUP_WINDOWS.md](./LOCAL_SETUP_WINDOWS.md) untuk panduan step-by-step lengkap** ⬇️
