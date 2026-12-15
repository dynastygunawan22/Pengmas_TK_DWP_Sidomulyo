import Link from "next/link";
import { getSession } from "@/lib/auth";
import {
  SCHOOL_INFO,
  SCHOOL_FACTS,
  PROGRAMS,
  FACILITIES,
} from "@/data/schoolData";
import { TopUtilityBar } from "@/components/TopUtilityBar";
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
    <div className="min-h-screen flex flex-col bg-white">
      <TopUtilityBar active="public" portalHref={portalHref} portalLabel={portalLabel} />

      <main className="flex-1">
        {/* Hero Carousel + Transparent Overlay Navbar */}
        <HeroCarousel portalHref={portalHref} />

        {/* Strip Ringkasan Fakta Sekolah */}
        <div className="bg-surface border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {SCHOOL_FACTS.map((fact) => (
              <div key={fact.title} className="border-l-2 border-gold pl-4">
                <p className="text-lg sm:text-xl font-bold text-navy">{fact.title}</p>
                <p className="text-xs text-slate-600 mt-0.5">{fact.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Prestasi Sekolah */}
        <AchievementsSection />

        {/* Profil Sekolah, Visi Misi, Pendidik & Kemitraan */}
        <ProfileSection />

        {/* Program & Kegiatan */}
        <section id="program" className="py-16 lg:py-20 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-text mb-1.5">
                  Kurikulum &amp; Kegiatan
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy">Program Pembelajaran</h2>
                <div className="w-14 h-0.5 bg-gold mt-3" />
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                Melayani rombongan belajar <strong>TK A (4–5 tahun)</strong> dan{" "}
                <strong>TK B (5–6 tahun)</strong> dengan pendekatan bermain bermakna.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PROGRAMS.map((program) => (
                <div
                  key={program.title}
                  className="rounded-xl border border-slate-200 bg-surface overflow-hidden flex flex-col"
                >
                  <div className="h-48 bg-slate-200">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <p className="text-xs font-semibold text-gold-text uppercase">
                      {program.schedule}
                    </p>
                    <h3 className="text-lg font-bold text-navy mt-1">{program.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {program.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fasilitas */}
        <section id="fasilitas" className="py-16 lg:py-20 bg-surface border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-text">
                Sarana &amp; Prasarana
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-navy">
                Lingkungan Belajar Aman &amp; Nyaman
              </h2>
              <div className="w-14 h-0.5 bg-gold" />
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                Ruang belajar dan area bermain dirancang fleksibel untuk mendukung stimulasi
                motorik, literasi, dan eksplorasi anak dengan SOP perlindungan anak.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
                {FACILITIES.map((facility) => (
                  <li key={facility.title} className="flex gap-2.5">
                    <span className="text-gold-text font-bold">▪</span>
                    <span>
                      <strong>{facility.title}</strong> {facility.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 rounded-xl overflow-hidden border border-slate-200 h-60 bg-white">
                <img
                  src="/images/halaman-kelas.jpg"
                  alt="Halaman dan tampak depan ruang kelas TK Dharma Wanita Persatuan Sidomulyo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-200 h-48 bg-white">
                <img
                  src="/images/program-membaca.jpg"
                  alt="Pojok baca literasi anak"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-slate-200 h-48 bg-white">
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

        {/* Kontak & CTA PMB */}
        <section id="kontak" className="py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-navy text-white rounded-xl p-8 sm:p-10 flex flex-col justify-between border-t-4 border-gold">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-gold">
                  Penerimaan Murid Baru TA {SCHOOL_INFO.academicYear}
                </p>
                <h2 className="text-2xl font-bold leading-snug">
                  Pendaftaran Murid Baru Online (PMB)
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Calon orang tua dapat mendaftarkan putra-putrinya secara daring untuk memperoleh
                  nomor pendaftaran dan memantau status verifikasi berkas administrasi.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-7">
                <Link
                  href="/pmb"
                  className="bg-gold hover:bg-gold-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-3 rounded transition-colors"
                >
                  Buka Formulir PMB
                </Link>
                <Link
                  href="/pmb/cek-status"
                  className="border border-white/35 hover:bg-white/10 text-white text-xs sm:text-sm font-medium px-5 py-3 rounded transition-colors"
                >
                  Cek Status Pendaftaran
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-xl p-8 sm:p-10 border border-slate-200 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-text">
                  Kontak &amp; Lokasi
                </p>
                <h3 className="text-xl font-bold text-navy mt-1">
                  Kunjungi {SCHOOL_INFO.shortName}
                </h3>
              </div>
              <div className="space-y-3.5 text-sm">
                <div>
                  <p className="text-xs font-medium text-slate-500">Alamat Sekolah</p>
                  <p className="text-slate-800 mt-0.5">{SCHOOL_INFO.address}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Telepon / WhatsApp Resmi
                    </p>
                    <a
                      href={SCHOOL_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-navy font-semibold hover:underline mt-0.5 inline-block"
                    >
                      {SCHOOL_INFO.whatsappDisplay}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Jam Layanan</p>
                    <p className="text-slate-800 mt-0.5">{SCHOOL_INFO.serviceHours}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center border border-navy text-navy hover:bg-navy hover:text-white text-sm font-semibold py-2.5 px-4 rounded transition-colors"
                >
                  Buka Google Maps
                </a>
                <a
                  href={SCHOOL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-surface border border-slate-300 text-slate-700 hover:border-navy hover:text-navy text-sm font-medium py-2.5 px-4 rounded transition-colors"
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
