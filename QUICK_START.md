# ⚡ STREAMLY - Quick Start (10 Minutes)

## 🎯 Jalankan STREAMLY di Local Machine

### Prerequisites ✓

**Pastikan sudah installed:**

- Node.js 18+ → [Download](https://nodejs.org/)
- MongoDB Atlas account (FREE) → [Link](https://www.mongodb.com/cloud/atlas)

**Cek Node.js:**

```powershell
node --version    # v18.0.0 atau lebih tinggi
npm --version     # v9.0.0 atau lebih tinggi
```

---

## Step 1: Setup Database MongoDB (3 menit)

### 1.1 Buat Cluster MongoDB Atlas (Gratis)

1. Buka https://www.mongodb.com/cloud/atlas
2. Sign up / Login dengan account Anda
3. Click "Create" → "Build a Cluster"
4. Pilih:
   - Cloud Provider: **AWS**
   - Region: **ap-southeast-1** (Singapore - terdekat)
   - Cluster Tier: **M0 (FREE)**
5. Click "Create Cluster" (tunggu 2-3 menit)

### 1.2 Setup Authentication

1. Klik "Security" → "Database Access"
2. Click "Add New Database User"
3. Username: `streamly_user`
4. Password: `StrongPassword123!`
5. Click "Add User"

### 1.3 Whitelist IP Address

1. Klik "Security" → "Network Access"
2. Click "Add IP Address"
3. Paste: `0.0.0.0/0` (Allow semua IP - untuk development)
4. Click "Confirm"

### 1.4 Dapatkan Connection String

1. Click "Connect"
2. Select "Drivers"
3. Copy connection string (seperti: `mongodb+srv://streamly_user:password@cluster.mongodb.net/streamly?retryWrites=true`)
4. **Simpan** - dipakai di langkah selanjutnya

---

## Step 2: Setup Backend (2 menit)

### 2.1 Siapkan Environment Variables

```powershell
# Navigate ke folder backend
cd d:\xampp\htdocs\streamly\backend

# Copy .env.example ke .env
copy .env.example .env

# Buka .env dengan Notepad dan edit:
notepad .env
```

**File `.env` - Edit bagian ini:**

```
MONGODB_URI=mongodb+srv://streamly_user:StrongPassword123!@cluster.mongodb.net/streamly?retryWrites=true
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_REFRESH_SECRET=your_super_secret_refresh_key_change_this_12345
VIMEO_ACCESS_TOKEN=your_vimeo_api_token_here
PORT=5000
NODE_ENV=development
```

> **⚠️ PENTING:** Ganti `MONGODB_URI` dengan connection string dari Step 1.4

### 2.2 Install Dependencies & Run Backend

```powershell
# Terminal di: d:\xampp\htdocs\streamly\backend

npm install

# Jalankan backend
npm run dev
```

**Output yang diharapkan:**

```
✅ Connected to MongoDB
✅ Server running on http://localhost:5000
```

---

## Step 3: Setup Frontend (2 menit)

**Buka Terminal BARU (jangan tutup backend terminal)**

### 3.1 Setup Frontend Environment

```powershell
# Navigate ke folder frontend
cd d:\xampp\htdocs\streamly\frontend

# Copy environment file
copy .env.local.example .env.local

# Edit file (optional - defaults sudah benar)
notepad .env.local
```

**File `.env.local` - Defaults OK untuk local:**

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3.2 Install & Run Frontend

```powershell
# Terminal di: d:\xampp\htdocs\streamly\frontend

npm install

# Jalankan development server
npm run dev
```

**Output yang diharapkan:**

```
✅ Ready in 2.5s
✅ Local: http://localhost:3000
```

---

## Step 4: Akses STREAMLY (1 menit)

### 4.1 Buka di Browser

**Pastikan KEDUA terminal masih running:**

1. **Frontend:** http://localhost:3000
2. **Backend API:** http://localhost:5000

### 4.2 Test Registration & Login

1. Klik tombol **"Daftar"** di halaman awal
2. Input email & password:
   ```
   Email: test@streamly.com
   Password: Test123456!
   ```
3. Click **"Buat Akun"**
4. Redirect ke halaman **Login**
5. Input credentials yang sama
6. Click **"Masuk"**

✅ **Jika berhasil:** Muncul halaman **Home** dengan daftar film

### 4.3 Coba Fitur

- 🎬 **Browse Movies:** Klik film untuk melihat detail
- ❤️ **Watchlist:** Click tombol heart untuk simpan ke watchlist
- 🔍 **Filter Genre:** Klik tombol genre untuk filter
- 👤 **Profile:** Lihat watch history & settings

---

## 🔧 Troubleshooting

### ❌ Error: "Cannot connect to MongoDB"

**Solusi:**

```
1. Check: MONGODB_URI di .env sudah benar?
2. Check: IP whitelist di MongoDB Atlas (set ke 0.0.0.0/0)
3. Check: Database user sudah dibuat (streamly_user)
4. Check: Internet connection aktif
```

### ❌ Error: "port 5000/3000 already in use"

**Solusi:**

```powershell
# Cari process yang pakai port 5000
netstat -ano | findstr :5000

# Kill process (ganti PID dengan hasil di atas)
taskkill /PID <PID> /F

# Atau pakai port berbeda
# Backend: change PORT=5000 to PORT=5001 di .env
```

### ❌ Error: "NEXT_PUBLIC_API_URL not found"

**Solusi:**

```
1. Pastikan .env.local sudah dibuat
2. Pastikan berisi: NEXT_PUBLIC_API_URL=http://localhost:5000
3. Restart: npm run dev
```

### ❌ Error: "npm: command not found"

**Solusi:**

```
1. Download Node.js dari https://nodejs.org/
2. Install dengan default settings
3. Restart PowerShell/Terminal
4. Cek: node --version
```

---

## 📊 Expected Output

### Backend Terminal

```
✅ Connected to MongoDB
Server running on http://localhost:5000
```

### Frontend Terminal

```
✅ Ready in 2.5s
✅ Local: http://localhost:3000
```

### Browser

```
✅ Landing page dengan tombol "Daftar" & "Masuk"
✅ Bisa register akun baru
✅ Bisa login & lihat film
```

---

## 📝 Default Test Accounts

| Role    | Email                | Password     |
| ------- | -------------------- | ------------ |
| Free    | free@streamly.com    | Test123456!  |
| Premium | premium@streamly.com | Test123456!  |
| Admin   | admin@streamly.com   | Admin123456! |

> Akun ini bisa dibuat via Register form atau di seed.js

---

## 🚀 Next Steps

1. ✅ App running locally
2. 📚 Baca [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md) untuk REST API
3. 🎨 Customize UI di `frontend/styles/globals.css`
4. 🎬 Tambah film di MongoDB via [backend admin](./backend/API_DOCUMENTATION.md)
5. 📦 Deploy ke production (lihat [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md))

---

## 💡 Useful Commands

```powershell
# Backend
npm run dev        # Development dengan hot reload
npm start          # Production mode
npm run seed       # Seed sample movies ke database

# Frontend
npm run dev        # Development server
npm run build      # Build untuk production
npm run lint       # Check linting errors
```

---

**Happy Coding! 🎉**
