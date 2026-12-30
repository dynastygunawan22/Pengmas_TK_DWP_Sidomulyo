import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Search } from "lucide-react";
import { getSession } from "@/lib/auth";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { SiteFooter } from "@/components/SiteFooter";
import { PmbFormClient } from "@/components/pmb/PmbFormClient";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "PMB Online — Pendaftaran Murid Baru",
};

export default async function PmbPage() {
  const session = await getSession();
  const portalHref = session ? (session.role === "ADMIN" ? "/admin" : "/guru") : "/login";
  const portalLabel = session
    ? session.role === "ADMIN"
      ? "Portal Admin"
      : "Portal Guru"
    : "Portal Guru & Admin";

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <TopUtilityBar active="pmb" portalHref={portalHref} portalLabel={portalLabel} />

      <header className="no-print bg-brand text-white py-10 border-b-4 border-accent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Penerimaan Murid Baru • Modul PMB Online
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              Pendaftaran Calon Peserta Didik
            </h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              {SCHOOL_INFO.fullName} • Tahun Ajaran {SCHOOL_INFO.academicYear}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start">
            <Link
              href="/pmb/cek-status"
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              Cek Status
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold border border-white/30 hover:bg-white/10 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-14">
        <PmbFormClient />
      </main>

      <SiteFooter />
    </div>
  );
}
