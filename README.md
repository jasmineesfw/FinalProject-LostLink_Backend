# LostLink Backend

REST API untuk aplikasi **LostLink**, yaitu sistem informasi berbasis web yang membantu warga sekolah dalam melaporkan, mencari, dan mengelola barang hilang maupun barang temuan di lingkungan sekolah.

Backend ini dibangun menggunakan NestJS dan TypeScript dengan database PostgreSQL.

## 1. Deskripsi Aplikasi

LostLink merupakan aplikasi digital lost and found yang dirancang untuk mempermudah proses pencarian dan pengembalian barang hilang di lingkungan sekolah.

Melalui aplikasi ini, siswa dapat melaporkan barang yang hilang atau ditemukan, melihat daftar laporan, serta mengajukan klaim kepemilikan barang. Guru atau petugas sekolah dapat mengelola laporan dan memverifikasi klaim, sedangkan admin memiliki akses untuk mengelola sistem.

## 2. Tujuan

Tujuan pengembangan LostLink adalah:

- Mempermudah siswa dalam melaporkan barang hilang maupun barang temuan.
- Mempercepat proses pencarian barang di lingkungan sekolah.
- Mempermudah proses klaim dan pengembalian barang.
- Membantu petugas sekolah dalam mengelola data barang hilang dan ditemukan.
- Mengurangi risiko barang hilang tidak ditemukan kembali.

## 3. Fitur Utama

### Authentication
- Registrasi akun siswa.
- Login menggunakan email dan password.
- Password disimpan dalam bentuk hash menggunakan bcrypt.
- Autentikasi menggunakan JSON Web Token (JWT).
- Melihat informasi pengguna yang sedang login.

### Users
- Menyimpan informasi pengguna.
- Mendukung tiga jenis role: Student, Staff, dan Admin.

### Categories
- Menambahkan kategori barang.
- Melihat seluruh kategori.
- Melihat kategori berdasarkan ID.
- Mengubah kategori.
- Menghapus kategori.
- Mencegah duplikasi nama kategori.

### Reports
- Membuat laporan barang hilang atau ditemukan.
- Melihat seluruh laporan.
- Melihat detail laporan berdasarkan ID.
- Mengubah laporan.
- Menghapus laporan.
- Mengatur status laporan melalui akses Staff dan Admin.

### Claims
- Mengajukan klaim kepemilikan barang.
- Melihat daftar klaim.
- Melihat detail klaim.
- Menyetujui klaim.
- Menolak klaim.
- Memperbarui status barang setelah dikembalikan.

## 4. Hak Akses Pengguna

LostLink memiliki tiga jenis role:

| Role | Hak Akses |
|---|---|
| Student | Registrasi, login, membuat laporan, mengelola laporan milik sendiri, dan mengajukan klaim |
| Staff | Login, melihat laporan dan klaim, mengelola laporan, serta memverifikasi klaim |
| Admin | Login, mengelola laporan, kategori, dan klaim |

## 5. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| NestJS | Framework backend |
| TypeScript | Bahasa pemrograman |
| PostgreSQL | Database |
| TypeORM | ORM untuk mengelola database |
| JWT | Autentikasi pengguna |
| Passport | Strategi autentikasi |
| Bcrypt | Hashing password |
| Class Validator | Validasi data |
| Swagger | Dokumentasi dan pengujian API |

## 6. Struktur Folder

```text
lostlink-backend/
│
├── src/
│   ├── auth/
│   │   ├── decorators/
│   │   ├── dto/
│   │   ├── guards/
│   │   ├── strategies/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   │
│   ├── users/
│   │   ├── entities/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   │
│   ├── categories/
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── categories.controller.ts
│   │   ├── categories.service.ts
│   │   └── categories.module.ts
│   │
│   ├── reports/
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── reports.controller.ts
│   │   ├── reports.service.ts
│   │   └── reports.module.ts
│   │
│   ├── claims/
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── claims.controller.ts
│   │   ├── claims.service.ts
│   │   └── claims.module.ts
│   │
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
│
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 7. Cara Menjalankan Project

### A. Persyaratan

Pastikan sudah menginstal:
- Node.js
- npm
- PostgreSQL atau akun database Supabase

### B. Clone Repository

```bash
git clone <repository-url>
```

Masuk ke folder project:

```bash
cd lostlink-backend
```

### C. Install Dependencies

```bash
npm install
```

### D. Konfigurasi Environment

Buat file `.env` di folder utama project.

Isi konfigurasi sesuai database yang digunakan:

```env
PORT=3000

DB_HOST=your-database-host
DB_PORT=5432
DB_USERNAME=your-database-username
DB_PASSWORD=your-database-password
DB_DATABASE=your-database-name

JWT_SECRET=your-secret-key
```

Sesuaikan seluruh konfigurasi database dengan informasi koneksi PostgreSQL milikmu.

Jangan membagikan file `.env` atau mengunggahnya ke repository publik.

### E. Menjalankan Project

Jalankan server dalam mode development:

```bash
npm run start:dev
```

Jika berhasil, server akan berjalan pada:

```text
http://localhost:3000
```

### F. Membuka Dokumentasi API

LostLink menggunakan Swagger untuk dokumentasi dan pengujian endpoint.

Buka browser dan akses:

```text
http://localhost:3000/api
```

Melalui Swagger, pengguna dapat melihat daftar endpoint, mengirim request, dan menguji respons API.

Untuk endpoint yang membutuhkan autentikasi, gunakan access token JWT melalui tombol **Authorize**.

## 8. Alur Penggunaan Aplikasi

1. Siswa melakukan registrasi akun.
2. Siswa login untuk mendapatkan access token.
3. Siswa melihat kategori barang yang tersedia.
4. Siswa membuat laporan barang hilang atau ditemukan.
5. Siswa lain dapat melihat laporan dan mengajukan klaim.
6. Staff atau Admin memeriksa dan menyetujui atau menolak klaim.
7. Setelah barang diserahkan, Staff atau Admin memperbarui status pengembalian barang.

## 9. Keamanan API

Beberapa mekanisme keamanan yang diterapkan:

- Password pengguna menggunakan bcrypt hashing.
- JWT digunakan untuk melindungi endpoint.
- Role-based access control (RBAC) membatasi akses berdasarkan role pengguna.
- DTO dan ValidationPipe digunakan untuk memvalidasi input.
- Pengecekan kepemilikan laporan untuk membatasi perubahan data oleh siswa.
- Pengecekan status laporan dan klaim untuk mencegah proses yang tidak sesuai.

## 10. Developer

**Project:** LostLink
**Type:** Backend REST API  
**Framework:** NestJS  
**Language:** TypeScript  
**Database:** PostgreSQL

---

*LostLink — Making Lost Things Found Again.*
