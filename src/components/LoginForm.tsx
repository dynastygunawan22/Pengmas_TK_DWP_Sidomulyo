"use client";

import { useState, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, User, AlertCircle, Eye, EyeOff } from "lucide-react";
import { SchoolEmblem } from "@/components/SchoolEmblem";
import { SCHOOL_INFO } from "@/data/schoolData";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal masuk. Periksa kembali kredensial Anda.");
        setLoading(false);
        return;
      }

      const safeRedirect =
        redirectParam &&
        (redirectParam.startsWith("/admin") || redirectParam.startsWith("/guru"))
          ? redirectParam
          : data.redirectTo;

      router.push(safeRedirect);
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server. Coba beberapa saat lagi.");
      setLoading(false);
    }
  }

  function fillDemoAccount(demoUser: string, demoPass: string) {
    setUsername(demoUser);
    setPassword(demoPass);
    setError(null);
  }

  return (
    <div className="bg-white rounded-3xl border border-line shadow-soft p-6 sm:p-8">
      <div className="text-center mb-6">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-leaf-mist border border-line flex items-center justify-center mb-3">
          <SchoolEmblem className="w-10 h-10" />
        </div>
        <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-leaf bg-leaf-soft px-3 py-1 rounded-full">
          Area Internal Sekolah
        </span>
        <h1 className="font-display text-2xl font-extrabold text-ink mt-2">
          Masuk Portal Guru &amp; Admin
        </h1>
        <p className="text-xs text-ink-muted mt-1 leading-relaxed">
          Khusus Admin dan Tenaga Pendidik {SCHOOL_INFO.fullName}.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-2xl border border-coral/30 bg-coral-soft px-4 py-3 text-xs text-rose-900"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-coral" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-xs font-semibold text-ink mb-1.5">
            Username
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Contoh: admin atau nurul.kusmiati"
              className="w-full rounded-xl border border-line bg-cream/60 pl-10 pr-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="block text-xs font-semibold text-ink mb-1.5">
            Kata Sandi
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full rounded-xl border border-line bg-cream/60 pl-10 pr-10 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-leaf hover:bg-leaf-hover disabled:opacity-60 text-white text-sm font-bold py-3.5 px-5 rounded-full shadow-card transition-colors"
        >
          {loading ? "Memverifikasi..." : "Masuk ke Portal"}
        </button>
      </form>

      {/* Akun Uji Coba Pengembangan */}
      <div className="mt-6 pt-5 border-t border-line">
        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-subtle mb-2.5">
          Akun Uji Coba (Klik untuk mengisi cepat)
        </p>
        <div className="grid sm:grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            onClick={() => fillDemoAccount("admin", "admin123")}
            className="text-left rounded-xl border border-line bg-cream hover:border-leaf hover:bg-leaf-mist px-3 py-2.5 transition-colors"
          >
            <p className="font-bold text-leaf-dark">Admin / Kepala TK</p>
            <p className="text-ink-subtle mt-0.5">admin • admin123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("nurul.kusmiati", "guru123")}
            className="text-left rounded-xl border border-line bg-cream hover:border-leaf hover:bg-leaf-mist px-3 py-2.5 transition-colors"
          >
            <p className="font-bold text-leaf-dark">Guru Kelompok A-1</p>
            <p className="text-ink-subtle mt-0.5">nurul.kusmiati • guru123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("indah.luluk", "guru123")}
            className="text-left rounded-xl border border-line bg-cream hover:border-leaf hover:bg-leaf-mist px-3 py-2.5 transition-colors"
          >
            <p className="font-bold text-leaf-dark">Guru Kelompok A-2</p>
            <p className="text-ink-subtle mt-0.5">indah.luluk • guru123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("nurul.istiqomah", "guru123")}
            className="text-left rounded-xl border border-line bg-cream hover:border-leaf hover:bg-leaf-mist px-3 py-2.5 transition-colors"
          >
            <p className="font-bold text-leaf-dark">Guru Kelompok B</p>
            <p className="text-ink-subtle mt-0.5">nurul.istiqomah • guru123</p>
          </button>
        </div>
      </div>
    </div>
  );
}
