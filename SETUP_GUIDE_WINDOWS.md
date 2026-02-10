# STREAMLY - Complete Setup Guide untuk Windows Users

## 📋 Prerequisites

Sebelum memulai, pastikan Anda sudah menginstall:

- **Node.js 18+** (download dari https://nodejs.org/)
- **Git** (download dari https://git-scm.com/)
- **MongoDB Atlas Account** (gratis di https://www.mongodb.com/cloud/atlas)
- **Text Editor/IDE**: VS Code recommended (https://code.visualstudio.com/)

Verifikasi instalasi:

```powershell
node --version
npm --version
git --version
```

---

## 🚀 Tahap 1: Setup Database (MongoDB Atlas)

### 1. Buat MongoDB Atlas Account

1. Kunjungi https://www.mongodb.com/cloud/atlas
2. Buat account gratis
3. Login dan buat project baru

### 2. Buat Database Cluster

1. Click "Build a Database"
2. Pilih FREE tier
3. Pilih region (pilih yang paling dekat dengan lokasi Anda)
4. Click "Create"

### 3. Konfigurasi Network & User

1. Di sidebar, klik "Network Access"
2. Click "Add IP Address"
3. Pilih "Allow access from anywhere" (untuk development)
4. Di sidebar, klik "Database Users"
5. Click "Create Database User"
   - Username: `streamly_user`
   - Password: (generate strong password, copy untuk nanti)
   - Click "Create User"

### 4. Dapatkan Connection String

1. Di sidebar, klik "Database"
2. Klik "Connect"
3. Pilih "Drivers"
4. Copy connection string (akan terlihat seperti):
   ```
   mongodb+srv://streamly_user:password@cluster0.xxxxx.mongodb.net/streamly?retryWrites=true&w=majority
   ```
5. Ganti `<password>` dengan password yang Anda buat tadi

---

## 🛠 Tahap 2: Setup Backend

### 1. Navigate ke Backend Folder

```powershell
cd d:\xampp\htdocs\streamly\backend
```

### 2. Install Dependencies

```powershell
npm install
```

### 3. Konfigurasi Environment Variables

1. Buka file `.env.example`
2. Salin isinya
3. Buat file baru bernama `.env` di folder yang sama
4. Paste isi `.env.example` ke `.env`
5. Edit `.env` dengan data Anda:

```
MONGODB_URI=mongodb+srv://streamly_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/streamly?retryWrites=true&w=majority
JWT_SECRET=your_secret_key_minimum_32_characters_long_12345678
JWT_REFRESH_SECRET=your_refresh_secret_key_minimum_32_characters_9876
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
PORT=5000
NODE_ENV=development
```

**Catatan**:

- Ganti `YOUR_PASSWORD` dengan password MongoDB yang Anda buat
- Ganti `cluster0.xxxxx.mongodb.net` dengan cluster address Anda
- `JWT_SECRET` harus minimal 32 karakter

### 4. Test Backend

```powershell
npm run dev
```

**Output yang diharapkan**:

```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
✅ STREAMLY Backend running on http://localhost:5000
📝 Environment: development
```

Jika ada error, periksa:

- MongoDB URI sudah benar?
- IP address sudah di-whitelist di MongoDB Atlas?
- Node.js sudah terinstall dengan benar?

---

## 🎨 Tahap 3: Setup Frontend

### 1. Navigate ke Frontend Folder (Terminal Baru)

```powershell
cd d:\xampp\htdocs\streamly\frontend
```

### 2. Install Dependencies

```powershell
npm install
```

### 3. Konfigurasi Environment Variables

1. Buka file `.env.local.example`
2. Buat file baru bernama `.env.local`
3. Edit dengan konten:

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=STREAMLY
```

### 4. Test Frontend

```powershell
npm run dev
```

**Output yang diharapkan**:

```
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local
```

---

## ✅ Test Complete Setup

### 1. Buka dua terminal PowerShell:

**Terminal 1 - Backend**:

```powershell
cd d:\xampp\htdocs\streamly\backend
npm run dev
```

**Terminal 2 - Frontend**:

```powershell
cd d:\xampp\htdocs\streamly\frontend
npm run dev
```

### 2. Buka Browser

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api/health (harus return `{"status":"OK",...}`)

### 3. Test Flow:

1. Klik "Register" atau "Get Started"
2. Buat akun dengan email & password
3. Harus redirect ke Home page
4. Jika berhasil register dan login, STREAMLY sudah berjalan! ✅

---

## 📚 Development Workflow

### Menjalankan Project Setiap Kali

**Terminal 1 - Backend**:

```powershell
cd d:\xampp\htdocs\streamly\backend
npm run dev
```

**Terminal 2 - Frontend**:

```powershell
cd d:\xampp\htdocs\streamly\frontend
npm run dev
```

### File-File Penting:

**Backend**:

- `backend/server.js` - Entry point
- `backend/src/app.js` - Express configuration
- `backend/.env` - Environment variables

**Frontend**:

- `frontend/app/page.js` - Landing page
- `frontend/app/home/page.js` - Movies list
- `frontend/.env.local` - Environment variables

### Hot Reload:

- Backend: Auto reload saat file diubah (menggunakan `nodemon`)
- Frontend: Auto reload saat file diubah (Next.js built-in)

---

## 🎬 Menambahkan Video ke Platform

### 1. Setup Vimeo Account

1. Buat akun di https://vimeo.com
2. Upload video private/unlisted
3. Dapatkan Vimeo Video ID

### 2. Add Video via Backend API

Gunakan **Postman** atau **curl**:

```powershell
$body = @{
    title = "My Film"
    description = "A beautiful film"
    genre = @("indie", "drama")
    duration = 3600
    releaseYear = 2024
    vimeoVideoId = "123456789"
    thumbnailUrl = "https://..."
    director = "Your Name"
    isPremium = $false
} | ConvertTo-Json

Invoke-RestMethod `
    -Uri "http://localhost:5000/api/movies" `
    -Method POST `
    -Body $body `
    -ContentType "application/json"
```

Atau gunakan Frontend Admin Panel (akan diimplementasikan nanti).

---

## 🚀 Deployment ke Production

### Deploy Backend (Render.com atau Heroku)

**Option 1: Render.com**

1. Push project ke GitHub
2. Login ke https://render.com
3. Click "New +" → "Web Service"
4. Pilih repository `streamly`
5. Setup environment variables
6. Deploy

**Option 2: Heroku (Deprecated tapi masih bisa)**

```powershell
heroku login
heroku create streamly-backend
git push heroku main
```

### Deploy Frontend (Vercel)

**Option 1: Vercel CLI**

```powershell
npm install -g vercel
cd frontend
vercel
```

**Option 2: GitHub Integration**

1. Push ke GitHub
2. Login ke https://vercel.com
3. Import repository
4. Auto-deploy setiap push

---

## 🐛 Troubleshooting

### Backend Error: "MongoDB Connection Error"

- ❌ Cek MONGODB_URI di `.env`
- ❌ Cek IP whitelist di MongoDB Atlas
- ✅ Pastikan password tidak mengandung special character yang perlu di-encode

### Frontend Error: "Cannot connect to backend"

- ❌ Cek backend running di `:5000`
- ❌ Cek NEXT_PUBLIC_API_BASE_URL di `.env.local`
- ✅ Periksa browser console (F12) untuk CORS errors

### Cannot run `npm run dev`

```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules dan package-lock.json
rm -r node_modules
rm package-lock.json

# Install ulang
npm install
```

---

## 📖 Dokumentasi Lebih Lanjut

- Backend API Docs: [API_DOCUMENTATION.md](../backend/API_DOCUMENTATION.md)
- Next.js: https://nextjs.org/docs
- Express: https://expressjs.com/
- MongoDB: https://docs.mongodb.com/
- Vimeo API: https://developer.vimeo.com/

---

## ✨ Tips & Tricks

1. **Gunakan VS Code extensions**:
   - REST Client (untuk testing API)
   - MongoDB for VS Code
   - Thunder Client

2. **Simpan tokens untuk testing**:
   - Copy accessToken dari login response
   - Gunakan di Postman: `Authorization: Bearer <token>`

3. **Monitor database**:
   - Buka MongoDB Atlas web console
   - Collections → streamly → browse data

4. **Debug frontend**:
   - Buka DevTools (F12)
   - Console tab untuk errors
   - Network tab untuk API calls

---

## 📝 Catatan Penting

- **JANGAN** commit `.env` file ke Git (sudah di `.gitignore`)
- **JANGAN** share credentials/secrets di public
- **SELALU** gunakan HTTPS di production
- **SELALU** validate user input di backend
- **SELALU** hash passwords (sudah diimplementasikan dengan bcryptjs)

---

## 🎉 Success!

Jika semuanya running dengan baik, Anda sudah punya aplikasi streaming profesional! 🎬

Untuk pertanyaan atau issues, check:

- GitHub Issues
- Backend logs (Terminal 1)
- Frontend console (DevTools)
- MongoDB Atlas monitoring

Happy streaming! 🚀
