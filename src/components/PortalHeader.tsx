"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogOut, ShieldCheck, BookOpenCheck } from "lucide-react";
import type { SessionPayload } from "@/lib/auth";

interface PortalHeaderProps {
  session: SessionPayload;
  activeArea: "admin" | "guru";
}

export function PortalHeader({ session, activeArea }: PortalHeaderProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <header className="no-print bg-navy text-white py-7 border-b-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gold">
            Area Internal Terbatas • {session.role === "ADMIN" ? "Admin Sekolah" : "Portal Pendidik"}
          </p>
          <h1 className="text-xl sm:text-2xl font-bold mt-1">
            {activeArea === "admin"
              ? "Dashboard Administrasi PMB, Data Murid & Akun Guru"
              : "Penilaian Perkembangan Anak & Cetak Rapor PAUD"}
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Masuk sebagai <strong className="text-white">{session.name}</strong>
            {session.jabatan ? ` — ${session.jabatan}` : ""}
            {session.rombel ? ` (${session.rombel})` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {session.role === "ADMIN" && (
            <>
              <Link
                href="/admin"
                className={
                  activeArea === "admin"
                    ? "inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-white text-xs font-bold px-4 py-2 rounded transition-colors"
                    : "inline-flex items-center gap-1.5 border border-white/30 text-white hover:bg-white/10 text-xs font-semibold px-4 py-2 rounded transition-colors"
                }
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Dashboard Admin
              </Link>
              <Link
                href="/guru"
                className={
                  activeArea === "guru"
                    ? "inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-white text-xs font-bold px-4 py-2 rounded transition-colors"
                    : "inline-flex items-center gap-1.5 border border-white/30 text-white hover:bg-white/10 text-xs font-semibold px-4 py-2 rounded transition-colors"
                }
              >
                <BookOpenCheck className="w-3.5 h-3.5" />
                Halaman Rapor Guru
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-1.5 border border-white/25 hover:bg-white/10 text-slate-200 hover:text-white text-xs font-medium px-3.5 py-2 rounded transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            {loggingOut ? "Keluar..." : "Keluar"}
          </button>
        </div>
      </div>
    </header>
  );
}
