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
    <header className="no-print bg-leaf-mist border-b border-line py-7 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-leaf bg-white border border-line px-3 py-1 rounded-full mb-2">
            Area Internal • {session.role === "ADMIN" ? "Admin Sekolah" : "Portal Pendidik"}
          </span>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
            {activeArea === "admin"
              ? "Dashboard Administrasi PMB, Data Murid & Akun Guru"
              : "Penilaian Perkembangan Anak & Cetak Rapor PAUD"}
          </h1>
          <p className="text-xs text-ink-muted mt-1">
            Masuk sebagai <strong className="text-ink">{session.name}</strong>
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
                    ? "inline-flex items-center gap-1.5 bg-leaf hover:bg-leaf-hover text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-card transition-colors"
                    : "inline-flex items-center gap-1.5 bg-white border border-line text-ink hover:border-leaf hover:text-leaf text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                }
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Dashboard Admin
              </Link>
              <Link
                href="/guru"
                className={
                  activeArea === "guru"
                    ? "inline-flex items-center gap-1.5 bg-leaf hover:bg-leaf-hover text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-card transition-colors"
                    : "inline-flex items-center gap-1.5 bg-white border border-line text-ink hover:border-leaf hover:text-leaf text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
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
            className="inline-flex items-center gap-1.5 bg-white border border-line hover:border-coral hover:text-coral text-ink-muted text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            {loggingOut ? "Keluar..." : "Keluar"}
          </button>
        </div>
      </div>
    </header>
  );
}
