import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { LoginForm } from "@/components/LoginForm";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Masuk Portal Internal",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <SiteHeader active="portal" />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 bg-leaf-mist/50">
        <div className="w-full max-w-md space-y-5">
          <Suspense
            fallback={
              <div className="bg-white rounded-3xl border border-line p-8 text-center text-sm text-ink-muted shadow-card">
                Memuat formulir masuk...
              </div>
            }
          >
            <LoginForm />
          </Suspense>

          <p className="text-center text-xs text-ink-muted leading-relaxed">
            Orang tua calon murid tidak memerlukan akun login. Gunakan menu{" "}
            <Link href="/pmb" className="text-leaf font-bold hover:underline">
              PMB Online
            </Link>{" "}
            atau{" "}
            <Link href="/pmb/cek-status" className="text-leaf font-bold hover:underline">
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
