import Link from "next/link";
import {
  CalendarCheck,
  Award,
  ShieldCheck,
  BookOpenCheck,
  ArrowUpRight,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
} from "lucide-react";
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

const FACT_ICONS = [CalendarCheck, Award, ShieldCheck, BookOpenCheck] as const;

export default async function HomePage() {
  const session = await getSession();
  const portalHref = session ? (session.role === "ADMIN" ? "/admin" : "/guru") : "/login";
  const portalLabel = session
    ? session.role === "ADMIN"
      ? "Portal Admin"
      : "Portal Guru"
    : "Portal Guru & Admin";

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <TopUtilityBar active="public" portalHref={portalHref} portalLabel={portalLabel} />

      <main className="flex-1">
        {/* Sticky Clean Header + Asymmetric Editorial Bento Hero */}
        <HeroCarousel portalHref={portalHref} />

        {/* Strip Ringkasan Fakta Sekolah */}
        <section aria-label="Ringkasan Fakta Sekolah" className="bg-white border-y border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SCHOOL_FACTS.map((fact, idx) => {
              const Icon = FACT_ICONS[idx % FACT_ICONS.length];
              const isWarm = idx % 2 === 1;
              return (
                <div
                  key={fact.title}
                  className="rounded-2xl bg-canvas border border-line p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isWarm ? "bg-accent-soft text-accent-text" : "bg-brand-tint text-brand"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-display text-base sm:text-lg font-bold text-ink">
                      {fact.title}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5 leading-snug">{fact.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Prestasi Sekolah */}
        <AchievementsSection />

        {/* Profil Sekolah, Visi Misi, Pendidik & Kemitraan */}
        <ProfileSection />

        {/* Program & Kegiatan */}
        <section id="program" className="scroll-mt-20 py-16 lg:py-20 bg-white border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent-text mb-1.5">
                  Kurikulum &amp; Kegiatan
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Program Pembelajaran
                </h2>
                <div className="w-14 h-1 rounded-full bg-accent mt-3" />
              </div>
              <p className="text-sm text-ink-muted max-w-md leading-relaxed">
                Melayani rombongan belajar <strong className="text-ink">TK A (4–5 tahun)</strong>{" "}
                dan <strong className="text-ink">TK B (5–6 tahun)</strong> dengan pendekatan
                bermain bermakna.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PROGRAMS.map((program) => (
                <div
                  key={program.title}
                  className="rounded-3xl border border-line bg-canvas p-3 flex flex-col hover:border-brand transition-colors"
                >
                  <div className="h-48 rounded-2xl overflow-hidden bg-surface">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 pt-5 flex-1 flex flex-col">
                    <span className="inline-flex self-start text-[11px] font-bold text-accent-text bg-accent-soft px-3 py-1 rounded-full uppercase tracking-wide">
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

        {/* Fasilitas (Bento Visual Grid) */}
        <section id="fasilitas" className="scroll-mt-20 py-16 lg:py-20 bg-canvas border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent-text mb-1.5">
                  Sarana &amp; Prasarana
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Lingkungan Belajar Aman &amp; Nyaman
                </h2>
                <div className="w-14 h-1 rounded-full bg-accent mt-3" />
              </div>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Ruang belajar dan area bermain dirancang fleksibel untuk mendukung stimulasi
                motorik, literasi, dan eksplorasi anak dengan SOP perlindungan anak.
              </p>
              <ul className="space-y-3 text-sm text-ink-muted">
                {FACILITIES.map((facility) => (
                  <li
                    key={facility.title}
                    className="flex items-start gap-3 rounded-2xl bg-white border border-line p-3.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      <strong className="text-ink">{facility.title}</strong> {facility.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-12 gap-4">
              <div className="sm:col-span-12 rounded-3xl bg-white p-2.5 border border-line shadow-sm">
                <div className="rounded-2xl overflow-hidden h-60 sm:h-64">
                  <img
                    src="/images/halaman-kelas.jpg"
                    alt="Halaman dan tampak depan ruang kelas TK Dharma Wanita Persatuan Sidomulyo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="sm:col-span-5 rounded-3xl bg-white p-2.5 border border-line">
                <div className="rounded-2xl overflow-hidden h-44">
                  <img
                    src="/images/program-membaca.jpg"
                    alt="Pojok baca literasi anak"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="sm:col-span-4 rounded-3xl bg-white p-2.5 border border-line">
                <div className="rounded-2xl overflow-hidden h-44">
                  <img
                    src="/images/program-profesi.jpg"
                    alt="Kegiatan pakaian profesi dan budaya"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="sm:col-span-3 grid grid-cols-2 sm:grid-cols-1 gap-3">
                <div className="rounded-2xl bg-brand text-white p-4 flex flex-col justify-center">
                  <p className="font-display text-2xl font-extrabold leading-none">6</p>
                  <p className="text-[11px] text-white/80 mt-1.5 leading-snug">
                    Ruang Kelas Fleksibel
                  </p>
                </div>
                <div className="rounded-2xl bg-accent text-white p-4 flex flex-col justify-center">
                  <p className="font-display text-xl font-extrabold leading-none">2 Area</p>
                  <p className="text-[11px] text-white/90 mt-1.5 leading-snug">
                    Playground Indoor &amp; Outdoor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Galeri Terkategori */}
        <GallerySection />

        {/* Kontak & CTA PMB */}
        <section id="kontak" className="scroll-mt-20 py-16 lg:py-20 bg-canvas">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-6 relative overflow-hidden bg-brand text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between border-b-4 border-accent shadow-sm">
              <svg
                viewBox="0 0 200 200"
                className="absolute -right-10 -top-10 w-48 h-48 text-white/10 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="52" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
              </svg>

              <div className="space-y-3 relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  Penerimaan Murid Baru TA {SCHOOL_INFO.academicYear}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                  Pendaftaran Murid Baru Online (PMB)
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                  Calon orang tua dapat mendaftarkan putra-putrinya secara daring untuk memperoleh
                  nomor pendaftaran dan memantau status verifikasi berkas administrasi.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-8 relative z-10">
                <Link
                  href="/pmb"
                  className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-colors"
                >
                  Buka Formulir PMB
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pmb/cek-status"
                  className="inline-flex items-center border border-white/35 hover:bg-white/10 text-white text-xs sm:text-sm font-medium px-5 py-3 rounded-full transition-colors"
                >
                  Cek Status Pendaftaran
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 border border-line flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent-text">
                    Kontak &amp; Lokasi
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mt-1">
                    Kunjungi {SCHOOL_INFO.shortName}
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-brand-tint text-brand flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-subtle">Alamat Sekolah</p>
                      <p className="text-ink mt-0.5 leading-relaxed">{SCHOOL_INFO.address}</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-accent-soft text-accent-text flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-ink-subtle">
                          Telepon / WhatsApp Resmi
                        </p>
                        <a
                          href={SCHOOL_INFO.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand font-bold hover:underline mt-0.5 inline-block"
                        >
                          {SCHOOL_INFO.whatsappDisplay}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-brand-tint text-brand flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-ink-subtle">Jam Layanan</p>
                        <p className="text-ink font-medium mt-0.5">{SCHOOL_INFO.serviceHours}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 border border-brand text-brand hover:bg-brand hover:text-white text-sm font-semibold py-2.5 px-5 rounded-full transition-colors"
                >
                  Buka Google Maps
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={SCHOOL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-surface border border-line text-ink hover:border-brand hover:text-brand text-sm font-semibold py-2.5 px-5 rounded-full transition-colors"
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
