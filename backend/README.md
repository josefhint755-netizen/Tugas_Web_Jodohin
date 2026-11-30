
# Jodohin Backend

Jodohin adalah aplikasi profil perkenalan. Frontend React/Vite terhubung ke API NestJS dan PostgreSQL melalui Prisma.

## Teknologi
- NestJS
- TypeScript
- Node.js
- PostgreSQL + Prisma
- React + Vite
- JWT, bcrypt, Helmet

## Fitur
- Menampilkan seluruh profil
- Menampilkan detail profil berdasarkan ID
- Menambahkan profil baru
- Mengubah data profil
- Menghapus profil
- Registrasi dan login JWT
- Profil bersifat privat dan hanya dapat dikelola pemiliknya

## Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | /profil | Menampilkan semua profil |
| GET | /profil/:id | Menampilkan detail profil |
| POST | /profil | Menambahkan profil |
| PATCH | /profil/:id | Mengubah profil |
| DELETE | /profil/:id | Menghapus profil |
| POST | /auth/register | Daftar dengan email dan password |
| POST | /auth/login | Masuk dan menerima access token |

Semua endpoint `/profil` memerlukan header `Authorization: Bearer <token>`.

## Menjalankan aplikasi

1. Pastikan PostgreSQL aktif dan database `jodohin_db` tersedia. Atur `DATABASE_URL` pada `backend/.env`.
2. Atur `JWT_SECRET` pada `backend/.env` menjadi rahasia acak minimal 32 karakter (jangan commit rahasia).
3. Dari folder `backend`: `npm install`, `npx prisma migrate deploy`, `npx prisma generate`, lalu `npm run start:dev`.
4. Dari folder utama: `npm install`, lalu `npm run dev` dan buka `http://localhost:5173`.

## Keamanan

- Password di-hash dengan bcryptjs (kompatibel format bcrypt) cost 12; password tidak pernah dikirim kembali dari API.
- JWT bertanda tangan HS256 berlaku satu jam. Guard memvalidasi token untuk seluruh operasi profil; data profil dibatasi berdasarkan ID pemilik.
- Helmet mengatur security headers. Login dibatasi 10 percobaan per alamat IP setiap 15 menit.
- Mitigasi SQL injection: query Prisma menggunakan operasi terparameterisasi (`findUnique`, `create`, `update`, dan `delete`), bukan merangkai input pengguna menjadi SQL mentah. Validasi DTO hanya menerima field dan format yang diizinkan.
- Mitigasi XSS dasar: antarmuka React merender teks profil sebagai teks, bukan HTML mentah; jangan menambahkan `dangerouslySetInnerHTML` untuk data pengguna.
- JWT disimpan di localStorage untuk contoh praktikum; untuk deployment perlu HTTPS dan strategi penyimpanan token yang lebih tahan terhadap XSS.

## Cara Menjalankan

1. Install dependencies: `npm install`
2. Jalankan backend: `npm run start:dev`
3. Backend berjalan di `http://localhost:3000`

## Informasi Project

Backend ini merupakan bagian dari pengembangan aplikasi Jodohin.

## Dokumentasi
<img width="635" height="846" alt="Screenshot 2026-11-15 150233" src="https://github.com/user-attachments/assets/5eb20f5d-cc76-49c9-a403-8728b3d73daa" />

<img width="655" height="713" alt="Screenshot 2026-11-15 150340" src="https://github.com/user-attachments/assets/ca5ab1c0-96c2-4d3d-a41d-9ecd9f377dd5" />

<img width="651" height="717" alt="Screenshot 2026-11-15 150442" src="https://github.com/user-attachments/assets/73e537a1-abb8-49c9-b8e2-fa85117bad91" />

<img width="656" height="737" alt="Screenshot 2026-11-15 150521" src="https://github.com/user-attachments/assets/a84c6392-0dfb-4ff4-a0cd-af34e8bf99ea" />

<img width="653" height="715" alt="Screenshot 2026-11-15 151027" src="https://github.com/user-attachments/assets/63cd3360-240a-48eb-b415-33f6e307624f" />

<img width="650" height="646" alt="Screenshot 2026-11-15 151115" src="https://github.com/user-attachments/assets/4368615f-9c2d-4478-8242-c05808bdda5d" />






