# 🗄️ STREAMLY - Setup dengan MySQL (XAMPP)

## ✅ Status

- ✅ Node.js v24.12.0 (detected)
- ✅ MySQL XAMPP running (port 3306)
- ✅ Database `streamly` created
- ✅ Tables created (users, movies, watch_histories, watchlists)
- ✅ Sample data inserted (10 movies, 1 test user)
- ✅ Backend dependencies installed

---

## 📊 Database Info

| Komponen      | Detail                                         |
| ------------- | ---------------------------------------------- |
| Database      | `streamly`                                     |
| Host          | localhost (XAMPP)                              |
| Port          | 3306                                           |
| User          | root (tanpa password)                          |
| Tables        | 4 (users, movies, watch_histories, watchlists) |
| Sample Movies | 10                                             |
| Test User     | test@streamly.com / Test123456!                |

---

## 🚀 Jalankan App

### Terminal 1 - Backend

```powershell
cd d:\xampp\htdocs\streamly\backend
npm run dev
```

✅ Tunggu sampai: `Server running on http://localhost:5000`

### Terminal 2 - Frontend (Buka Terminal Baru)

```powershell
cd d:\xampp\htdocs\streamly\frontend
npm run dev
```

✅ Tunggu sampai: `Ready in 2.5s | Local: http://localhost:3000`

---

## 🎬 Test di Browser

1. Buka: **http://localhost:3000**
2. Klik **"Daftar"**
3. Buat akun baru atau gunakan test user:
   - Email: `test@streamly.com`
   - Password: `Test123456!`
4. Login
5. ✅ Lihat halaman **HOME** dengan 10 film sample

---

## 📝 Test User yang Tersedia

| Email             | Password    | Role |
| ----------------- | ----------- | ---- |
| test@streamly.com | Test123456! | free |

> Kamu bisa membuat akun baru via Register form

---

## 🛠️ Manage Database

### Di phpMyAdmin

1. Buka: **http://localhost/phpmyadmin**
2. Database: **streamly**
3. Lihat & edit data di tables

### Via Terminal MySQL

```powershell
# Access MySQL
C:\xampp\mysql\bin\mysql -u root

# Select database
use streamly;

# View tables
SHOW TABLES;

# View users
SELECT * FROM users;

# View movies
SELECT * FROM movies;
```

---

## 📁 File Penting

| File                           | Fungsi                              |
| ------------------------------ | ----------------------------------- |
| `.env`                         | MySQL connection settings           |
| `setup-mysql.sql`              | SQL script untuk create tables      |
| `setup-db.js`                  | Node.js script untuk setup database |
| `src/config/database-mysql.js` | MySQL connection config             |
| `src/utils/db-helper.js`       | Query helper                        |

---

## ❌ Troubleshooting

### Error: "Cannot connect to MySQL"

**Solusi:**

```powershell
# Check MySQL running
netstat -ano | findstr :3306

# If not running, start XAMPP MySQL
# Or restart computer
```

### Error: "Database already exists"

**Aman!** Script akan skip step jika database sudah ada.

### Error: "User 'root' denied access"

**Solusi:**

1. XAMPP default user adalah root dengan NO password
2. Check `.env`: `DB_PASSWORD=` (kosong)
3. Restart MySQL dari XAMPP Control Panel

### Frontend tidak connect ke Backend

**Solusi:**

1. Check `frontend/.env.local`: `NEXT_PUBLIC_API_URL=http://localhost:5000`
2. Pastikan backend running di port 5000
3. Restart frontend: `npm run dev`

---

## 🎯 Next Steps

1. ✅ Test login dengan test@streamly.com / Test123456!
2. 🎬 Explore fitur: Browse films, Watchlist, Profile
3. 🛠️ Customize database: Tambah film di MySQL
4. 📝 Baca [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md) untuk REST API

---

**MySQL Setup Complete! Siap jalankan app! 🚀**
