import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, FilePlus2 } from "lucide-react";
import { getSession } from "@/lib/auth";
import { SiteHeader } from "@/components/SiteHeader";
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
    <div className="min-h-screen flex flex-col bg-cream">
      <SiteHeader active="status" portalHref={portalHref} portalLabel={portalLabel} />

      <section className="bg-leaf-mist border-b border-line py-9 sm:py-11">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-leaf bg-white border border-line px-3 py-1 rounded-full mb-2">
              Pelacakan Pendaftaran • TA {SCHOOL_INFO.academicYear}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Cek Status &amp; Lupa Nomor PMB
            </h1>
            <p className="text-xs sm:text-sm text-ink-muted mt-1">
              {SCHOOL_INFO.fullName} — Pantau progres verifikasi berkas putra-putri Anda.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start">
            <Link
              href="/pmb"
              className="inline-flex items-center gap-1.5 bg-leaf hover:bg-leaf-hover text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-card transition-colors"
            >
              <FilePlus2 className="w-3.5 h-3.5" />
              Daftar Baru
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-line hover:border-leaf text-ink-muted hover:text-leaf px-4 py-2.5 rounded-full transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </Link>
          </div>
        </div>
      </section>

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
