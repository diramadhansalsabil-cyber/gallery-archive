# Instalasi Gallery Archive

## 1. Clone / Siapkan Proyek

Pastikan struktur folder berisi `backend/` dan `frontend/`.

## 2. Database Neon PostgreSQL

1. Buat project di [Neon Console](https://console.neon.tech)
2. Buat database misalnya `gallery_archive`
3. Salin connection string / host, username, password
4. Pastikan SSL aktif (`sslmode=require`)

## 3. Backend Laravel

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Edit `.env`:

```env
APP_NAME="Gallery Archive"
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:5173

DB_CONNECTION=pgsql
DB_HOST=ep-xxxxxxxx.ap-southeast-1.aws.neon.tech
DB_PORT=5432
DB_DATABASE=gallery_archive
DB_USERNAME=neondb_owner
DB_PASSWORD=your_password
DB_SSLMODE=require
```

Atau gunakan `DB_URL` dari dashboard Neon:

```env
DB_URL=postgresql://neondb_owner:password@ep-xxxx.neon.tech/gallery_archive?sslmode=require
```

Jalankan migrasi & seeder:

```bash
php artisan migrate
php artisan db:seed
php artisan serve
```

API berjalan di `http://localhost:8000/api`.

### Akun Admin Default

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `admin123` |

**Ganti password segera di production.**

### Development tanpa Neon (SQLite)

```env
DB_CONNECTION=sqlite
# pastikan file database/database.sqlite ada
```

```bash
php artisan migrate --seed
```

## 4. Frontend React

```bash
cd frontend
npm install
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Gallery Archive
VITE_PUBLIC_URL=http://localhost:5173
```

```bash
npm run dev
```

Frontend: `http://localhost:5173`

## 5. Verifikasi

1. Buka `/` → Dashboard pengguna (tanpa login)
2. Buka `/admin/login` → login admin
3. Buat folder & link Google Drive
4. Generate QR Code di menu admin
5. Scan / buka URL publik → folder & link tampil

## Extensi PHP yang Dibutuhkan

- pdo_pgsql (untuk Neon)
- mbstring
- openssl
- tokenizer
- xml
- ctype
- json
- bcmath
