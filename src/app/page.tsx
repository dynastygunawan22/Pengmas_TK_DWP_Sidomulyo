import Link from "next/link";
import {
  Users,
  GraduationCap,
  Trophy,
  Megaphone,
  Star,
  BookOpen,
  Palette,
  Heart,
  Calendar,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { SCHOOL_INFO, PROGRAMS, FACILITIES } from "@/data/schoolData";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroCarousel } from "@/components/public/HeroCarousel";
import { AchievementsSection } from "@/components/public/AchievementsSection";
import { ProfileSection } from "@/components/public/ProfileSection";
import { GallerySection } from "@/components/public/GallerySection";

export default async function HomePage() {
  const session = await getSession();
  const portalHref = session ? (session.role === "ADMIN" ? "/admin" : "/guru") : "/login";
  const portalLabel = session
    ? session.role === "ADMIN"
      ? "Portal Admin"
      : "Portal Guru"
    : "Portal Guru & Admin";

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <SiteHeader active="home" portalHref={portalHref} portalLabel={portalLabel} />

      <main className="flex-1">
        {/* Hero Split Warm-Cream + Bright Photo */}
        <HeroCarousel />

        {/* 3 Kartu Sorotan + Informasi Terbaru & Program Unggulan (Gaya Semi-Formal Ramah Orang Tua) */}
        <section className="py-10 sm:py-12 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Baris 1: 3 Kartu Fakta Utama */}
            <div className="grid md:grid-cols-3 gap-5">
              <div className="relative overflow-hidden bg-white rounded-2xl border border-line p-5 sm:p-6 shadow-card flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-leaf-mist"
                />
                <div className="w-14 h-14 rounded-2xl bg-leaf-soft text-leaf flex items-center justify-center shrink-0">
                  <Users className="w-7 h-7" />
                </div>
                <div className="relative">
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                    Sejak {SCHOOL_INFO.foundedYear}
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                    3 Rombel (TK A-1, A-2 &amp; TK B)
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden bg-white rounded-2xl border border-line p-5 sm:p-6 shadow-card flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-sun-soft"
                />
                <div className="w-14 h-14 rounded-2xl bg-sun-soft text-sun-text flex items-center justify-center shrink-0">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div className="relative">
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                    100% Tersertifikasi
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                    Pendidik S1 PAUD &amp; Psikologi
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden bg-white rounded-2xl border border-line p-5 sm:p-6 shadow-card flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-leaf-mist"
                />
                <div className="w-14 h-14 rounded-2xl bg-leaf-soft text-leaf flex items-center justify-center shrink-0">
                  <Trophy className="w-7 h-7" />
                </div>
                <div className="relative">
                  <p className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                    Berprestasi &amp; Baik
                  </p>
                  <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                    Juara Kabupaten &amp; Rapor Baik
                  </p>
                </div>
              </div>
            </div>

            {/* Baris 2: Informasi Terbaru (PMB) + Program Unggulan */}
            <div className="grid lg:grid-cols-12 gap-6">
              {/* Kartu Informasi Terbaru / PMB */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-line p-5 sm:p-6 shadow-card flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-leaf-soft text-leaf flex items-center justify-center">
                      <Megaphone className="w-4 h-4" />
                    </span>
                    <h2 className="font-display text-base sm:text-lg font-bold text-ink">
                      Informasi Terbaru
                    </h2>
                  </div>
                  <Link
                    href="/pmb"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-leaf hover:text-leaf-dark"
                  >
                    Buka PMB
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-line h-44 sm:h-48 bg-leaf-mist">
                    <img
                      src="/images/halaman-kelas.jpg"
                      alt="Halaman dan ruang kelas TK Dharma Wanita Persatuan Sidomulyo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 space-y-3">
                    <h3 className="font-display text-lg font-bold text-ink leading-snug">
                      Pendaftaran Tahun Ajaran {SCHOOL_INFO.academicYear} Telah Dibuka!
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      Ayo bergabung bersama {SCHOOL_INFO.fullName} untuk kelompok{" "}
                      <strong>TK A (4–5 tahun)</strong> dan <strong>TK B (5–6 tahun)</strong>.
                      Daftar mudah dari rumah dan pantau status verifikasi berkas secara online.
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-ink-subtle">
                      <Calendar className="w-3.5 h-3.5 text-leaf" />
                      <span>Tahun Ajaran {SCHOOL_INFO.academicYear} • Buduran, Sidoarjo</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <Link
                        href="/pmb"
                        className="inline-flex items-center gap-1.5 bg-leaf hover:bg-leaf-hover text-white text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
                      >
                        Daftar Sekarang
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/pmb/cek-status"
                        className="inline-flex items-center bg-leaf-mist hover:bg-leaf-soft text-leaf-dark text-xs font-semibold px-4 py-2.5 rounded-full border border-line transition-colors"
                      >
                        Cek Status PMB
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kartu Program Unggulan (3 Kotak Ikon Lembut) */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-line p-5 sm:p-6 shadow-card flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl bg-sun-soft text-sun-text flex items-center justify-center">
                      <Star className="w-4 h-4 fill-sun text-sun" />
                    </span>
                    <h2 className="font-display text-base sm:text-lg font-bold text-ink">
                      Program Unggulan
                    </h2>
                  </div>
                  <a
                    href="#program"
                    className="text-xs font-semibold text-leaf hover:text-leaf-dark"
                  >
                    Detail →
                  </a>
                </div>

                <div className="grid grid-cols-3 gap-3 flex-1">
                  <a
                    href="#program"
                    className="rounded-2xl bg-skyaccent-soft/65 hover:bg-skyaccent-soft border border-skyaccent/15 p-3.5 flex flex-col items-center justify-center text-center transition-colors"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white text-skyaccent flex items-center justify-center shadow-card mb-2.5">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <p className="font-display text-xs sm:text-sm font-bold text-ink leading-snug">
                      Pembelajaran Aktif
                    </p>
                    <p className="text-[11px] text-ink-muted mt-1 hidden sm:block">
                      STEAM &amp; Proyek
                    </p>
                  </a>

                  <a
                    href="#program"
                    className="rounded-2xl bg-sun-soft/80 hover:bg-sun-soft border border-sun/20 p-3.5 flex flex-col items-center justify-center text-center transition-colors"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white text-sun-text flex items-center justify-center shadow-card mb-2.5">
                      <Palette className="w-5 h-5" />
                    </div>
                    <p className="font-display text-xs sm:text-sm font-bold text-ink leading-snug">
                      Kreativitas &amp; Seni
                    </p>
                    <p className="text-[11px] text-ink-muted mt-1 hidden sm:block">
                      BTQ, Tari &amp; Komputer
                    </p>
                  </a>

                  <a
                    href="#program"
                    className="rounded-2xl bg-coral-soft/75 hover:bg-coral-soft border border-coral/15 p-3.5 flex flex-col items-center justify-center text-center transition-colors"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-white text-coral flex items-center justify-center shadow-card mb-2.5">
                      <Heart className="w-5 h-5" />
                    </div>
                    <p className="font-display text-xs sm:text-sm font-bold text-ink leading-snug">
                      Pengembangan Karakter
                    </p>
                    <p className="text-[11px] text-ink-muted mt-1 hidden sm:block">
                      7 KAIH &amp; Ibadah
                    </p>
                  </a>
                </div>

                <p className="text-xs text-ink-subtle mt-4 pt-3 border-t border-line">
                  Dirancang dengan pendekatan <em>berkesadaran, bermakna, dan menggembirakan</em>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Prestasi Sekolah */}
        <AchievementsSection />

        {/* Profil Sekolah (4 Tab) */}
        <ProfileSection />

        {/* Program Pembelajaran Detail */}
        <section id="program" className="scroll-mt-20 py-14 lg:py-16 bg-white border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-leaf bg-leaf-soft px-3 py-1 rounded-full mb-2.5">
                  Kurikulum &amp; Kegiatan
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Program Pembelajaran
                </h2>
              </div>
              <p className="text-sm text-ink-muted max-w-md leading-relaxed">
                Melayani rombongan belajar <strong className="text-ink">TK A (4–5 tahun)</strong>{" "}
                dan <strong className="text-ink">TK B (5–6 tahun)</strong> dengan keseimbangan
                pembelajaran di kelas, ibadah, bakat, dan eksplorasi alam.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PROGRAMS.map((program) => (
                <div
                  key={program.title}
                  className="rounded-3xl border border-line bg-cream overflow-hidden flex flex-col shadow-card"
                >
                  <div className="h-48 bg-leaf-mist overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <span className="inline-block text-[11px] font-bold text-leaf-dark bg-leaf-soft px-3 py-1 rounded-full">
                      {program.schedule}
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink mt-3">
                      {program.title}
                    </h3>
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fasilitas Sekolah */}
        <section id="fasilitas" className="scroll-mt-20 py-14 lg:py-16 bg-cream border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-leaf bg-leaf-soft px-3 py-1 rounded-full">
                Sarana &amp; Prasarana
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Lingkungan Belajar Aman &amp; Nyaman
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Ruang kelas dan area bermain dirancang ramah anak untuk mendukung stimulasi
                motorik, literasi, dan eksplorasi dengan SOP perlindungan anak.
              </p>
              <ul className="space-y-3 text-sm text-ink pt-1">
                {FACILITIES.map((facility) => (
                  <li key={facility.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-leaf shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      <strong>{facility.title}</strong> {facility.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 rounded-3xl overflow-hidden border border-line h-60 bg-white shadow-card">
                <img
                  src="/images/halaman-kelas.jpg"
                  alt="Halaman dan tampak depan ruang kelas TK Dharma Wanita Persatuan Sidomulyo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-line h-48 bg-white shadow-card">
                <img
                  src="/images/program-membaca.jpg"
                  alt="Pojok baca literasi anak"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-line h-48 bg-white shadow-card">
                <img
                  src="/images/program-profesi.jpg"
                  alt="Kegiatan pakaian profesi dan budaya"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Galeri Terkategori */}
        <GallerySection />

        {/* Kontak & Ajakan PMB */}
        <section id="kontak" className="scroll-mt-20 py-14 lg:py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 relative overflow-hidden bg-leaf text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-soft">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/10"
              />
              <div className="relative space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-wider bg-sun text-ink px-3 py-1 rounded-full">
                  Penerimaan Murid Baru TA {SCHOOL_INFO.academicYear}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug pt-1">
                  Daftarkan Putra-Putri Anda Secara Online
                </h2>
                <p className="text-sm text-white/90 leading-relaxed">
                  Proses pendaftaran singkat dan mudah dipahami. Setelah mengisi formulir, orang
                  tua langsung mendapat nomor pendaftaran untuk memantau verifikasi berkas kapan
                  saja.
                </p>
              </div>
              <div className="relative flex flex-wrap gap-3 pt-7">
                <Link
                  href="/pmb"
                  className="inline-flex items-center gap-2 bg-sun hover:bg-sun-hover text-ink text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow transition-colors"
                >
                  Isi Formulir PMB
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pmb/cek-status"
                  className="inline-flex items-center border border-white/40 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors"
                >
                  Cek Status / Lupa Kode
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 border border-line shadow-card space-y-5">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-leaf bg-leaf-soft px-3 py-1 rounded-full">
                  Kontak &amp; Lokasi
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mt-2.5">
                  Kunjungi {SCHOOL_INFO.fullName}
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-leaf-mist text-leaf flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-ink-subtle">Alamat Sekolah</p>
                    <p className="text-ink mt-0.5 leading-relaxed">{SCHOOL_INFO.address}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-leaf-mist text-leaf flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ink-subtle">WhatsApp Resmi</p>
                      <a
                        href={SCHOOL_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-leaf font-bold hover:underline mt-0.5 inline-block"
                      >
                        {SCHOOL_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-xl bg-leaf-mist text-leaf flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ink-subtle">Jam Layanan</p>
                      <p className="text-ink mt-0.5">{SCHOOL_INFO.serviceHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center bg-leaf hover:bg-leaf-hover text-white text-sm font-semibold py-3 px-4 rounded-full transition-colors"
                >
                  Buka Peta Google Maps
                </a>
                <a
                  href={SCHOOL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-leaf-mist border border-line text-leaf-dark hover:border-leaf text-sm font-semibold py-3 px-5 rounded-full transition-colors"
                >
                  Hubungi WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
