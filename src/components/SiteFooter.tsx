import Link from "next/link";
import { SCHOOL_INFO } from "@/data/schoolData";
import { SchoolEmblem } from "@/components/SchoolEmblem";

export function SiteFooter() {
  return (
    <footer className="no-print bg-brand-deep text-white/75 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-8 md:grid-cols-12 items-start pb-8 border-b border-white/10">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/95 p-1 flex items-center justify-center shrink-0">
                <SchoolEmblem className="w-7 h-7" />
              </div>
              <div>
                <p className="font-display text-sm sm:text-base font-bold text-white">
                  {SCHOOL_INFO.fullName}
                </p>
                <p className="text-xs text-white/65">
                  NPSN {SCHOOL_INFO.npsn} • Berdiri Sejak {SCHOOL_INFO.foundedYear}
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-white/70 max-w-md">{SCHOOL_INFO.address}</p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="font-display font-bold uppercase tracking-wider text-white text-[11px]">
              Navigasi Sekolah
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link href="/#profil" className="hover:text-accent transition-colors">
                  Profil Lembaga
                </Link>
              </li>
              <li>
                <Link href="/#prestasi" className="hover:text-accent transition-colors">
                  Prestasi Peserta Didik
                </Link>
              </li>
              <li>
                <Link href="/#program" className="hover:text-accent transition-colors">
                  Program Pembelajaran
                </Link>
              </li>
              <li>
                <Link href="/#galeri" className="hover:text-accent transition-colors">
                  Galeri Dokumentasi
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <p className="font-display font-bold uppercase tracking-wider text-white text-[11px]">
              Layanan &amp; Portal
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link href="/pmb" className="hover:text-accent transition-colors">
                  Pendaftaran Murid Baru (PMB)
                </Link>
              </li>
              <li>
                <Link href="/pmb/cek-status" className="hover:text-accent transition-colors">
                  Cek Status Pendaftaran
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-accent transition-colors">
                  Portal Guru &amp; Admin
                </Link>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  WhatsApp: {SCHOOL_INFO.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left text-white/65">
          <p>
            <strong className="text-white">{SCHOOL_INFO.fullName}</strong> • Buduran, Sidoarjo
            (NPSN {SCHOOL_INFO.npsn})
          </p>
          <p>Sistem Informasi Sekolah — Pengabdian kepada Masyarakat Telkom University</p>
        </div>
      </div>
    </footer>
  );
}
