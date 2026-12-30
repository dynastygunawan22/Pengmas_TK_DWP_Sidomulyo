import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { SchoolEmblem } from "@/components/SchoolEmblem";

export function SiteFooter() {
  return (
    <footer className="no-print bg-brand text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid gap-8 md:grid-cols-12 items-start pb-9 border-b border-white/15">
          {/* Brand & Identity */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-canvas p-1 flex items-center justify-center shrink-0">
                <SchoolEmblem className="w-7 h-7" />
              </div>
              <div>
                <p className="font-serif text-base sm:text-lg font-bold tracking-wide text-white leading-snug">
                  {SCHOOL_INFO.fullName}
                </p>
                <p className="text-[11px] uppercase tracking-widest text-white/65">
                  Buduran, Sidoarjo • Est. {SCHOOL_INFO.foundedYear}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-white/70 max-w-sm">{SCHOOL_INFO.address}</p>
          </div>

          {/* Nav Column 1 */}
          <div className="md:col-span-2 space-y-2 text-[11px] uppercase tracking-wider">
            <p className="font-semibold text-white/50 mb-3">Profil &amp; Program</p>
            <ul className="space-y-2">
              <li>
                <Link href="/#profil" className="hover:text-accent-light transition-colors">
                  Profil Lembaga
                </Link>
              </li>
              <li>
                <Link href="/#prestasi" className="hover:text-accent-light transition-colors">
                  Prestasi
                </Link>
              </li>
              <li>
                <Link href="/#program" className="hover:text-accent-light transition-colors">
                  Program
                </Link>
              </li>
              <li>
                <Link href="/#fasilitas" className="hover:text-accent-light transition-colors">
                  Fasilitas
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div className="md:col-span-2 space-y-2 text-[11px] uppercase tracking-wider">
            <p className="font-semibold text-white/50 mb-3">Layanan &amp; Portal</p>
            <ul className="space-y-2">
              <li>
                <Link href="/#galeri" className="hover:text-accent-light transition-colors">
                  Galeri Kegiatan
                </Link>
              </li>
              <li>
                <Link href="/pmb" className="hover:text-accent-light transition-colors">
                  PMB Online
                </Link>
              </li>
              <li>
                <Link href="/pmb/cek-status" className="hover:text-accent-light transition-colors">
                  Cek Status
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-accent-light transition-colors">
                  Portal Guru &amp; Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Editorial PMB Invitation CTA */}
          <div className="md:col-span-4 md:text-right space-y-3">
            <p className="font-serif italic text-base sm:text-lg text-white/95 leading-snug">
              Penerimaan Murid Baru Tahun Ajaran {SCHOOL_INFO.academicYear} telah dibuka.
            </p>
            <div className="flex flex-wrap md:justify-end gap-2.5">
              <Link
                href="/pmb"
                className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Daftar PMB Online
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href={SCHOOL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-white/25 hover:bg-white/10 text-white text-xs font-medium px-4 py-2.5 rounded-lg transition-colors"
              >
                WhatsApp Sekolah
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left text-white/65">
          <p>
            {SCHOOL_INFO.whatsappDisplay} • <strong className="text-white">{SCHOOL_INFO.fullName}</strong>{" "}
            • NPSN {SCHOOL_INFO.npsn}
          </p>
          <p>Sistem Informasi Sekolah — Pengabdian kepada Masyarakat Telkom University</p>
        </div>
      </div>
    </footer>
  );
}
