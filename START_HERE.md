# 📋 STREAMLY LOCAL SETUP - RINGKASAN SINGKAT

## ⚡ QUICK COMMANDS (Copy-Paste)

### Step 1: Setup Backend

```powershell
cd d:\xampp\htdocs\streamly\backend
copy .env.example .env
npm run dev
```

✅ Expected: "✅ Connected to MySQL database" & "Server running on http://localhost:5000"

---

### Step 2: Setup Frontend (Terminal Baru)

```powershell
cd d:\xampp\htdocs\streamly\frontend
copy .env.local.example .env.local
npm run dev
```

✅ Expected: "Ready in 2.5s | Local: http://localhost:3000"

---

### Step 3: Test di Browser

1. Buka: http://localhost:3000
2. Klik **"Daftar"** atau login langsung
3. Gunakan test account: `test@streamly.com` / `Test123456!`
4. Login
5. ✅ Lihat halaman HOME dengan 10 film

---

## 🎯 Yang Perlu Dipersiapan Sebelumnya

- ✅ Node.js 18+ installed ([Download](https://nodejs.org/))
- ✅ XAMPP running (MySQL port 3306)
- ✅ Database `streamly` sudah setup (via `npm run dev` di backend)

---

## 🗄️ Database Details

- **Type:** MySQL (XAMPP)
- **Database name:** streamly
- **How it's created:** run `npm run dev` in `backend` or execute `backend/setup-db.js` / `backend/setup-mysql.sql`
- **Test account:** `test@streamly.com` / `Test123456!`

---

## 📚 Dokumentasi Lengkap

- **Detail Setup:** [LOCAL_SETUP_WINDOWS.md](./LOCAL_SETUP_WINDOWS.md) ← Baca ini!
- **MySQL Setup:** [MYSQL_SETUP.md](./MYSQL_SETUP.md)
- **Detailed Setup:** [LOCAL_SETUP_WINDOWS.md](./LOCAL_SETUP_WINDOWS.md)
- **Troubleshooting:** [SETUP_GUIDE_WINDOWS.md](./SETUP_GUIDE_WINDOWS.md)
- **Deployment:** [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

**Database:** ✅ MySQL XAMPP (streamly)  
**Backend:** ✅ http://localhost:5000  
**Frontend:** ✅ http://localhost:3000

Siap jalankan! 🚀
