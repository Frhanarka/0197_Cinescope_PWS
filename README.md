# CineScope PWS — REST API + Swagger

Project backend CineScope menggunakan Node.js, Express.js, dan PostgreSQL untuk menyediakan REST API aplikasi informasi film. Project ini dilengkapi autentikasi JWT, pengelolaan data film dan genre, serta integrasi The Movie Database (TMDB).

## Menjalankan di Lokal

1. Clone repository dan buka folder `Cinescope-PWS` di VS Code.
2. Jalankan instalasi dependency:

   ```bash
   npm ci
   ```

   Atau gunakan `npm install`.

3. Salin `.env.example` menjadi `.env`.
4. Isi konfigurasi database PostgreSQL, JWT, dan TMDB sesuai kebutuhan. Jangan membagikan credential database maupun secret JWT.
5. Pastikan database PostgreSQL sudah tersedia dan memiliki tabel serta data yang diperlukan.
6. Jalankan backend dalam mode development:

   ```bash
   npm run dev
   ```

   Atau jalankan mode normal:

   ```bash
   npm start
   ```

7. Buka dokumentasi Swagger UI:

   http://localhost:3000/api-docs/

   JSON OpenAPI tersedia di:

   http://localhost:3000/api-docs/swagger.json

## Teknologi yang Digunakan

- Node.js
- Express.js
- PostgreSQL
- Supabase sebagai layanan database cloud
- pg (node-postgres) untuk koneksi database
- JSON Web Token (JWT) untuk autentikasi
- bcryptjs untuk hashing password
- Swagger UI Express dan Swagger JSDoc untuk dokumentasi API
- TMDB API untuk pencarian dan impor data film

## Pengujian melalui Swagger UI

1. Buka halaman Swagger UI.
2. Cari endpoint autentikasi pada bagian Auth.
3. Gunakan endpoint login (`POST /auth/login`) dengan email dan password akun yang sudah terdaftar.
4. Salin nilai `accessToken` dari response login.
5. Klik tombol **Authorize** pada Swagger UI.
6. Masukkan access token saja, tanpa awalan `Bearer `, kemudian klik **Authorize**.
7. Setelah autentikasi berhasil, lakukan pengujian endpoint yang membutuhkan JWT.

### Pengujian Movies

Endpoint Movies digunakan untuk mengelola data film.

Operasi yang tersedia:

- **Create:** Menambahkan data film baru.
- **Read:** Menampilkan daftar film dan detail film.
- **Update:** Memperbarui data film.
- **Delete:** Menghapus data film.
- **Search:** Mencari film berdasarkan kata kunci.

Contoh pencarian film:

```http
GET /api/movies?search=Inception
```

Pengujian Create, Read, Update, Delete, dan Search telah dilakukan melalui Swagger UI pada backend lokal.

### Pengujian Genres

Endpoint Genres digunakan untuk memperoleh data genre film.

Operasi yang telah diuji:

- **Read:** Menampilkan daftar genre film.

### Pengujian TMDB

Endpoint TMDB digunakan untuk berkomunikasi dengan The Movie Database.

Endpoint yang tersedia:

- `GET /api/tmdb/search` — Mencari film melalui TMDB.
- `GET /api/tmdb/popular` — Mendapatkan daftar film populer dari TMDB.
- `POST /api/tmdb/import` — Mengimpor data film dari TMDB ke database CineScope.

## Deployment Vercel

Backend CineScope PWS telah di-deploy menggunakan Vercel dan menggunakan Supabase sebagai database PostgreSQL cloud.

Repository GitHub:

https://github.com/Frhanarka/0197_Cinescope_PWS

URL deployment:

https://0197-cinescope-pws.vercel.app

Dokumentasi Swagger online:

https://0197-cinescope-pws.vercel.app/api-docs/

Health check:

https://0197-cinescope-pws.vercel.app/api/health

### Environment Variables

Konfigurasi berikut perlu ditambahkan pada Environment Variables di Vercel:

| Variable | Keterangan |
|---|---|
| `DATABASE_URL` | Connection string PostgreSQL Supabase |
| `DB_SSL` | Konfigurasi SSL database (`true`) |
| `JWT_ACCESS_SECRET` | Secret untuk access token |
| `JWT_REFRESH_SECRET` | Secret untuk refresh token |
| `ACCESS_TOKEN_EXPIRES` | Masa berlaku access token |
| `REFRESH_TOKEN_EXPIRES` | Masa berlaku refresh token |
| `TMDB_API_KEY` | API key TMDB |

Nilai credential disimpan melalui environment variables dan tidak dimasukkan ke repository.

Setelah melakukan perubahan kode, lakukan commit dan push ke GitHub agar Vercel dapat melakukan deployment ulang.

## Struktur Project

```text
Cinescope-PWS/
├── db/
├── public/
│   └── api-docs/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── docs/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── vercel.json
```

# Fitur Backend

1. **Authentication** — Autentikasi pengguna menggunakan JWT dan hashing password.
2. **Movies Management** — Pengelolaan data film meliputi Create, Read, Update, Delete, dan Search.
3. **Genres** — Pengambilan data genre film.
4. **TMDB Integration** — Pencarian film populer dan impor data film dari TMDB.
5. **API Documentation** — Dokumentasi endpoint REST API menggunakan Swagger UI.

# Catatan

- API menggunakan format pertukaran data JSON.
- Endpoint tertentu membutuhkan autentikasi JWT.
- Pengelolaan film memiliki pembatasan hak akses berdasarkan role.
- Data utama film dan genre disimpan dalam database PostgreSQL.
- TMDB digunakan sebagai sumber data eksternal untuk pencarian dan impor film.
- Swagger digunakan untuk dokumentasi serta pengujian endpoint API.
