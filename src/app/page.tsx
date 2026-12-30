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
        {/* Header + Centered Hero + 4-Panel Photo Strip */}
        <HeroCarousel portalHref={portalHref} />

        {/* Hairline-Divided School Facts Band */}
        <section aria-label="Ringkasan Fakta Sekolah" className="bg-surface border-y border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {SCHOOL_FACTS.map((fact, idx) => {
              const Icon = FACT_ICONS[idx % FACT_ICONS.length];
              return (
                <div
                  key={fact.title}
                  className="py-3.5 sm:py-1 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-canvas border border-line text-accent-text flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-base sm:text-lg font-bold text-brand leading-snug">
                      {fact.title}
                    </p>
                    <p className="text-sm text-ink-muted mt-0.5 leading-snug">{fact.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Prestasi Sekolah (bg-canvas: #FFFFFF) */}
        <AchievementsSection />

        {/* Profil Sekolah, Visi Misi, Pendidik & Kemitraan (bg-surface: #F4F7FB) */}
        <ProfileSection />

        {/* Program Pembelajaran (bg-canvas: #FFFFFF) */}
        <section id="program" className="scroll-mt-20 py-16 lg:py-20 bg-canvas border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold text-accent-text mb-1.5">
                Kurikulum &amp; Kegiatan
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-brand leading-tight">
                Program Pembelajaran
              </h2>
              <div className="w-14 h-1 rounded-full bg-accent mx-auto mt-3" />
              <p className="text-[15px] sm:text-base text-ink-body mt-3 leading-[1.65]">
                Melayani rombongan belajar <strong className="text-brand">TK A (4–5 tahun)</strong>{" "}
                dan <strong className="text-brand">TK B (5–6 tahun)</strong> dengan pendekatan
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
                      <p className="text-xs font-semibold text-accent-text">{program.schedule}</p>
                      <h3 className="text-xl font-bold text-brand mt-1">{program.title}</h3>
                      <p className="text-[15px] text-ink-body mt-2 leading-[1.65]">
                        {program.description}
                      </p>
                    </div>
                    <a
                      href="#galeri"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-accent-text mt-4 transition-colors"
                    >
                      Lihat dokumentasi kegiatan
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Fasilitas & Lingkungan Belajar — 5-Column Photo Mosaic (bg-surface: #F4F7FB) */}
        <FacilitiesMosaicSection />

        {/* Galeri Terkategori — 12 Foto Grid 4x3 (bg-canvas: #FFFFFF) */}
        <GallerySection />

        {/* Kontak & CTA PPDB (bg-surface: #F4F7FB) */}
        <section id="kontak" className="scroll-mt-20 py-16 lg:py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6 sm:gap-8">
            <div className="lg:col-span-6 bg-brand text-white rounded-2xl p-8 sm:p-10 flex flex-col justify-between border-b-4 border-accent">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-accent">
                  Penerimaan Peserta Didik Baru TA {SCHOOL_INFO.academicYear}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                  Pendaftaran Peserta Didik Baru (PPDB) Online
                </h2>
                <p className="text-[15px] text-white/85 leading-[1.65]">
                  Calon orang tua dapat mendaftarkan putra-putrinya secara daring untuk memperoleh
                  nomor pendaftaran dan memantau status verifikasi berkas administrasi.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-8">
                <Link
                  href="/pmb"
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-accent-ink text-[14px] sm:text-[15px] font-bold px-6 py-3 min-h-[46px] rounded-xl transition-colors"
                >
                  Buka Formulir PPDB
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pmb/cek-status"
                  className="inline-flex items-center justify-center border border-white/35 hover:bg-white/10 text-white text-[14px] sm:text-[15px] font-semibold px-5 py-3 min-h-[46px] rounded-xl transition-colors"
                >
                  Cek Status Pendaftaran
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-canvas rounded-2xl p-8 sm:p-10 border border-line flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold text-accent-text">Kontak &amp; Lokasi</p>
                  <h3 className="text-2xl font-bold text-brand mt-1">
                    Kunjungi {SCHOOL_INFO.shortName}
                  </h3>
                </div>

                <div className="space-y-4 text-[15px]">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-surface border border-line text-brand flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-ink-muted">Alamat Sekolah</p>
                      <p className="text-ink-body mt-0.5 leading-relaxed">{SCHOOL_INFO.address}</p>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent-text flex items-center justify-center shrink-0">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-ink-muted">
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
                      <div className="w-10 h-10 rounded-xl bg-surface border border-line text-brand flex items-center justify-center shrink-0">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-ink-muted">Jam Layanan</p>
                        <p className="text-ink-body font-medium mt-0.5">
                          {SCHOOL_INFO.serviceHours}
                        </p>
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
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-brand text-brand hover:bg-brand hover:text-white text-[14px] sm:text-[15px] font-bold py-3 px-5 min-h-[46px] rounded-xl transition-colors"
                >
                  Buka Google Maps
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={SCHOOL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-surface border border-line text-brand hover:border-brand text-[14px] sm:text-[15px] font-semibold py-3 px-5 min-h-[46px] rounded-xl transition-colors"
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
