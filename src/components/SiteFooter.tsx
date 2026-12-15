import { SCHOOL_INFO } from "@/data/schoolData";

export function SiteFooter() {
  return (
    <footer className="no-print bg-navy text-slate-300 py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left">
        <p>
          <strong className="text-white">{SCHOOL_INFO.fullName}</strong> • Buduran, Sidoarjo
          (NPSN {SCHOOL_INFO.npsn})
        </p>
        <p>Sistem Informasi Sekolah — Pengabdian kepada Masyarakat Telkom University</p>
      </div>
    </footer>
  );
}
