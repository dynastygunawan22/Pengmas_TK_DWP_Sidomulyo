"use client";

import { useState, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, User, AlertCircle, Eye, EyeOff } from "lucide-react";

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
    <div className="bg-white rounded-2xl border border-line shadow-sm p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-text">
          Area Internal Terbatas
        </p>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-brand mt-1">
          Masuk Portal Sekolah
        </h1>
        <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
          Khusus Admin dan Tenaga Pendidik TK Dharma Wanita Persatuan Sidomulyo.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="username"
            className="block text-xs font-semibold text-ink mb-1.5"
          >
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
              className="w-full rounded-xl border border-line bg-canvas/40 pl-10 pr-3.5 py-2.5 text-sm text-ink focus:outline-none focus:bg-white focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-xs font-semibold text-ink mb-1.5"
          >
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
              className="w-full rounded-xl border border-line bg-canvas/40 pl-10 pr-10 py-2.5 text-sm text-ink focus:outline-none focus:bg-white focus:border-brand focus:ring-1 focus:ring-brand"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-sm font-bold py-2.5 px-4 rounded-full transition-colors"
        >
          {loading ? "Memverifikasi..." : "Masuk ke Portal"}
        </button>
      </form>

      {/* Panduan Akun Uji Coba (dapat dihapus sebelum rilis publik final) */}
      <div className="mt-6 pt-5 border-t border-line">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle mb-2.5">
          Akun Uji Coba Pengembangan (Klik untuk mengisi)
        </p>
        <div className="grid sm:grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            onClick={() => fillDemoAccount("admin", "admin123")}
            className="text-left rounded-xl border border-line bg-canvas hover:border-brand px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-brand">Admin / Kepala TK</p>
            <p className="text-ink-muted mt-0.5">admin • admin123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("nurul.kusmiati", "guru123")}
            className="text-left rounded-xl border border-line bg-canvas hover:border-brand px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-brand">Guru Kelompok A-1</p>
            <p className="text-ink-muted mt-0.5">nurul.kusmiati • guru123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("indah.luluk", "guru123")}
            className="text-left rounded-xl border border-line bg-canvas hover:border-brand px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-brand">Guru Kelompok A-2</p>
            <p className="text-ink-muted mt-0.5">indah.luluk • guru123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("nurul.istiqomah", "guru123")}
            className="text-left rounded-xl border border-line bg-canvas hover:border-brand px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-brand">Guru Kelompok B</p>
            <p className="text-ink-muted mt-0.5">nurul.istiqomah • guru123</p>
          </button>
        </div>
      </div>
    </div>
  );
}
