# API Documentation — Gallery Archive

Base URL: `{APP_URL}/api`  
Contoh lokal: `http://localhost:8000/api`

Autentikasi admin: Bearer Token (Laravel Sanctum)

```
Authorization: Bearer {token}
```

---

## Auth

### POST `/login`

Login admin.

**Body**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response 200**
```json
{
  "message": "Login berhasil.",
  "data": {
    "admin": { "id": 1, "username": "admin" },
    "token": "1|xxxx",
    "token_type": "Bearer"
  }
}
```

### POST `/logout` (auth)

### GET `/me` (auth)

---

## Dashboard Admin

### GET `/dashboard` (auth)

```json
{
  "data": {
    "total_folders": 3,
    "total_links": 8
  }
}
```

---

## Folders (auth)

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/folders` | List folder (paginated) |
| POST | `/folders` | Buat folder |
| GET | `/folders/{id}` | Detail + links |
| PUT | `/folders/{id}` | Update folder |
| DELETE | `/folders/{id}` | Hapus folder |
| GET | `/folders/{id}/links` | List link di folder |

**Body create/update**
```json
{
  "nama_folder": "Dokumentasi Acara",
  "deskripsi": "Opsional"
}
```

Validasi: `nama_folder` wajib.

---

## Links (auth)

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/links` | List link (`?folder_id=` opsional) |
| POST | `/links` | Tambah link |
| GET | `/links/{id}` | Detail |
| PUT | `/links/{id}` | Update |
| DELETE | `/links/{id}` | Hapus |

**Body create/update**
```json
{
  "folder_id": 1,
  "nama_link": "Foto Hari Pertama",
  "url_drive": "https://drive.google.com/drive/folders/xxxx"
}
```

Validasi:
- `nama_link` wajib
- `url_drive` wajib, harus `https://drive.google.com/...`

---

## Search (auth)

### GET `/search?q=acara`

```json
{
  "data": {
    "query": "acara",
    "folders": [],
    "links": []
  }
}
```

---

## Public (tanpa auth)

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/public/dashboard` | Statistik + daftar folder |
| GET | `/public/folders` | Semua folder |
| GET | `/public/folders/{id}` | Detail folder + links |
| GET | `/public/search?q=` | Cari folder & link |

Pengguna publik **hanya read-only**.

---

## Error Format

**422 Validation**
```json
{
  "message": "Validasi gagal.",
  "errors": {
    "nama_folder": ["Nama folder tidak boleh kosong."]
  }
}
```

**401 Unauthorized**
```json
{
  "message": "Unauthenticated."
}
```

**404**
```json
{
  "message": "Folder tidak ditemukan."
}
```
