import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { TopUtilityBar } from "@/components/TopUtilityBar";
import { SchoolEmblem } from "@/components/SchoolEmblem";
import { LoginForm } from "@/components/LoginForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SCHOOL_INFO } from "@/data/schoolData";

export const metadata: Metadata = {
  title: "Masuk Portal Internal",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <TopUtilityBar active="portal" />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
              <div className="w-10 h-10 shrink-0 rounded-md bg-white border border-slate-200 p-1 flex items-center justify-center shadow-sm">
                <SchoolEmblem className="w-8 h-8" />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="font-serif text-sm sm:text-base font-semibold text-navy leading-snug">
                  {SCHOOL_INFO.fullName}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">Buduran, Sidoarjo • Est. 1978</p>
              </div>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-navy transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                Memuat formulir login...
              </div>
            }
          >
            <LoginForm />
          </Suspense>

          <p className="text-center text-xs text-slate-500">
            Orang tua calon murid tidak memerlukan akun. Gunakan menu{" "}
            <Link href="/pmb" className="text-navy font-semibold hover:underline">
              PMB Online
            </Link>{" "}
            atau{" "}
            <Link href="/pmb/cek-status" className="text-navy font-semibold hover:underline">
              Cek Status Pendaftaran
            </Link>
            .
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
