# Backend — Gallery Archive API

Laravel 12 REST API dengan Sanctum, Service Layer, dan Repository Pattern.

## Menjalankan

```bash
composer install
cp .env.example .env
php artisan key:generate
# Konfigurasi Neon PostgreSQL di .env
php artisan migrate --seed
php artisan serve
```

## Struktur

```
app/
  Http/Controllers/Api/
  Http/Requests/
  Http/Resources/
  Models/
  Repositories/Contracts/
  Repositories/Eloquent/
  Services/
```

Lihat dokumentasi root: `../API.md`, `../DEPLOYMENT.md`.
