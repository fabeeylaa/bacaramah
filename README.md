# Baca Ramah

**Coba langsung: https://bacaramah.vercel.app**

Aplikasi web yang mengubah teks apa pun (tempel teks, PDF, atau DOCX) menjadi tampilan baca yang bisa disesuaikan dengan kenyamanan tiap pembaca. Dibuat untuk siswa dan mahasiswa yang kesulitan membaca, termasuk pembaca dengan disleksia dan literasi rendah.

> Baca Ramah adalah alat bantu kenyamanan dan aksesibilitas, **bukan alat terapi atau diagnosis**. Studi tentang font khusus disleksia (misalnya OpenDyslexic) tidak menemukan peningkatan kecepatan atau akurasi membaca yang konsisten, jadi font khusus hanya salah satu pilihan, bukan klaim medis.

## Daftar isi

- [Masalah yang dijawab](#masalah-yang-dijawab)
- [Fitur](#fitur)
- [Alur pengguna](#alur-pengguna)
- [Teknologi](#teknologi)
- [Struktur repo](#struktur-repo)
- [Menjalankan di komputer sendiri](#menjalankan-di-komputer-sendiri)
- [Variabel lingkungan](#variabel-lingkungan)
- [Database](#database)
- [Dokumentasi API](#dokumentasi-api)
- [Aksesibilitas](#aksesibilitas)
- [Keamanan dan privasi](#keamanan-dan-privasi)
- [Deploy](#deploy)
- [Keterbatasan yang diketahui](#keterbatasan-yang-diketahui)
- [Pemecahan masalah](#pemecahan-masalah)
- [Tim](#tim)

## Masalah yang dijawab

1. **Format satu untuk semua.** Teks padat, font kecil, dan baris panjang membuat sebagian siswa cepat lelah dan menyerah. Di kelas, semua siswa menerima materi dalam format yang sama.
2. **Alat bantu sulit diakses.** Aplikasi untuk pembaca disleksia umumnya berbayar atau bukan alat untuk membaca materi sekolah sehari-hari.
3. **Guru tidak punya cara mudah** membuat versi materi khusus untuk tiap siswa.

Cara Baca Ramah menjawabnya: siswa mencari tampilan paling nyaman lewat perbandingan A/B tanpa perlu paham pengaturannya, guru cukup membagikan satu tautan, dan tiap siswa membaca materi yang sama dengan profil bacanya sendiri.

## Fitur

| Fitur | Keterangan |
|---|---|
| **Akun siswa dan guru** | Daftar dan masuk dengan email. Sesi memakai JWT di cookie `httpOnly`. |
| **Impor teks** | Tempel teks langsung, atau unggah PDF dan DOCX berbasis teks (maksimal 5 MB, teks maksimal 300.000 karakter). Berkas bukan teks atau terlalu besar ditolak dengan pesan jelas. PDF hasil pindai tidak didukung (tanpa OCR). |
| **Pembaca yang bisa diatur** | Jenis huruf (Lexend, Atkinson Hyperlegible, OpenDyslexic, sans bawaan), ukuran, spasi huruf, tinggi baris, lebar kolom, dan warna latar. Perubahan langsung terlihat tanpa muat ulang, dengan batas aman di setiap pengaturan. |
| **Kalibrasi Nyaman** | Bandingkan dua tampilan berpasangan (A/B), maksimal 8 perbandingan, untuk menemukan kombinasi huruf, ukuran, jarak, lebar kolom, dan warna latar. Hasilnya bisa diubah manual. Siswa tanpa profil tersimpan ditawari kalibrasi. |
| **Profil baca tersimpan** | Disimpan di akun dan dipasang otomatis di semua dokumen. Perubahan disimpan otomatis dengan jeda singkat. |
| **Fokus per baris** | Menyorot satu baris dan meredupkan sisanya. Sorotan mengikuti kursor atau panah atas/bawah, dan bisa dimatikan. |
| **Baca-nyaring (TTS)** | Putar, jeda, lanjut, berhenti, dan atur kecepatan. Kata yang sedang dibaca disorot (di browser yang mengirim batas kata). Memakai Web Speech API bawaan browser, tanpa layanan berbayar. |
| **Pemisahan suku kata** | Tampilan teks per suku kata, berbasis aturan sederhana. Kata yang tidak dikenali dibiarkan utuh. Bisa dimatikan. |
| **Berbagi oleh guru** | Guru membuat, menyalin, dan mencabut tautan berbagi. Tautan memakai token acak dan bisa dibuka tanpa login. |
| **Bacaan Saya untuk siswa** | Siswa yang login bisa menyimpan bacaan dari tautan guru ke daftarnya, dan membacanya dengan profil sendiri. Menghapusnya dari daftar tidak menghapus dokumen guru. |
| **Edit bacaan** | Pemilik dokumen bisa mengubah judul dan isi. |
| **Halaman baca publik** | `/b/:token` bisa dibuka tanpa login. Siswa yang login membaca dengan profil akunnya, pengunjung tanpa akun memakai pengaturan yang disimpan di browser. |
| **Keadaan layar lengkap** | Memuat, kosong, gagal (dengan tombol coba lagi), dan berhasil untuk daftar dan form. |

## Alur pengguna

**Siswa**

1. Masuk atau daftar.
2. Menempel teks atau membuka tautan dari guru.
3. Kalau belum punya profil baca, mengikuti Kalibrasi Nyaman (sekali saja).
4. Membaca dengan profil tersimpan dan alat bantu (fokus baris, baca-nyaring, suku kata).

**Guru**

1. Mengunggah materi (teks, PDF, atau DOCX).
2. Membuat tautan berbagi dan menyalinnya.
3. Siswa membuka tautan dan membaca dengan profilnya sendiri. Guru bisa mencabut tautan kapan saja.

## Teknologi

| Bagian | Teknologi |
|---|---|
| Klien (`client/`) | React 19, Vite 8, Tailwind CSS 4, motion, lenis, lucide-react, oxlint |
| Server (`server/`) | Node.js (ES modules), Express 5, `pg`, bcrypt, jsonwebtoken, multer, pdf-parse, mammoth, helmet, express-rate-limit |
| Database | PostgreSQL |
| Suara | Web Speech API (di browser) |

Pembagian tugasnya: pengolahan baca (pengaturan tampilan, kalibrasi, baca-nyaring, suku kata) berjalan di browser. Server hanya menyimpan data dan mengekstrak teks dari PDF dan DOCX. Teks hasil ekstraksi disimpan di database, bukan berkas aslinya.

## Struktur repo

```
bacaramah/
├── client/                     # aplikasi React
│   ├── index.html
│   ├── vite.config.js          # proxy /api ke localhost:5000
│   └── src/
│       ├── main.jsx            # titik masuk; /b/:token dirender tanpa login
│       ├── App.jsx             # landing, masuk/daftar, dashboard
│       ├── components/
│       │   ├── dashboard/      # Sidebar, TopBar, DocumentList, ReaderPanel, ShareControl, ...
│       │   ├── CalibrationDialog.jsx
│       │   ├── ReadingArticle.jsx
│       │   └── SpeechBar.jsx
│       ├── context/            # AuthContext, ReadingProfileContext
│       ├── lib/                # api.js, documentsApi.js, profileApi.js, calibration.js, useSpeech.js
│       └── screens/            # Auth.jsx, SharedReading.jsx
└── server/
    ├── migrations/             # SQL bernomor, dijalankan berurutan
    └── src/
        ├── index.js            # Express, CORS, helmet, rate limit
        ├── db.js               # koneksi PostgreSQL
        ├── migrate.js          # pelari migrasi
        ├── middleware/auth.js
        ├── lib/extractText.js  # ekstraksi teks PDF/DOCX
        └── routes/             # auth, documents, profile, shared
```

## Menjalankan di komputer sendiri

Prasyarat: **Node.js 22** (atau versi LTS terbaru) dan **PostgreSQL** (lokal atau layanan seperti Neon).

```bash
git clone https://github.com/fabeeylaa/bacaramah.git
cd bacaramah
```

**1. Server**

```bash
cd server
cp .env.example .env      # Windows: copy .env.example .env
# isi DATABASE_URL dan JWT_SECRET di .env
npm install
npm run migrate           # membuat tabel
npm run dev               # http://localhost:5000
```

Cek: buka `http://localhost:5000/api/health`.

**2. Klien** (di terminal lain)

```bash
cd client
npm install
npm run dev               # http://localhost:5173
```

Vite meneruskan permintaan `/api` ke `http://localhost:5000`, jadi cookie sesi tetap satu alamat.

**3. Mencoba**

1. Buka `http://localhost:5173` dan daftar akun dengan peran **Guru**.
2. Klik **Unggah Dokumen**, lalu tempel teks atau pilih PDF/DOCX.
3. Pilih dokumennya, klik **Buat tautan**, lalu **Salin tautan**.
4. Buka tautan itu di jendela penyamaran untuk melihat sisi siswa tanpa login.
5. Daftar akun kedua dengan peran **Siswa**, buka tautan yang sama, lalu simpan ke daftar bacaan.

Setiap kali menarik pembaruan dari git, jalankan lagi `npm install` di `server/` dan `client/`, lalu `npm run migrate` di `server/`. Migrasi yang sudah jalan tidak diulang.

### Perintah yang tersedia

| Lokasi | Perintah | Fungsi |
|---|---|---|
| `server/` | `npm run dev` | Menjalankan server dengan nodemon |
| `server/` | `npm start` | Menjalankan server tanpa nodemon |
| `server/` | `npm run migrate` | Menjalankan migrasi yang belum jalan |
| `client/` | `npm run dev` | Server pengembangan Vite |
| `client/` | `npm run build` | Build produksi ke `client/dist` |
| `client/` | `npm run preview` | Menjalankan hasil build secara lokal |
| `client/` | `npm run lint` | Memeriksa kode dengan oxlint |

## Variabel lingkungan

Semuanya di `server/.env`. Jangan pernah commit file ini (sudah ada di `.gitignore`).

| Variabel | Fungsi | Contoh |
|---|---|---|
| `PORT` | Port server | `5000` |
| `CLIENT_URL` | Alamat klien untuk CORS | `http://localhost:5173` |
| `DATABASE_URL` | Alamat koneksi PostgreSQL | `postgres://user:sandi@host:5432/nama_db` |
| `JWT_SECRET` | Kunci penanda tangan sesi. Pakai string acak yang panjang. | hasil `openssl rand -hex 32` |

Koneksi database memakai SSL (`rejectUnauthorized: false`), sesuai layanan seperti Neon.

## Database

Migrasi ada di `server/migrations/` dan dijalankan berurutan oleh `npm run migrate`. Nama file yang sudah jalan dicatat di tabel `schema_migrations`, jadi aman dijalankan berulang.

| Migrasi | Tabel | Catatan |
|---|---|---|
| 001 | `users` | Peran hanya `siswa` atau `guru` (bawaan `siswa`) |
| 002 | `documents` | Sumber `text`, `pdf`, atau `docx`; milik satu pengguna |
| 003 | `reading_profiles` | Satu baris per pengguna, dengan batas nilai tiap pengaturan |
| 004 | `shared_links` | Token unik, status cabut, satu tautan aktif per dokumen |
| 005 | `reading_progress` | Disiapkan untuk progres membaca (belum dipakai) |
| 006 | `saved_documents` | Bacaan dari tautan yang disimpan siswa |

## Dokumentasi API

Semua jalur berawalan `/api`. Kesalahan selalu berbentuk `{ "message": "..." }` dalam bahasa Indonesia. "Auth" berarti butuh cookie sesi.

| Metode | Jalur | Auth | Fungsi |
|---|---|---|---|
| GET | `/health` | tidak | Cek server |
| POST | `/auth/register` | tidak | Daftar (sandi minimal 8 karakter) dan set cookie sesi |
| POST | `/auth/login` | tidak | Masuk (dibatasi: 10 percobaan gagal per email per 15 menit) |
| POST | `/auth/logout` | tidak | Keluar |
| GET | `/auth/me` | ya | Data pengguna dari sesi |
| GET | `/documents` | ya | Daftar dokumen milik sendiri dan bacaan simpanan |
| POST | `/documents` | ya | Buat dokumen dari teks |
| POST | `/documents/import` | ya | Impor PDF/DOCX (multipart, kolom `file`) |
| GET | `/documents/:id` | ya | Satu dokumen lengkap |
| PUT | `/documents/:id` | ya | Ubah judul dan isi (hanya pemilik) |
| DELETE | `/documents/:id` | ya | Hapus dokumen sendiri, atau keluarkan bacaan simpanan dari daftar |
| GET | `/documents/:id/share` | ya | Lihat tautan aktif |
| POST | `/documents/:id/share` | ya, **guru** | Buat tautan berbagi |
| DELETE | `/documents/:id/share` | ya | Cabut tautan |
| GET | `/shared/:token` | tidak | Baca dokumen lewat tautan publik |
| POST | `/shared/:token/save` | ya | Simpan bacaan dari tautan ke daftar sendiri |
| GET | `/profile` | ya | Ambil profil baca |
| PUT | `/profile` | ya | Simpan profil baca (boleh sebagian field) |

Kode status yang umum: `400` input tidak valid, `401` belum masuk, `403` bukan guru, `404` tidak ditemukan atau tautan dicabut, `413` berkas atau teks terlalu besar, `422` berkas tidak bisa dibaca atau tanpa teks.

## Aksesibilitas

Aksesibilitas adalah syarat utama, bukan fitur tambahan. Acuannya WCAG 2.2 AA:

- Semua fungsi bisa dioperasikan dengan keyboard dan fokus terlihat.
- Kontrol memakai label ARIA, dan target sentuh tombol baru minimal 44 px.
- Tidak ada animasi berkedip, dan `prefers-reduced-motion` dihormati (misalnya pengguliran saat baca-nyaring).
- Teks tidak pernah rata kiri-kanan (justify).
- Layout responsif dari lebar ponsel sampai desktop.

Pengujian dengan pembaca layar dan skor Lighthouse belum dicatat di repo ini.

## Keamanan dan privasi

- Kata sandi di-hash dengan bcrypt. Sesi memakai JWT di cookie `httpOnly`.
- Server memakai `helmet`, serta pembatasan laju untuk masuk dan daftar.
- Ukuran dan jenis berkas unggahan divalidasi di server.
- Tautan berbagi memakai token acak dan bisa dicabut kapan saja.
- Data disimpan seminimal mungkin: dokumen dan profil milik pengguna. Tidak ada pelacak pihak ketiga, dan tidak ada data medis yang disimpan atau disimpulkan.

## Deploy

Aplikasi sudah berjalan di produksi:

| Bagian | Layanan | Alamat |
|---|---|---|
| Klien | Vercel | https://bacaramah.vercel.app |
| API | Render | https://bacaramah.onrender.com (cek `/api/health`) |
| Database | Neon (PostgreSQL) | diatur lewat `DATABASE_URL` |

Konfigurasi klien ada di `client/vercel.json`:

- `/api/*` diteruskan (rewrite) ke API di Render, jadi cookie sesi tetap satu domain dengan klien.
- Semua jalur lain diarahkan ke `index.html` (SPA fallback), sehingga alamat seperti `/b/xxxx` bisa dibuka langsung.

Langkah deploy dari nol:

1. **Database:** buat database PostgreSQL (mis. di Neon) dan salin `DATABASE_URL`.
2. **API (Render):** buat Web Service dari folder `server/` dengan build `npm install` dan start `npm start`. Atur `CLIENT_URL` (alamat klien), `DATABASE_URL`, dan `JWT_SECRET`, lalu jalankan `npm run migrate` sekali.
3. **Klien (Vercel):** impor repo, pilih folder `client/` sebagai root proyek (build `npm run build`, output `dist`). Pastikan tujuan rewrite `/api` di `client/vercel.json` menunjuk ke alamat API Anda.

Catatan:

- Layanan gratis bisa tertidur. Buka situs sekali sebelum demo agar pembukaan pertama tidak lambat.
- Setelah menarik pembaruan yang memuat migrasi baru, jalankan lagi `npm run migrate` di server produksi.

## Keterbatasan yang diketahui

- **Suara bahasa Indonesia** bergantung pada perangkat dan browser. Kalau suara id-ID tidak ada, muncul pesan dan fitur lain tetap jalan. Chrome dan Edge biasanya sudah punya suara Indonesia; di Windows dengan Firefox, pasang paket bahasa Indonesia termasuk suaranya.
- **Sorotan kata** saat baca-nyaring hanya di browser yang mengirim batas kata. Yang lain menyorot paragraf.
- **PDF hasil pindai atau foto** tidak bisa dibaca (tanpa OCR). Tempel teksnya langsung.
- **Pemisahan suku kata** berbasis aturan sederhana dan bisa keliru pada kata serapan.
- **Peran guru** dipilih saat mendaftar tanpa verifikasi, jadi siapa pun bisa mendaftar sebagai guru.
- **Progres membaca**: tabel `reading_progress` sudah ada, tetapi belum ada endpoint maupun tampilannya.
- Belum ada penghapusan akun lewat aplikasi.

Di luar cakupan MVP: OCR, skrining atau diagnosis disleksia, aplikasi mobile native, dasbor analitik sekolah, integrasi LMS, dan layanan TTS berbayar.

## Pemecahan masalah

| Gejala | Kemungkinan penyebab dan perbaikan |
|---|---|
| Halaman berhenti di "Memuat…" | Server tidak berjalan atau tidak bisa menjangkau database. Cek terminal server dan buka `http://localhost:5000/api/health`. |
| `Cannot find package '...'` saat `npm run dev` di server | Dependensi baru belum terpasang. Jalankan `npm install` di `server/`. |
| Daftar dokumen gagal dimuat setelah pembaruan | Migrasi baru belum jalan. Jalankan `npm run migrate` di `server/`. |
| `gagal:` saat migrasi | Periksa `DATABASE_URL`. Pesan setelah `gagal:` menyebut penyebabnya. |
| Tombol Unggah dan Buat tautan tidak ada | Akun terdaftar sebagai siswa. Keduanya khusus guru. |
| Tautan `/b/...` menampilkan "tidak bisa dibuka" | Tautan sudah dicabut atau salah salin. Minta tautan baru ke guru. |
| Suara bacaan terdengar aneh | Suara bahasa Indonesia belum terpasang. Pakai Chrome atau Edge, atau pasang suaranya di Windows. |
| Ikon tab masih ikon lama | Firefox menyimpan ikon di cache. Tekan Ctrl+F5, atau tutup dan buka lagi tab-nya. |
| File hasil ekstrak zip ada di `client/client/...` | Zip diekstrak ke folder yang salah. Ekstrak ke root repo, bukan ke dalam `client`. |

## Tim

**Rispek Kang**, SEVENT X Software Development.
