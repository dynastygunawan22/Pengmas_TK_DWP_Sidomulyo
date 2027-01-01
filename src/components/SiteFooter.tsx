import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { SchoolEmblem } from "@/components/SchoolEmblem";

export function SiteFooter() {
  return (
    <footer className="no-print bg-white border-t border-line text-ink-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-leaf-mist border border-line flex items-center justify-center shrink-0">
                <SchoolEmblem className="w-8 h-8" />
              </div>
              <div className="leading-tight">
                <p className="font-display text-sm sm:text-base font-bold text-ink">
                  {SCHOOL_INFO.fullName}
                </p>
                <p className="text-xs text-ink-subtle">
                  NPSN {SCHOOL_INFO.npsn} • Berdiri sejak {SCHOOL_INFO.foundedYear}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-md">
              Membangun fondasi akhlak mulia, kemandirian, kecerdasan, dan kreativitas peserta
              didik usia dini bersama tenaga pendidik tersertifikasi di Kecamatan Buduran, Sidoarjo.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm">
            <p className="font-display font-bold text-ink">Tautan Cepat</p>
            <ul className="space-y-2">
              <li>
                <Link href="/#profil" className="hover:text-leaf transition-colors">
                  Tentang Sekolah
                </Link>
              </li>
              <li>
                <Link href="/pmb" className="hover:text-leaf transition-colors">
                  Formulir PMB Online
                </Link>
              </li>
              <li>
                <Link href="/pmb/cek-status" className="hover:text-leaf transition-colors">
                  Cek Status &amp; Lupa Kode PMB
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-leaf transition-colors">
                  Portal Guru &amp; Admin
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
            <p className="font-display font-bold text-ink">Kontak &amp; Alamat</p>
            <div className="space-y-2 text-xs leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-leaf shrink-0 mt-0.5" />
                <span>{SCHOOL_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-leaf shrink-0" />
                <a
                  href={SCHOOL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-leaf hover:underline"
                >
                  WhatsApp: {SCHOOL_INFO.whatsappDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-leaf shrink-0" />
                <span>{SCHOOL_INFO.serviceHours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-subtle text-center sm:text-left">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.fullName}</p>
          <p>Sistem Informasi Sekolah — Pengabdian kepada Masyarakat Telkom University</p>
        </div>
      </div>
    </footer>
  );
}
