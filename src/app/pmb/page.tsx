import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Search } from "lucide-react";
import { getSession } from "@/lib/auth";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { SiteFooter } from "@/components/SiteFooter";
import { PmbFormClient } from "@/components/pmb/PmbFormClient";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "PPDB Online — Pendaftaran Peserta Didik Baru",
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
    <div className="min-h-screen flex flex-col bg-surface">
      <TopUtilityBar active="ppdb" portalHref={portalHref} portalLabel={portalLabel} />

      <header className="no-print bg-brand text-white py-10 border-b-4 border-accent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-accent">
              Penerimaan Peserta Didik Baru • Modul PPDB Online
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1">
              Pendaftaran Calon Peserta Didik
            </h1>
            <p className="text-sm text-white/80 mt-1">
              {SCHOOL_INFO.fullName} • Tahun Ajaran {SCHOOL_INFO.academicYear}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start">
            <Link
              href="/pmb/cek-status"
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-accent-ink text-sm font-bold px-4 py-2.5 min-h-[42px] rounded-xl transition-colors"
            >
              <Search className="w-4 h-4" />
              Cek Status
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold border border-white/30 hover:bg-white/10 text-white px-4 py-2.5 min-h-[42px] rounded-xl transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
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
