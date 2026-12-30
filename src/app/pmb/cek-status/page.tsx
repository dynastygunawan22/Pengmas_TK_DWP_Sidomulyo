import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, FilePlus2 } from "lucide-react";
import { getSession } from "@/lib/auth";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { SiteFooter } from "@/components/SiteFooter";
import { CekStatusClient } from "@/components/pmb/CekStatusClient";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "Cek Status Pendaftaran PMB",
};

export default async function CekStatusPage() {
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

      <header className="bg-brand text-white py-10 border-b-4 border-accent">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-light">
              Pelacakan Administrasi • PMB Online
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              Cek Status Pendaftaran
            </h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              {SCHOOL_INFO.fullName} • Tahun Ajaran {SCHOOL_INFO.academicYear}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start">
            <Link
              href="/pmb"
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              Daftar Baru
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
        <Suspense
          fallback={
            <div className="max-w-3xl mx-auto px-4 mt-8">
              <div className="bg-white rounded-3xl border border-line p-8 text-center text-sm text-ink-muted">
                Memuat pelacak status pendaftaran...
              </div>
            </div>
          }
        >
          <CekStatusClient />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}
