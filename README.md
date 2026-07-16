# Gallery Archive

Indeks tautan Google Drive untuk dokumentasi foto. Foto tetap di Drive; aplikasi hanya menyimpan folder & link.

## Deploy cepat (rekomendasi)

**Satu layanan = Frontend + Backend** via Docker → Railway atau Render + Neon.

```text
1. Buat database di Neon PostgreSQL
2. Push repo ke GitHub
3. Deploy di Railway / Render (pakai Dockerfile di root)
4. Isi env DB_* + APP_KEY + APP_URL
5. Buka URL → login admin / admin123
```

Panduan lengkap: **[DEPLOYMENT.md](DEPLOYMENT.md)**

Alternatif: Frontend di **Vercel**, Backend di Railway (juga dijelaskan di DEPLOYMENT.md).

---

## Menjalankan lokal

### Opsi A — Satu URL (seperti production)

```bash
cd frontend && npm install && cd ..
npm run build:app
cd backend
cp .env.example .env   # atau pakai sqlite
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

Buka http://127.0.0.1:8000

### Opsi B — Dev terpisah (hot reload)

```bash
# Terminal 1
cd backend && php artisan serve

# Terminal 2
cd frontend && npm install && npm run dev
```

- UI: http://127.0.0.1:5173  
- API: http://127.0.0.1:8000/api  

### Opsi C — Docker

```bash
docker compose up --build
```

---

## Akun admin default

| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `admin123` |

---

## Dokumentasi

- [Instalasi](INSTALLATION.md)
- [Deployment](DEPLOYMENT.md)
- [API](API.md)

## Stack

React 19 · Vite · Tailwind · Laravel 12 · Sanctum · Neon PostgreSQL
