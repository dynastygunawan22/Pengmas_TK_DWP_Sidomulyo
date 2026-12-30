import Link from "next/link";
import {
  CalendarCheck,
  Award,
  ShieldCheck,
  BookOpenCheck,
  ArrowRight,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { SCHOOL_INFO, SCHOOL_FACTS, PROGRAMS } from "@/data/schoolData";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroCarousel } from "@/components/public/HeroCarousel";
import { AchievementsSection } from "@/components/public/AchievementsSection";
import { ProfileSection } from "@/components/public/ProfileSection";
import { FacilitiesMosaicSection } from "@/components/public/FacilitiesMosaicSection";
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
        {/* Editorial Header + Centered Hero + 4-Panel Photo Strip */}
        <HeroCarousel portalHref={portalHref} />

        {/* Hairline-Divided School Facts Band */}
        <section aria-label="Ringkasan Fakta Sekolah" className="bg-white border-y border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {SCHOOL_FACTS.map((fact, idx) => {
              const Icon = FACT_ICONS[idx % FACT_ICONS.length];
              return (
                <div
                  key={fact.title}
                  className="py-3 sm:py-1 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-canvas border border-line text-accent-text flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-bold text-brand leading-snug">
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

        {/* Program Pembelajaran — Reference 2 Open 3-Column Editorial Layout */}
        <section id="program" className="scroll-mt-20 py-16 lg:py-20 bg-white border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-text mb-2">
                Kurikulum &amp; Kegiatan
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-brand leading-tight">
                Program Pembelajaran
              </h2>
              <p className="font-serif italic text-base sm:text-lg text-ink-muted mt-2 leading-relaxed">
                Melayani rombongan belajar <strong className="text-ink">TK A (4–5 tahun)</strong>{" "}
                dan <strong className="text-ink">TK B (5–6 tahun)</strong> dengan pendekatan
                bermain bermakna.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
              {PROGRAMS.map((program) => (
                <article key={program.title} className="flex flex-col">
                  <div className="aspect-[16/10] rounded-xl overflow-hidden border border-line bg-surface">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="pt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                        {program.schedule}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-brand mt-1">
                        {program.title}
                      </h3>
                      <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                        {program.description}
                      </p>
                    </div>
                    <a
                      href="#galeri"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-text hover:text-brand mt-4 transition-colors"
                    >
                      Lihat dokumentasi kegiatan
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Fasilitas & Lingkungan Belajar — Reference 2 5-Column Photo Mosaic */}
        <FacilitiesMosaicSection />

        {/* Galeri Terkategori */}
        <GallerySection />

        {/* Kontak & CTA PMB */}
        <section id="kontak" className="scroll-mt-20 py-16 lg:py-20 bg-canvas">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-6 bg-brand text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between border-b-4 border-accent">
              <div className="space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-light">
                  Penerimaan Murid Baru TA {SCHOOL_INFO.academicYear}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-snug">
                  Pendaftaran Murid Baru Online (PMB)
                </h2>
                <p className="text-sm text-white/80 leading-relaxed">
                  Calon orang tua dapat mendaftarkan putra-putrinya secara daring untuk memperoleh
                  nomor pendaftaran dan memantau status verifikasi berkas administrasi.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-8">
                <Link
                  href="/pmb"
                  className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Buka Formulir PMB
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pmb/cek-status"
                  className="inline-flex items-center border border-white/35 hover:bg-white/10 text-white text-xs sm:text-sm font-medium px-5 py-3 rounded-lg transition-colors"
                >
                  Cek Status Pendaftaran
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl p-8 sm:p-10 border border-line flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-text">
                    Kontak &amp; Lokasi
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-brand mt-1">
                    Kunjungi {SCHOOL_INFO.shortName}
                  </h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-canvas border border-line text-brand flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-subtle">Alamat Sekolah</p>
                      <p className="text-ink mt-0.5 leading-relaxed">{SCHOOL_INFO.address}</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent-text flex items-center justify-center shrink-0">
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
                      <div className="w-9 h-9 rounded-lg bg-canvas border border-line text-brand flex items-center justify-center shrink-0">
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
                  className="flex-1 inline-flex items-center justify-center gap-1.5 border border-brand text-brand hover:bg-brand hover:text-white text-sm font-semibold py-2.5 px-5 rounded-lg transition-colors"
                >
                  Buka Google Maps
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={SCHOOL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-canvas border border-line text-ink hover:border-brand hover:text-brand text-sm font-semibold py-2.5 px-5 rounded-lg transition-colors"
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
