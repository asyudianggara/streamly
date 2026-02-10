# 🚀 STREAMLY - STEP-BY-STEP LOCAL SETUP

> **Waktu:** ~15 menit | **Kesulitan:** Mudah ✅

---

## TAHAP 1: Download & Install Prerequisites (5 menit)

### ✅ Langkah 1: Install Node.js

1. Buka: https://nodejs.org/
2. Download **LTS** (versi stabil, bukan Current)
3. Run installer, klik Next sampai selesai
4. Buka **PowerShell** atau **CMD**, ketik:
   ```powershell
   node --version
   npm --version
   ```
5. Jika muncul versi, ✅ berhasil!

---

## TAHAP 2: Setup MongoDB Cloud (5 menit)

### ✅ Langkah 2a: Buat Account MongoDB Atlas

1. Buka: https://www.mongodb.com/cloud/atlas
2. Click **"Sign Up Free"**
3. Input email, password, nama, accept terms
4. Klik **"Sign Up"**
5. Verify email Anda

### ✅ Langkah 2b: Buat Cluster

1. Click **"Create"**
2. Pilih **AWS**, Region **ap-southeast-1** (Singapore)
3. Tier: **M0 Free** ✅
4. Click **"Create Cluster"** (tunggu 2-3 menit...)

### ✅ Langkah 2c: Setup Database User

**Di sidebar kiri, klik "Security" → "Database Access":**

1. Click **"Add New Database User"**
2. Username: `streamly_user`
3. Password: `StrongPassword123!`
4. Default Read/Write role OK
5. Click **"Add User"**

### ✅ Langkah 2d: Allow Network Access

**Di sidebar, "Security" → "Network Access":**

1. Click **"Add IP Address"**
2. Paste: `0.0.0.0/0`
3. Click **"Confirm"**

> ⚠️ Ini untuk development saja. Di production, batasi ke server IP saja.

### ✅ Langkah 2e: Dapatkan Connection String

**Di sidebar, klik "Connect":**

1. Pilih **"Drivers"**
2. Pilih Node.js, versi 3.12+
3. **COPY** connection string
4. Harus seperti: `mongodb+srv://streamly_user:StrongPassword123!@cluster0.mongodb.net/streamly?retryWrites=true`

**Simpan di notepad!** ⬇️

---

## TAHAP 3: Setup Backend (3 menit)

### ✅ Langkah 3a: Edit Environment File

```powershell
# Buka PowerShell / CMD
cd d:\xampp\htdocs\streamly\backend

# Copy file template
copy .env.example .env

# Buka dengan Notepad
notepad .env
```

### ✅ Langkah 3b: Paste MongoDB URI

Di file `.env`, cari baris:

```
MONGODB_URI=mongodb+srv://streamly_user:password@cluster.mongodb.net/streamly?retryWrites=true
```

Ganti dengan connection string dari Langkah 2e:

```
MONGODB_URI=mongodb+srv://streamly_user:StrongPassword123!@cluster0.mongodb.net/streamly?retryWrites=true
```

**Save** (Ctrl+S), tutup Notepad

### ✅ Langkah 3c: Install & Jalankan Backend

**Di PowerShell yang sama:**

```powershell
# Install dependencies
npm install

# Jalankan server
npm run dev
```

**Tunggu sampai muncul:**

```
✅ Connected to MongoDB
✅ Server running on http://localhost:5000
```

**❌ JANGAN TUTUP TERMINAL INI!**

---

## TAHAP 4: Setup Frontend (3 menit)

### ✅ Langkah 4a: Buka Terminal BARU

1. Buka **PowerShell Baru** atau **CMD Baru**
2. Jangan tutup terminal Backend dari langkah sebelumnya!

### ✅ Langkah 4b: Setup Frontend

```powershell
# Navigate ke folder frontend
cd d:\xampp\htdocs\streamly\frontend

# Copy environment file
copy .env.local.example .env.local

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

**Tunggu sampai muncul:**

```
✅ Ready in 2.5s
✅ Local: http://localhost:3000
```

---

## TAHAP 5: Test di Browser (2 menit)

### ✅ Terminal Status

**Pastikan KEDUA terminal running:**

| Terminal 1           | Terminal 2            |
| -------------------- | --------------------- |
| ✅ Backend port 5000 | ✅ Frontend port 3000 |
| Running...           | Ready in 2.5s         |

### ✅ Buka Browser

1. Buka: http://localhost:3000
2. Klik **"Daftar"** (Register)
3. Input email & password:
   - Email: `test@streamly.com`
   - Password: `Test123456!`
4. Click **"Buat Akun"**
5. Redirect ke Login page
6. Input email & password yang sama
7. Click **"Masuk"**

### ✅ Jika Berhasil

✅ Muncul halaman **HOME** dengan daftar film!

---

## ❌ TROUBLESHOOTING

### Error: "Cannot connect to MongoDB"

```
✅ Solusi:
1. Check: Connection string di .env benar?
2. Check: IP 0.0.0.0/0 sudah di-whitelist?
3. Check: Internet connection aktif
4. Check: MongoDB cluster sudah ready
```

Restart npm run dev di terminal Backend.

### Error: "Port 5000 already in use"

```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill it (ganti PID hasil di atas)
taskkill /PID 12345 /F

# Atau gunakan port lain:
# Edit .env: PORT=5001
```

### Error: "npm: command not found"

```
✅ Solusi:
1. Restart PowerShell/CMD
2. Cek: node --version
3. Reinstall Node.js
```

### Frontend: "NEXT_PUBLIC_API_URL is missing"

```
✅ Solusi:
1. .env.local sudah dibuat?
2. Berisi: NEXT_PUBLIC_API_URL=http://localhost:5000
3. Restart: npm run dev
```

---

## 📝 Cheat Sheet - Commands Penting

```powershell
# Backend Commands
npm install           # Install dependencies
npm run dev           # Development mode (dengan auto-reload)
npm start             # Production mode
npm run seed          # Seed sample movies (optional)

# Frontend Commands
npm install           # Install dependencies
npm run dev           # Development server
npm run build         # Build untuk production
npm run lint          # Check untuk errors

# Database
# Connection: http://localhost:5000/api/health (test endpoint)
```

---

## 🎬 Sekarang Coba!

1. ✅ Browser: http://localhost:3000
2. ✅ Daftar akun baru
3. ✅ Login
4. ✅ Lihat daftar film
5. ✅ Klik film untuk detail
6. ✅ Tambah ke watchlist (heart icon)

---

## 📖 Next Steps

1. **Customize:** Edit UI di `frontend/styles/globals.css`
2. **API Testing:** Buka [Postman](https://www.postman.com/) dan test endpoints di `backend/API_DOCUMENTATION.md`
3. **Add Movies:** Masuk MongoDB Atlas dan tambah films via studio
4. **Deploy:** Ikuti `DEPLOYMENT_GUIDE.md` untuk production

---

**Questions?** Check `SETUP_GUIDE_WINDOWS.md` atau `DEVELOPMENT_NOTES.md`

**Happy Streaming! 🚀**
