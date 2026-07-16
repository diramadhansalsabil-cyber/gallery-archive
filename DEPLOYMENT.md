# Deployment — Gallery Archive

Ada **2 cara deploy**. Pilih yang paling mudah untuk Anda.

---

## Cara 1 (Paling Mudah): Satu layanan untuk semua

Frontend + Backend digabung dalam **satu Docker image**.  
Cukup deploy ke **Railway** atau **Render**. Database tetap di **Neon**.

```
Pengguna → Railway/Render (Laravel + React)
                ↓
         Neon PostgreSQL
```

### Persiapan Neon (5 menit)

1. Buat project di https://console.neon.tech  
2. Salin host, database, username, password  
3. Pastikan SSL: `require`

### A. Deploy ke Railway

1. Push repo ini ke GitHub
2. https://railway.app → **New Project** → **Deploy from GitHub**
3. Pilih repo Gallery Archive (root, bukan subfolder)
4. Railway otomatis memakai `Dockerfile`
5. Tambahkan Variables:

| Variable | Contoh |
|----------|--------|
| `APP_NAME` | `Gallery Archive` |
| `APP_ENV` | `production` |
| `APP_DEBUG` | `false` |
| `APP_KEY` | generate: `php artisan key:generate --show` |
| `APP_URL` | `https://xxx.up.railway.app` (isi setelah dapat domain) |
| `FRONTEND_URL` | sama dengan `APP_URL` |
| `DB_CONNECTION` | `pgsql` |
| `DB_HOST` | `ep-xxxx.neon.tech` |
| `DB_PORT` | `5432` |
| `DB_DATABASE` | `gallery_archive` |
| `DB_USERNAME` | `neondb_owner` |
| `DB_PASSWORD` | `****` |
| `DB_SSLMODE` | `require` |
| `RUN_SEEDER` | `true` (sekali saja, lalu ubah ke `false`) |
| `LOG_CHANNEL` | `stderr` |
| `CACHE_STORE` | `database` |
| `SESSION_DRIVER` | `database` |

6. Deploy selesai → buka URL Railway  
7. Login admin: `admin` / `admin123` → **ganti password segera**

### B. Deploy ke Render

1. Push repo ke GitHub  
2. https://dashboard.render.com → **New** → **Blueprint**  
3. Pilih repo (file `render.yaml` terdeteksi)  
4. Isi `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`  
5. Deploy  

Atau manual: **New Web Service** → Docker → root Dockerfile.

### C. Deploy lokal dengan Docker

```bash
# Isi backend/.env dengan Neon (atau sqlite)
docker compose up --build
```

Buka http://localhost:8000

### D. Build unified tanpa Docker (VPS)

```bash
npm install --prefix frontend
npm run build:app
cd backend && composer install --no-dev --optimize-autoloader
php artisan migrate --seed --force
php artisan serve --host=0.0.0.0 --port=8000
```

Atau point Nginx ke `backend/public`.

---

## Cara 2: Frontend Vercel + Backend Railway (terpisah)

Cocok jika ingin CDN Vercel untuk UI.

```
Frontend → Vercel
Backend  → Railway / Render
Database → Neon
```

### Backend (Railway/Render)

Deploy folder `backend` **atau** tetap pakai Dockerfile root lalu set env API-only.  
Lebih sederhana: deploy Docker all-in-one (Cara 1) dan skip Vercel.

Jika backend saja (tanpa SPA di Laravel):

```env
APP_URL=https://api-anda.up.railway.app
FRONTEND_URL=https://gallery-archive.vercel.app
DB_*=... (Neon)
```

### Frontend (Vercel)

1. https://vercel.com → Import repo  
2. **Root Directory:** `frontend`  
3. Framework: Vite  
4. Build: `npm run build`  
5. Output: `dist`  
6. Environment Variables:

```env
VITE_API_URL=https://api-anda.up.railway.app/api
VITE_APP_NAME=Gallery Archive
VITE_PUBLIC_URL=https://gallery-archive.vercel.app
```

7. Deploy  

File `frontend/vercel.json` sudah mengatur SPA routing.

---

## Environment cheatsheet

### Unified (satu URL)

```env
APP_URL=https://gallery-archive.onrender.com
FRONTEND_URL=https://gallery-archive.onrender.com
VITE_API_URL=/api          # di-set otomatis saat Docker build
```

### Decoupled

```env
# Backend
APP_URL=https://api.xxx.com
FRONTEND_URL=https://app.vercel.app

# Frontend (Vercel)
VITE_API_URL=https://api.xxx.com/api
VITE_PUBLIC_URL=https://app.vercel.app
```

---

## Setelah deploy

1. Buka `/` → dashboard publik  
2. Buka `/admin/login` → `admin` / `admin123`  
3. Generate QR Code  
4. Set `RUN_SEEDER=false` agar seeder tidak jalan tiap restart  
5. Ganti password admin  

---

## Update aplikasi

```bash
git push
```

Railway / Render / Vercel akan rebuild otomatis.  
Jika ada migration baru, entrypoint Docker sudah menjalankan `php artisan migrate --force`.

---

## Troubleshooting

| Masalah | Solusi |
|---------|--------|
| 503 / "Frontend not built" | Jalankan `npm run build:app` atau pastikan Docker build sukses |
| DB connection refused | Cek Neon host + `DB_SSLMODE=require` |
| CORS error (mode Vercel) | Samakan `FRONTEND_URL` dengan domain Vercel |
| Halaman putih di Vercel | Pastikan Root Directory = `frontend` |
| Port error di Railway | Dockerfile sudah memakai `$PORT` |
