import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database TK DWP Sidomulyo...");

  const adminPassword = await bcrypt.hash("admin123", 10);
  const guruPassword = await bcrypt.hash("guru123", 10);

  // 1. Akun Internal (Admin & Pendidik resmi TA 2026/2027)
  await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      name: "Siti Masruroh, S.Pd",
      passwordHash: adminPassword,
      role: "ADMIN",
      jabatan: "Kepala Sekolah & Admin Sistem",
      rombel: null,
      isActive: true,
    },
  });

  const guruA1 = await prisma.user.upsert({
    where: { username: "nurul.kusmiati" },
    update: {},
    create: {
      username: "nurul.kusmiati",
      name: "Nurul Kusmiati, S.Pd",
      passwordHash: guruPassword,
      role: "GURU",
      jabatan: "Guru Kelompok A-1 & PJ Perpustakaan",
      rombel: "Kelompok A-1",
      isActive: true,
    },
  });

  const guruA2 = await prisma.user.upsert({
    where: { username: "indah.luluk" },
    update: {},
    create: {
      username: "indah.luluk",
      name: "Indah Lu'luk F, S.Pd",
      passwordHash: guruPassword,
      role: "GURU",
      jabatan: "Guru Kelompok A-2 & Tenaga Administrasi",
      rombel: "Kelompok A-2",
      isActive: true,
    },
  });

  const guruB = await prisma.user.upsert({
    where: { username: "nurul.istiqomah" },
    update: {},
    create: {
      username: "nurul.istiqomah",
      name: "Nurul Istiqomah, S.Psi",
      passwordHash: guruPassword,
      role: "GURU",
      jabatan: "Guru Kelompok B",
      rombel: "Kelompok B",
      isActive: true,
    },
  });

  // 2. Data Contoh Pendaftar PMB TA 2026/2027
  const pmb1 = await prisma.pmbRegistration.upsert({
    where: { registrationNo: "PMB-2026-001" },
    update: {},
    create: {
      registrationNo: "PMB-2026-001",
      academicYear: "2026/2027",
      childFullName: "Muhammad Rafa Pratama",
      childNickname: "Rafa",
      gender: "L",
      birthPlace: "Sidoarjo",
      birthDate: new Date("2022-03-14"),
      targetGroup: "TK A",
      parentName: "Dewi Lestari",
      parentRelation: "Ibu",
      whatsapp: "081234567890",
      address: "Desa Sidomulyo RT 02 RW 01, Kec. Buduran, Sidoarjo",
      hasAkta: true,
      hasKk: true,
      hasFoto: true,
      adminNotes: "Fotokopi Akta Kelahiran, KK, dan pas foto 3x4 sudah lengkap diverifikasi di sekolah.",
      status: "BERKAS_LENGKAP",
    },
  });

  await prisma.pmbRegistration.upsert({
    where: { registrationNo: "PMB-2026-002" },
    update: {},
    create: {
      registrationNo: "PMB-2026-002",
      academicYear: "2026/2027",
      childFullName: "Nadia Azzahra Putri",
      childNickname: "Nadia",
      gender: "P",
      birthPlace: "Sidoarjo",
      birthDate: new Date("2021-06-22"),
      targetGroup: "TK B",
      parentName: "Hendro Wijaya",
      parentRelation: "Ayah",
      whatsapp: "085678901234",
      address: "Desa Sidokepung RT 04 RW 02, Kec. Buduran, Sidoarjo",
      hasAkta: true,
      hasKk: false,
      hasFoto: false,
      adminNotes: "Mohon melengkapi fotokopi Kartu Keluarga dan pas foto anak saat kunjungan verifikasi.",
      status: "MENUNGGU_VERIFIKASI",
    },
  });

  const pmb3 = await prisma.pmbRegistration.upsert({
    where: { registrationNo: "PMB-2026-003" },
    update: {},
    create: {
      registrationNo: "PMB-2026-003",
      academicYear: "2026/2027",
      childFullName: "Alifian Rizky Maulana",
      childNickname: "Alif",
      gender: "L",
      birthPlace: "Surabaya",
      birthDate: new Date("2022-01-09"),
      targetGroup: "TK A",
      parentName: "Rina Kusuma",
      parentRelation: "Ibu",
      whatsapp: "082111223344",
      address: "Perum Sidomulyo Indah Blok B-12, Buduran, Sidoarjo",
      hasAkta: true,
      hasKk: true,
      hasFoto: true,
      adminNotes: "Diterima pada Kelompok A-1 Tahun Ajaran 2026/2027.",
      status: "DITERIMA",
    },
  });

  // 3. Data Murid Aktif TA 2026/2027
  const student1 = await prisma.student.upsert({
    where: { nis: "2026-A1-001" },
    update: {},
    create: {
      nis: "2026-A1-001",
      fullName: "Aisyah Putri Rahmawati",
      nickname: "Aisyah",
      gender: "P",
      birthPlace: "Sidoarjo",
      birthDate: new Date("2022-02-18"),
      rombel: "Kelompok A-1",
      academicYear: "2026/2027",
      parentName: "Siti Aminah",
      whatsapp: "081330112233",
      address: "Jl. Demang Singomenggolo RT 01 RW 01, Sidomulyo, Buduran",
      status: "AKTIF",
    },
  });

  const student2 = await prisma.student.upsert({
    where: { nis: "2026-A1-002" },
    update: {},
    create: {
      nis: "2026-A1-002",
      fullName: "Alifian Rizky Maulana",
      nickname: "Alif",
      gender: "L",
      birthPlace: "Surabaya",
      birthDate: new Date("2022-01-09"),
      rombel: "Kelompok A-1",
      academicYear: "2026/2027",
      parentName: "Rina Kusuma",
      whatsapp: "082111223344",
      address: "Perum Sidomulyo Indah Blok B-12, Buduran, Sidoarjo",
      status: "AKTIF",
      pmbRegistrationId: pmb3.id,
    },
  });

  const student3 = await prisma.student.upsert({
    where: { nis: "2026-A2-001" },
    update: {},
    create: {
      nis: "2026-A2-001",
      fullName: "Kayla Zahra Nabila",
      nickname: "Kayla",
      gender: "P",
      birthPlace: "Sidoarjo",
      birthDate: new Date("2022-05-05"),
      rombel: "Kelompok A-2",
      academicYear: "2026/2027",
      parentName: "Budi Santoso",
      whatsapp: "081554433221",
      address: "Desa Sidomulyo RT 05 RW 02, Buduran, Sidoarjo",
      status: "AKTIF",
    },
  });

  const student4 = await prisma.student.upsert({
    where: { nis: "2026-B-001" },
    update: {},
    create: {
      nis: "2026-B-001",
      fullName: "Muhammad Arkan Firdaus",
      nickname: "Arkan",
      gender: "L",
      birthPlace: "Sidoarjo",
      birthDate: new Date("2021-04-11"),
      rombel: "Kelompok B",
      academicYear: "2026/2027",
      parentName: "Ahmad Fauzi",
      whatsapp: "081217889900",
      address: "Desa Sidomulyo RT 03 RW 01, Buduran, Sidoarjo",
      status: "AKTIF",
    },
  });

  // 4. Contoh Penilaian Perkembangan Naratif PAUD (Kurikulum Merdeka)
  await prisma.assessment.upsert({
    where: {
      studentId_academicYear_semester: {
        studentId: student1.id,
        academicYear: "2026/2027",
        semester: "Semester 1",
      },
    },
    update: {},
    create: {
      studentId: student1.id,
      teacherId: guruA1.id,
      academicYear: "2026/2027",
      semester: "Semester 1",
      agamaBudiPekerti:
        "Ananda Aisyah terbiasa membaca doa sebelum dan sesudah belajar dengan khusyuk, mengikuti praktik wudhu serta sholat dhuha setiap Jumat dengan tertib, dan selalu mengucapkan salam serta bersikap santun kepada guru maupun teman sekelas.",
      jatiDiri:
        "Ananda mampu merapikan peralatan main dan perlengkapan pribadinya secara mandiri. Saat kegiatan proyek kolaboratif di kelas, Ananda antusias berbagi alat mewarnai, sabar menunggu giliran, dan mulai berani mengungkapkan perasaannya dengan kalimat sederhana.",
      literasiSteams:
        "Ananda gemar menyimak buku cerita bergambar di pojok baca kelas dan mampu menceritakan kembali tokoh cerita dengan bahasanya sendiri. Dalam kegiatan STEAM, Ananda dapat mengelompokkan benda berdasarkan warna dan ukuran serta membuat bentuk kolase dengan koordinasi motorik halus yang berkembang baik.",
      kokurikulerEkstra:
        "Aktif dalam pembiasaan 7 Kebiasaan Anak Indonesia Hebat dan kegiatan sikat gigi bersama. Pada ekstrakurikuler BTQ, Ananda antusias mengenal huruf hijaiyah serta hafalan surat-surat pendek (Al-Fatihah dan Al-Ikhlas).",
      catatanGuru:
        "Terus dukung kemandirian Ananda di rumah melalui pembiasaan merapikan mainan dan membacakan cerita sebelum tidur selama 10 menit agar kecintaannya pada literasi semakin tumbuh.",
      tinggiBadanCm: 105,
      beratBadanKg: 16.5,
      sakitDays: 1,
      izinDays: 1,
      tanpaKeteranganDays: 0,
      reportDate: "Sidoarjo, 19 Desember 2026",
      status: "FINAL",
    },
  });

  await prisma.assessment.upsert({
    where: {
      studentId_academicYear_semester: {
        studentId: student3.id,
        academicYear: "2026/2027",
        semester: "Semester 1",
      },
    },
    update: {},
    create: {
      studentId: student3.id,
      teacherId: guruA2.id,
      academicYear: "2026/2027",
      semester: "Semester 1",
      agamaBudiPekerti:
        "Ananda Kayla menunjukkan sikap ramah dan gemar berinfaq harian bersama teman-teman. Ananda mulai hafal doa harian sebelum makan dan doa kedua orang tua dengan bimbingan ringan.",
      jatiDiri:
        "Ananda ceria saat berinteraksi di area playground outdoor maupun indoor, mampu mengenakan sepatu sendiri, serta mulai percaya diri saat tampil bercerita di depan kelompok kecil.",
      literasiSteams:
        "Ananda menunjukkan ketertarikan pada kegiatan seni melipat dan menggunting kertas warna, mampu membilang 1 sampai 15 menggunakan benda konkret, dan aktif bertanya saat mengamati tanaman di halaman sekolah.",
      kokurikulerEkstra:
        "Mengikuti kegiatan ekstrakurikuler Seni Tari Daerah dan Pengenalan Bahasa Inggris dengan penuh semangat.",
      catatanGuru:
        "Mohon terus diberikan kesempatan untuk memilih dan menceritakan kegiatan favoritnya sehari-hari guna menumbuhkan rasa percaya diri Ananda.",
      tinggiBadanCm: 103,
      beratBadanKg: 15.8,
      sakitDays: 0,
      izinDays: 2,
      tanpaKeteranganDays: 0,
      reportDate: "Sidoarjo, 19 Desember 2026",
      status: "DRAFT",
    },
  });

  await prisma.assessment.upsert({
    where: {
      studentId_academicYear_semester: {
        studentId: student4.id,
        academicYear: "2026/2027",
        semester: "Semester 1",
      },
    },
    update: {},
    create: {
      studentId: student4.id,
      teacherId: guruB.id,
      academicYear: "2026/2027",
      semester: "Semester 1",
      agamaBudiPekerti:
        "Ananda Arkan telah terbiasa melaksanakan praktik wudhu dan sholat dhuha berjamaah dengan gerakan yang tertib. Ananda juga menunjukkan empati dengan membantu teman yang membutuhkan serta menghormati perbedaan.",
      jatiDiri:
        "Ananda sangat mandiri dalam menyiapkan peralatan belajar dan menjaga kebersihan kelas. Dalam kerja kelompok, Ananda sering berinisiatif mengajak teman berdiskusi dan mematuhi kesepakatan main bersama.",
      literasiSteams:
        "Ananda mampu mengenal huruf, merangkai suku kata sederhana, dan bercerita runtut tentang pengalamannya saat Outdoor Learning. Dalam proyek konstruksi balok, Ananda mampu memecahkan masalah keseimbangan bangunan dan mengenal konsep penjumlahan sederhana dengan benda konkret.",
      kokurikulerEkstra:
        "Menunjukkan perkembangan yang sangat baik pada ekstrakurikuler Pengenalan Komputer dan BTQ (lancar melafalkan surat pendek Al-Falaq dan An-Nas).",
      catatanGuru:
        "Ananda sudah menunjukkan kesiapan fondasi yang baik menuju jenjang Sekolah Dasar. Ajak Ananda terus mengeksplorasi permainan logika dan diskusi ringan tentang lingkungan sekitar.",
      tinggiBadanCm: 113,
      beratBadanKg: 19.2,
      sakitDays: 1,
      izinDays: 0,
      tanpaKeteranganDays: 0,
      reportDate: "Sidoarjo, 19 Desember 2026",
      status: "FINAL",
    },
  });

  console.log("Seed selesai! Akun siap digunakan:");
  console.log(" - Admin : admin / admin123");
  console.log(" - Guru  : nurul.kusmiati / guru123 (Kelompok A-1)");
  console.log(" - Guru  : indah.luluk / guru123 (Kelompok A-2)");
  console.log(" - Guru  : nurul.istiqomah / guru123 (Kelompok B)");
  void pmb1;
  void student2;
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
