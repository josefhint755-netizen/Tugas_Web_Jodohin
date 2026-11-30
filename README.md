# Jodohin

Aplikasi profil perkenalan dengan React/Vite, NestJS, Prisma, dan PostgreSQL.

## Menjalankan

1. Pastikan PostgreSQL aktif dan database `jodohin_db` tersedia.
2. Salin `backend/.env.example` ke `backend/.env`, lalu isi `DATABASE_URL` dan `JWT_SECRET` (acak, minimal 32 karakter).
3. Di `backend/`: `npm install`, `npx prisma migrate deploy`, `npx prisma generate`, `npm run start:dev`.
4. Di folder utama: `npm install`, `npm run dev`, lalu buka `http://localhost:5173`.

## API

- `POST /auth/register` — `{ "email": "nama@email.com", "password": "minimal8karakter" }`
- `POST /auth/login` — mengembalikan `accessToken` JWT
- `GET /profil`, `POST /profil`, `GET /profil/:id`, `PATCH /profil/:id`, `DELETE /profil/:id` — seluruh endpoint profil perlu header `Authorization: Bearer <token>`.

## Keamanan

- Password disimpan sebagai hash bcrypt dengan cost 12, tidak pernah plaintext.
- Guard memverifikasi tanda tangan dan masa berlaku JWT; operasi profil hanya dapat mengakses profil milik user tersebut.
- Helmet memasang security headers. Percobaan login dibatasi maksimal 10 kali per IP setiap 15 menit.
- Mitigasi SQL injection: akses database memakai query Prisma terparameterisasi dan DTO memvalidasi input; tidak ada SQL yang dirangkai dari input pengguna.
- Mitigasi XSS: React merender input profil sebagai teks biasa, bukan HTML; data pengguna tidak dimasukkan melalui `dangerouslySetInnerHTML`.
- Token contoh disimpan di localStorage. Untuk deployment, gunakan HTTPS serta strategi token yang mempertimbangkan risiko XSS.
