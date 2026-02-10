# ✅ STREAMLY - Setup Complete!

**Backend Status:** ✅ Running with MySQL  
**Frontend Status:** ✅ Ready to start  
**Database:** ✅ MySQL XAMPP (streamly)  
**Sample Data:** ✅ 10 movies + 1 test user

---

## 🚀 Quick Start - Jalankan Sekarang!

### Terminal 1 - Backend (sudah running)

Backend sudah berjalan di background. Jika berhenti, jalankan:

```powershell
cd d:\xampp\htdocs\streamly\backend
npm run dev
```

✅ Tunggu: `✅ Connected to MySQL database`

### Terminal 2 - Frontend (Buka Terminal Baru)

```powershell
cd d:\xampp\htdocs\streamly\frontend
npm run dev
```

✅ Tunggu: `✅ Local: http://localhost:3000`

---

## 🎬 Test di Browser

1. **Buka:** http://localhost:3000
2. **Klik:** "Daftar" atau langsung login
3. **Gunakan Test User:**
   - Email: `test@streamly.com`
   - Password: `Test123456!`
4. **Berhasil?** ✅ Halaman HOME dengan 10 film muncul!

---

## 📊 Struktur Database

| Table             | Purpose                        |
| ----------------- | ------------------------------ |
| `users`           | User accounts & authentication |
| `movies`          | Film metadata & info           |
| `watch_histories` | Video progress tracking        |
| `watchlists`      | Favorited movies               |

---

## 🔌 API Endpoints

| Method | Endpoint                | Purpose               |
| ------ | ----------------------- | --------------------- |
| POST   | `/api/auth/register`    | Daftar akun baru      |
| POST   | `/api/auth/login`       | Login                 |
| GET    | `/api/movies`           | Semua film            |
| GET    | `/api/movies/trending`  | Film trending         |
| GET    | `/api/movies/top-rated` | Film rating tertinggi |
| GET    | `/api/movies/genres`    | Daftar genre          |
| GET    | `/api/movies/:id`       | Detail film           |

---

## 📝 Test Accounts

| Email             | Password    | Role |
| ----------------- | ----------- | ---- |
| test@streamly.com | Test123456! | free |

> Bisa buat akun baru via form Register

---

## 🛠️ Manage Database

### Via phpMyAdmin

```
http://localhost/phpmyadmin
Username: root
Password: (kosong)
Database: streamly
```

### Via MySQL CLI

```powershell
C:\xampp\mysql\bin\mysql -u root
use streamly;
SHOW TABLES;
SELECT * FROM movies;
```

---

## 📁 Project Structure

```
streamly/
├── backend/
│   ├── src/
│   │   ├── controllers/    (authController, movieController)
│   │   ├── routes/         (authRoutes, movieRoutes)
│   │   ├── middlewares/    (authMiddleware)
│   │   ├── config/         (database-mysql.js)
│   │   ├── utils/          (tokenUtils, db-helper)
│   │   └── app.js          (Express setup)
│   ├── server.js           (Entry point)
│   ├── setup-db.js         (Database setup script)
│   └── package.json
│
├── frontend/
│   ├── app/                (Next.js pages)
│   ├── components/         (React components)
│   ├── store/              (Zustand state)
│   ├── services/           (API calls)
│   └── styles/             (CSS)
│
└── docs/
    ├── MYSQL_SETUP.md      ← Setup guide
    ├── START_HERE.md       ← Quick reference
    ├── LOCAL_SETUP_WINDOWS.md
    └── DEPLOYMENT_GUIDE.md
```

---

## ❌ Troubleshooting

### Backend tidak start

```powershell
# Cek MySQL running
netstat -ano | findstr :3306

# Cek .env file
cd backend && type .env
```

### Frontend tidak connect

```
Check: .env.local di frontend
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Login gagal

```
1. Check database di phpMyAdmin
2. Pastikan user test@streamly.com exists
3. Restart backend: Ctrl+C lalu npm run dev
```

---

## 📖 Documentation

| File                                               | Untuk               |
| -------------------------------------------------- | ------------------- |
| [MYSQL_SETUP.md](./MYSQL_SETUP.md)                 | Setup MySQL lengkap |
| [START_HERE.md](./START_HERE.md)                   | Quick reference     |
| [LOCAL_SETUP_WINDOWS.md](./LOCAL_SETUP_WINDOWS.md) | Step-by-step guide  |
| [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)       | Production deploy   |

---

## ✨ Next Steps

1. ✅ Test login
2. ✅ Explore fitur (Browse films, Watchlist)
3. 📝 Tambah film via phpMyAdmin
4. 🎨 Customize UI di frontend
5. 📦 Deploy ke production

---

## 🎉 Ready to Go!

**Backend:** http://localhost:5000  
**Frontend:** http://localhost:3000  
**phpMyAdmin:** http://localhost/phpmyadmin

Happy Streaming! 🚀
