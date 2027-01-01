# Sistem Informasi Sekolah — TK Dharma Wanita Persatuan Sidomulyo

**Versi 1.0.0 (`v1.0.0`)** — Website terpadu dan sistem informasi sekolah untuk **TK Dharma Wanita Persatuan Sidomulyo**, Desa Sidomulyo, Kecamatan Buduran, Kabupaten Sidoarjo, Jawa Timur (NPSN `20561268`), yang dikembangkan dalam rangka kegiatan **Pengabdian kepada Masyarakat (Teknologi Perangkat Lunak Untuk Masyarakat)**.

---

## Ringkasan Fitur

Aplikasi terdiri dari **1 website terpadu dengan 3 modul utama** menggunakan arahan desain **semi-formal, hangat, ramah anak, dan mudah digunakan orang tua** dengan palet **Hijau Daun Sage (`#4B7F52`)**, latar **Krem Lembut (`#FAFBF8`)**, aksen **Kuning Hangat (`#F4B942`)**, serta tipografi **`Plus Jakarta Sans`** & **`Inter`** yang responsif di desktop maupun ponsel:

### 1. Modul 1 — Company Profile Publik (`/`)
- **Navigasi 1 Baris (*Sticky Header*):** Header putih bersih dengan emblem sekolah, nama lengkap **TK Dharma Wanita Persatuan Sidomulyo**, tombol **PMB Online**, **Cek Status**, dan **Portal Guru & Admin** tanpa bertabrakan di layar HP.
- **Hero Split Hangat & 3 Kartu Sorotan:** Sambutan ramah berdampingan dengan carousel 3 foto kegiatan anak yang cerah, 3 kartu ringkasan sekolah, serta baris **Informasi Terbaru (PMB)** & **3 Kartu Program Unggulan**.
- **Prestasi Sekolah:** Sorotan capaian peserta didik tingkat kecamatan hingga kabupaten dengan pratinjau foto (lightbox).
- **Profil Lembaga (4 Tab Pill):**
  - *Identitas & Sejarah* (berdiri sejak 1978, NPSN/NSS, Rapor Pendidikan predikat Baik).
  - *Visi & Misi* beserta 8 Dimensi Profil Lulusan PAUD (Kurikulum Merdeka — Pembelajaran Mendalam).
  - *Pendidik & Komite TA 2026/2027* (4 pendidik 100% tersertifikasi, pembagian Kelompok A-1, A-2, B, Pembina, Pengelola Yayasan, Petugas Kebersihan, serta Struktur Komite Sekolah).
  - *Kemitraan* (Puskesmas Buduran, Polres Buduran, Program BGN, Tes Analisa Sidik Jari).
- **Program Pembelajaran, Fasilitas, Galeri Terkategori & Kontak/Lokasi.**
- **Kepatuhan Privasi (UU PDP):** Tidak menampilkan tempat/tanggal lahir maupun alamat rumah pribadi pendidik/pegawai pada halaman publik.

### 2. Modul 2 — PMB Online (`/pmb` & `/pmb/cek-status`)
- **Formulir Pendaftaran Online (`/pmb`):** Pencatatan data calon murid dan orang tua/wali dengan pembuatan **Nomor Pendaftaran otomatis** (`PMB-2026-XXX`).
- **Alert Pengingat & Bukti Pendaftaran:** Banner peringatan menonjol agar orang tua segera mencatat, menyalin, men-screenshot, atau mencetak nomor pendaftaran, dilengkapi konfirmasi sebelum menutup halaman dan cadangan nomor terakhir pada perangkat.
- **Cek Status Pendaftaran (`/pmb/cek-status`):** Menampilkan status verifikasi, progres kelengkapan berkas (Akta Kelahiran, Kartu Keluarga, Pas Foto), catatan admin, dan ketentuan bahwa nomor pendaftaran **bukan bukti penerimaan final** (tanpa membocorkan WA/alamat pada halaman publik).
- **Lupa Nomor Pendaftaran (`/pmb/cek-status?mode=lupa`):** Pemulihan nomor pendaftaran dengan pencocokan 3 data sekaligus (**Nama Lengkap Anak + Tanggal Lahir + Nomor WhatsApp** dengan normalisasi otomatis format `08`/`62`/`+62`).

### 3. Modul 3 — Area Internal Terbatas (`/login` → `/admin` & `/guru`)
- **Autentikasi & Hak Akses (RBAC):** Login berbasis JWT cookie HTTP-only (`jose` + `bcryptjs`) dan proteksi rute middleware untuk memisahkan akses Admin dan Guru.
- **Dashboard Admin (`/admin`):**
  - Verifikasi pendaftar PMB (pencarian, filter status, ceklis berkas Akta/KK/Foto, catatan admin, ubah status, serta penetapan 1 klik menjadi **Murid Aktif** pada Kelompok A-1/A-2/B).
  - Pengelolaan **Data Murid** (tambah, ubah, filter rombel, hapus).
  - **Manajemen Akun Guru & Admin** (tambah akun, edit rombel/jabatan, reset kata sandi, aktif/nonaktifkan akun).
- **Portal Guru (`/guru`):**
  - Input **Penilaian Perkembangan Anak Naratif PAUD** sesuai Kurikulum Merdeka (tanpa konversi otomatis menjadi nilai angka) meliputi Nilai Agama & Budi Pekerti, Jati Diri, Dasar Literasi/STEAM/Seni, Kokurikuler & Ekstrakurikuler, Catatan Guru, serta ringkasan pertumbuhan & kehadiran.
  - Simpan sebagai `DRAFT` atau `FINAL` per semester.
  - Pratinjau langsung **Rapor PAUD** resmi berkop sekolah & 3 kolom tanda tangan, siap **Cetak / Simpan PDF (A4)**.

> **Di Luar Ruang Lingkup Versi 1:** Integrasi Dapodik, pembayaran daring, seleksi otomatis, notifikasi WhatsApp otomatis, absensi biometrik, dan akun login orang tua untuk melihat rapor.

---

## Teknologi yang Digunakan

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling & Ikon:** Tailwind CSS v3, Lucide React
- **Database & ORM:** Prisma ORM v6 + SQLite (pengembangan lokal, siap migrasi ke PostgreSQL)
- **Validasi & Keamanan:** Zod, `bcryptjs`, `jose` (JWT HTTP-only cookie)

---

## Struktur Proyek

```text
├── prisma/
│   ├── schema.prisma          # Skema database (User, PmbRegistration, Student, Assessment)
│   └── seed.ts                # Data awal (akun Admin/Guru, contoh PMB, murid & penilaian)
├── public/
│   └── images/                # 19 aset foto resmi sekolah bebas watermark
├── src/
│   ├── app/
│   │   ├── page.tsx           # Modul 1: Company Profile Publik
│   │   ├── pmb/               # Modul 2: Formulir PMB & Cek Status / Lupa Nomor
│   │   ├── login/             # Halaman masuk portal internal
│   │   ├── admin/             # Modul 3: Dashboard Admin Sekolah
│   │   ├── guru/              # Modul 3: Portal Penilaian & Cetak Rapor PAUD
│   │   └── api/               # REST API (auth, pmb, recover, admin/*, guru/*)
│   ├── components/            # Komponen UI per modul (public, pmb, admin, guru)
│   ├── data/schoolData.ts     # Data resmi sekolah (KSP & Profil Sekolah TA 2026/2027)
│   ├── lib/                   # Prisma client, JWT auth, konstanta & utilitas
│   └── middleware.ts          # Proteksi rute & RBAC
├── .env.example               # Template konfigurasi environment
└── package.json
```

---

## Cara Menjalankan Secara Lokal

### Prasyarat
- **Node.js** versi 20 atau lebih baru & **npm**

### Langkah Instalasi

```bash
# 1. Clone repositori
git clone https://github.com/dynastygunawan22/Pengmas_TK_DWP_Sidomulyo.git
cd Pengmas_TK_DWP_Sidomulyo

# 2. Salin konfigurasi environment
cp .env.example .env
# (Di Windows PowerShell: Copy-Item .env.example .env)

# 3. Pasang dependensi
npm install

# 4. Sinkronkan skema database SQLite & isi data awal
npx prisma db push
npm run db:seed

# 5. Jalankan server pengembangan
npm run dev
```

Buka **http://localhost:3000** di browser.

### Perintah Penting Lainnya

| Perintah | Keterangan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan lokal (`localhost:3000`) |
| `npm run build` | Generate Prisma Client & build produksi Next.js |
| `npm run start` | Menjalankan hasil build produksi |
| `npm run db:push` | Menerapkan perubahan skema `prisma/schema.prisma` ke database |
| `npm run db:seed` | Mengisi data awal (aman dijalankan ulang / idempoten) |
| `npm run db:reset` | Reset ulang database lokal & isi ulang data awal |

---

## Akun Uji Coba & Data Contoh Bawaan

### Akun Portal Internal (`/login`)

| Peran | Username | Kata Sandi | Keterangan |
|---|---|---|---|
| Admin / Kepala TK | `admin` | `admin123` | Siti Masruroh, S.Pd |
| Guru Kelompok A-1 | `nurul.kusmiati` | `guru123` | Nurul Kusmiati, S.Pd |
| Guru Kelompok A-2 | `indah.luluk` | `guru123` | Indah Lu'luk F, S.Pd |
| Guru Kelompok B | `nurul.istiqomah` | `guru123` | Nurul Istiqomah, S.Psi |

> **Penting:** Ganti seluruh kata sandi bawaan dan nilai `AUTH_SECRET` di `.env` sebelum publikasi ke lingkungan produksi.

### Data Contoh PMB (`/pmb/cek-status`)
- `PMB-2026-001` — Muhammad Rafa Pratama (`Berkas Lengkap & Terverifikasi`)
- `PMB-2026-002` — Nadia Azzahra Putri (`Menunggu Verifikasi`)
- `PMB-2026-003` — Alifian Rizky Maulana (`Diterima`)

---

## Migrasi ke PostgreSQL (Saat Deploy Produksi)

1. Ubah `provider = "sqlite"` menjadi `provider = "postgresql"` pada `prisma/schema.prisma`.
2. Atur environment variable `DATABASE_URL` (PostgreSQL / Supabase / Neon) dan `AUTH_SECRET` yang kuat pada layanan hosting.
3. Jalankan `npx prisma db push` (atau `npx prisma migrate deploy`) dan `npm run db:seed`.

---

## Catatan Konfirmasi ke Mitra Sebelum Publikasi Final

- Kualifikasi pendidikan Kepala Sekolah (**Siti Masruroh, S.Pd**): pada dokumen KSP tertulis S1 PAUD, sedangkan pada Profil Sekolah 2026 tertulis S2.
- Ejaan nama dan gelar Ketua Dewan Komite (**Anwar Nurys, S.Pd** pada teks vs **Anwar Nurus, S.Ag** pada bagan struktur).
- Konfirmasi apakah nama **Ema (Penjaga Sekolah)** pada bagan struktur organisasi 2026/2027 perlu ditampilkan di halaman publik.
