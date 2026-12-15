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
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-text">
          Area Internal Terbatas
        </p>
        <h1 className="text-2xl font-bold text-navy mt-1">Masuk Portal Sekolah</h1>
        <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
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
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Username
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Contoh: admin atau nurul.kusmiati"
              className="w-full rounded-lg border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Kata Sandi
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="w-full rounded-lg border border-slate-300 pl-10 pr-10 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-navy hover:bg-navy-dark disabled:opacity-60 text-white text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors"
        >
          {loading ? "Memverifikasi..." : "Masuk ke Portal"}
        </button>
      </form>

      {/* Panduan Akun Uji Coba (dapat dihapus sebelum rilis publik final) */}
      <div className="mt-6 pt-5 border-t border-slate-200">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
          Akun Uji Coba Pengembangan (Klik untuk mengisi)
        </p>
        <div className="grid sm:grid-cols-2 gap-2 text-xs">
          <button
            type="button"
            onClick={() => fillDemoAccount("admin", "admin123")}
            className="text-left rounded-lg border border-slate-200 bg-surface hover:border-navy px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-navy">Admin / Kepala TK</p>
            <p className="text-slate-500 mt-0.5">admin • admin123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("nurul.kusmiati", "guru123")}
            className="text-left rounded-lg border border-slate-200 bg-surface hover:border-navy px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-navy">Guru Kelompok A-1</p>
            <p className="text-slate-500 mt-0.5">nurul.kusmiati • guru123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("indah.luluk", "guru123")}
            className="text-left rounded-lg border border-slate-200 bg-surface hover:border-navy px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-navy">Guru Kelompok A-2</p>
            <p className="text-slate-500 mt-0.5">indah.luluk • guru123</p>
          </button>
          <button
            type="button"
            onClick={() => fillDemoAccount("nurul.istiqomah", "guru123")}
            className="text-left rounded-lg border border-slate-200 bg-surface hover:border-navy px-3 py-2 transition-colors"
          >
            <p className="font-semibold text-navy">Guru Kelompok B</p>
            <p className="text-slate-500 mt-0.5">nurul.istiqomah • guru123</p>
          </button>
        </div>
      </div>
    </div>
  );
}
