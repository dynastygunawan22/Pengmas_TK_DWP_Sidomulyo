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
    <header className="no-print bg-brand text-white py-7 border-b-4 border-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wide text-accent">
            Area Internal Terbatas • {session.role === "ADMIN" ? "Admin Sekolah" : "Portal Pendidik"}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold mt-1">
            {activeArea === "admin"
              ? "Dashboard Administrasi PPDB, Data Murid & Akun Guru"
              : "Penilaian Perkembangan Anak & Cetak Rapor PAUD"}
          </h1>
          <p className="text-sm text-white/80 mt-1">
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
                    ? "inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-bold px-4 py-2.5 min-h-[42px] rounded-xl transition-colors"
                    : "inline-flex items-center gap-1.5 border border-white/30 text-white hover:bg-white/10 text-sm font-semibold px-4 py-2.5 min-h-[42px] rounded-xl transition-colors"
                }
              >
                <ShieldCheck className="w-4 h-4" />
                Dashboard Admin
              </Link>
              <Link
                href="/guru"
                className={
                  activeArea === "guru"
                    ? "inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-bold px-4 py-2.5 min-h-[42px] rounded-xl transition-colors"
                    : "inline-flex items-center gap-1.5 border border-white/30 text-white hover:bg-white/10 text-sm font-semibold px-4 py-2.5 min-h-[42px] rounded-xl transition-colors"
                }
              >
                <BookOpenCheck className="w-4 h-4" />
                Halaman Rapor Guru
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="inline-flex items-center gap-1.5 border border-white/30 hover:bg-white/10 text-white text-sm font-semibold px-4 py-2.5 min-h-[42px] rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            {loggingOut ? "Keluar..." : "Keluar"}
          </button>
        </div>
      </div>
    </header>
  );
}
