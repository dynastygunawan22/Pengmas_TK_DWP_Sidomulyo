"use client";

import { useState, useEffect, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileCheck2,
  HelpCircle,
  Copy,
  Check,
  ArrowRight,
  History,
} from "lucide-react";
import { getPmbStatusMeta, formatTanggalIndonesia } from "@/lib/constants";
import { SCHOOL_INFO } from "@/data/schoolData";

const LAST_PMB_STORAGE_KEY = "tkdwp_last_pmb_no";

interface RegistrationStatusResult {
  registrationNo: string;
  academicYear: string;
  childFullName: string;
  targetGroup: string;
  status: string;
  hasAkta: boolean;
  hasKk: boolean;
  hasFoto: boolean;
  adminNotes: string | null;
  createdAt: string;
  updatedAt: string;
}

interface RecoveredRegistration {
  registrationNo: string;
  academicYear: string;
  childFullName: string;
  targetGroup: string;
  status: string;
  createdAt: string;
}

export function CekStatusClient() {
  const searchParams = useSearchParams();
  const initialNo = searchParams.get("no") || "";
  const initialMode = searchParams.get("mode") === "lupa" ? "recover" : "check";

  const [mode, setMode] = useState<"check" | "recover">(initialMode);

  // Mode 1: Cek Status dengan Nomor Pendaftaran
  const [queryNo, setQueryNo] = useState(initialNo);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RegistrationStatusResult | null>(null);
  const [savedLocalNo, setSavedLocalNo] = useState<string | null>(null);

  // Mode 2: Lupa Nomor Pendaftaran
  const [recChildName, setRecChildName] = useState("");
  const [recBirthDate, setRecBirthDate] = useState("");
  const [recWhatsapp, setRecWhatsapp] = useState("");
  const [recLoading, setRecLoading] = useState(false);
  const [recError, setRecError] = useState<string | null>(null);
  const [recoveredList, setRecoveredList] = useState<RecoveredRegistration[] | null>(null);
  const [copiedRegNo, setCopiedRegNo] = useState<string | null>(null);

  useEffect(() => {
    try {
      const last = localStorage.getItem(LAST_PMB_STORAGE_KEY);
      if (last) setSavedLocalNo(last);
    } catch {
      // ignore storage errors
    }
  }, []);

  async function lookupStatus(regNo: string) {
    const cleaned = regNo.trim().toUpperCase();
    if (!cleaned) {
      setError("Masukkan nomor pendaftaran terlebih dahulu.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/pmb/status?no=${encodeURIComponent(cleaned)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Nomor pendaftaran tidak ditemukan.");
        setResult(null);
        setLoading(false);
        return;
      }
      setResult(data.registration);
      setLoading(false);
    } catch {
      setError("Gagal menghubungi server. Coba beberapa saat lagi.");
      setResult(null);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initialNo) {
      setMode("check");
      void lookupStatus(initialNo);
    }
  }, [initialNo]);

  function handleSubmitCheck(e: FormEvent) {
    e.preventDefault();
    void lookupStatus(queryNo);
  }

  async function handleSubmitRecover(e: FormEvent) {
    e.preventDefault();
    setRecError(null);
    setRecoveredList(null);
    setRecLoading(true);

    try {
      const res = await fetch("/api/pmb/recover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childFullName: recChildName,
          birthDate: recBirthDate,
          whatsapp: recWhatsapp,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRecError(data.error || "Data pendaftaran tidak ditemukan.");
        setRecLoading(false);
        return;
      }
      setRecoveredList(data.registrations);
      setRecLoading(false);
    } catch {
      setRecError("Gagal menghubungi server. Silakan coba kembali.");
      setRecLoading(false);
    }
  }

  async function handleCopyRecovered(regNo: string) {
    try {
      await navigator.clipboard.writeText(regNo);
      setCopiedRegNo(regNo);
      setTimeout(() => setCopiedRegNo(null), 2200);
    } catch {
      // ignore clipboard errors
    }
  }

  function openRecoveredInStatus(regNo: string) {
    setQueryNo(regNo);
    setMode("check");
    try {
      localStorage.setItem(LAST_PMB_STORAGE_KEY, regNo);
      setSavedLocalNo(regNo);
    } catch {
      // ignore
    }
    void lookupStatus(regNo);
  }

  const statusMeta = result ? getPmbStatusMeta(result.status) : null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-8 space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        {/* Mode Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Mode Pelacakan Pendaftaran"
          className="grid grid-cols-2 border-b border-slate-200 bg-surface text-xs sm:text-sm"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "check"}
            onClick={() => setMode("check")}
            className={`flex items-center justify-center gap-2 py-3.5 px-4 font-semibold transition-colors border-b-2 ${
              mode === "check"
                ? "bg-white text-navy border-gold"
                : "text-slate-600 border-transparent hover:text-navy"
            }`}
          >
            <Search className="w-4 h-4" />
            Cek Status Pendaftaran
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "recover"}
            onClick={() => setMode("recover")}
            className={`flex items-center justify-center gap-2 py-3.5 px-4 font-semibold transition-colors border-b-2 ${
              mode === "recover"
                ? "bg-white text-navy border-gold"
                : "text-slate-600 border-transparent hover:text-navy"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            Lupa Nomor Pendaftaran
          </button>
        </div>

        {/* ================= TAB 1: CEK STATUS ================= */}
        {mode === "check" && (
          <div className="p-6 sm:p-8">
            <h2 className="text-lg font-bold text-navy">Lacak Status Pendaftaran</h2>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Masukkan nomor pendaftaran yang diperoleh setelah mengisi formulir PMB online (contoh
              data:{" "}
              <button
                type="button"
                onClick={() => {
                  setQueryNo("PMB-2026-001");
                  void lookupStatus("PMB-2026-001");
                }}
                className="bg-slate-100 hover:bg-slate-200 text-navy font-mono px-1.5 py-0.5 rounded"
              >
                PMB-2026-001
              </button>
              ,{" "}
              <button
                type="button"
                onClick={() => {
                  setQueryNo("PMB-2026-002");
                  void lookupStatus("PMB-2026-002");
                }}
                className="bg-slate-100 hover:bg-slate-200 text-navy font-mono px-1.5 py-0.5 rounded"
              >
                PMB-2026-002
              </button>
              , atau{" "}
              <button
                type="button"
                onClick={() => {
                  setQueryNo("PMB-2026-003");
                  void lookupStatus("PMB-2026-003");
                }}
                className="bg-slate-100 hover:bg-slate-200 text-navy font-mono px-1.5 py-0.5 rounded"
              >
                PMB-2026-003
              </button>
              ).
            </p>

            {/* Shortcut otomatis jika baru mendaftar dari perangkat yang sama */}
            {savedLocalNo && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-amber-50/80 border border-gold/50 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 text-navy">
                  <History className="w-4 h-4 text-gold-text shrink-0" />
                  <span>
                    Pendaftaran terakhir di perangkat ini:{" "}
                    <strong className="font-mono">{savedLocalNo}</strong>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQueryNo(savedLocalNo);
                    void lookupStatus(savedLocalNo);
                  }}
                  className="font-semibold text-navy underline hover:text-gold-text"
                >
                  Cek Nomor Ini
                </button>
              </div>
            )}

            <form onSubmit={handleSubmitCheck} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={queryNo}
                onChange={(e) => setQueryNo(e.target.value)}
                placeholder="Masukkan nomor pendaftaran, misal: PMB-2026-001"
                className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm uppercase focus:outline-none focus:border-navy"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-dark disabled:opacity-60 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
              >
                <Search className="w-4 h-4" />
                {loading ? "Mencari..." : "Cek Status"}
              </button>
            </form>

            <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
              <span>Lupa atau belum sempat mencatat nomor pendaftaran?</span>
              <button
                type="button"
                onClick={() => setMode("recover")}
                className="font-semibold text-gold-text hover:text-navy underline"
              >
                Cari nomor Anda di sini
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            {result && statusMeta && (
              <div className="mt-6 rounded-xl border border-slate-200 bg-surface p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-xs text-slate-500">Nomor Pendaftaran</p>
                    <p className="text-xl font-mono font-bold text-navy tracking-wide">
                      {result.registrationNo}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center self-start sm:self-center text-xs font-semibold px-3 py-1.5 rounded-full border ${statusMeta.badgeClass}`}
                  >
                    {statusMeta.label}
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div>
                    <p className="text-xs text-slate-500">Nama Calon Murid</p>
                    <p className="font-semibold text-navy mt-0.5">{result.childFullName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Pilihan Kelompok / Tahun Ajaran</p>
                    <p className="font-semibold text-navy mt-0.5">
                      {result.targetGroup} • TA {result.academicYear}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Tanggal Daftar</p>
                    <p className="text-slate-700 mt-0.5">
                      {formatTanggalIndonesia(result.createdAt)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Pembaruan Terakhir</p>
                    <p className="text-slate-700 mt-0.5">
                      {formatTanggalIndonesia(result.updatedAt)}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-navy">
                    <FileCheck2 className="w-4 h-4 text-gold-text" />
                    <span>Kelengkapan Verifikasi Berkas Administrasi</span>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
                    {[
                      { label: "Akta Kelahiran", ok: result.hasAkta },
                      { label: "Kartu Keluarga (KK)", ok: result.hasKk },
                      { label: "Pas Foto Anak", ok: result.hasFoto },
                    ].map((doc) => (
                      <div
                        key={doc.label}
                        className={`flex items-center gap-2 rounded px-3 py-2 border ${
                          doc.ok
                            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                            : "bg-slate-50 border-slate-200 text-slate-600"
                        }`}
                      >
                        {doc.ok ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <span className="font-medium">{doc.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-xs text-slate-600 space-y-2">
                  <p className="leading-relaxed">
                    <strong className="text-navy">Keterangan Status:</strong>{" "}
                    {statusMeta.description}
                  </p>
                  {result.adminNotes && (
                    <div className="rounded bg-white border border-slate-200 p-3.5">
                      <p className="font-semibold text-navy mb-0.5">Catatan Admin Sekolah:</p>
                      <p className="text-slate-700 leading-relaxed">{result.adminNotes}</p>
                    </div>
                  )}
                </div>

                <div className="rounded bg-white border-l-4 border-gold p-3.5 text-xs text-slate-600">
                  Nomor pendaftaran hanya berfungsi untuk pencatatan dan pelacakan status,{" "}
                  <strong>bukan bukti penerimaan final</strong>. Untuk informasi lebih lanjut,
                  hubungi WhatsApp resmi sekolah di{" "}
                  <a
                    href={SCHOOL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-navy hover:underline"
                  >
                    {SCHOOL_INFO.whatsappDisplay}
                  </a>
                  .
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= TAB 2: LUPA NOMOR PENDAFTARAN ================= */}
        {mode === "recover" && (
          <div className="p-6 sm:p-8 space-y-5">
            <div>
              <h2 className="text-lg font-bold text-navy">Temukan Kembali Nomor Pendaftaran</h2>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Demi menjaga privasi data calon peserta didik, masukkan{" "}
                <strong>3 data verifikasi</strong> berikut sama persis seperti saat mengisi formulir
                PMB online.
              </p>
            </div>

            <form onSubmit={handleSubmitRecover} className="space-y-4 text-sm">
              <div>
                <label
                  htmlFor="recChildName"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Nama Lengkap Calon Murid <span className="text-rose-600">*</span>
                </label>
                <input
                  id="recChildName"
                  type="text"
                  required
                  value={recChildName}
                  onChange={(e) => setRecChildName(e.target.value)}
                  placeholder="Contoh: Muhammad Rafa Pratama"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="recBirthDate"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Tanggal Lahir Calon Murid <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="recBirthDate"
                    type="date"
                    required
                    value={recBirthDate}
                    onChange={(e) => setRecBirthDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label
                    htmlFor="recWhatsapp"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Nomor WhatsApp Orang Tua <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="recWhatsapp"
                    type="tel"
                    required
                    value={recWhatsapp}
                    onChange={(e) => setRecWhatsapp(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={recLoading}
                className="w-full bg-navy hover:bg-navy-dark disabled:opacity-60 text-white text-sm font-semibold py-2.5 px-5 rounded-lg transition-colors"
              >
                {recLoading ? "Mencocokkan Data..." : "Cari Nomor Pendaftaran"}
              </button>
            </form>

            {recError && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                  <span>{recError}</span>
                </div>
                <p className="pl-6 text-rose-700">
                  Jika terjadi kesalahan pengetikan saat mendaftar, silakan hubungi WhatsApp resmi
                  sekolah di{" "}
                  <a
                    href={SCHOOL_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                  >
                    {SCHOOL_INFO.whatsappDisplay}
                  </a>{" "}
                  agar dibantu oleh Admin.
                </p>
              </div>
            )}

            {recoveredList && recoveredList.length > 0 && (
              <div className="space-y-3 pt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Nomor Pendaftaran Ditemukan ({recoveredList.length})
                </p>

                {recoveredList.map((item) => {
                  const meta = getPmbStatusMeta(item.status);
                  const isCopied = copiedRegNo === item.registrationNo;
                  return (
                    <div
                      key={item.registrationNo}
                      className="rounded-xl border-2 border-gold bg-surface p-5 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Nomor Pendaftaran Anda
                          </p>
                          <p className="text-2xl font-mono font-bold text-navy tracking-wider mt-0.5 select-all">
                            {item.registrationNo}
                          </p>
                          <p className="text-xs text-slate-600 mt-1">
                            <strong>{item.childFullName}</strong> • {item.targetGroup} (TA{" "}
                            {item.academicYear}) • Daftar {formatTanggalIndonesia(item.createdAt)}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center self-start text-[11px] font-semibold px-2.5 py-1 rounded-full border ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                        <button
                          type="button"
                          onClick={() => openRecoveredInStatus(item.registrationNo)}
                          className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy-dark text-white text-xs font-semibold px-4 py-2 rounded transition-colors"
                        >
                          Lihat Detail Status
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyRecovered(item.registrationNo)}
                          className="inline-flex items-center gap-1.5 border border-slate-300 bg-white hover:border-navy text-navy text-xs font-semibold px-3.5 py-2 rounded transition-colors"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              Tersalin
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              Salin Nomor
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-600">
        <Link href="/pmb" className="font-semibold text-navy hover:underline">
          ← Kembali ke Formulir PMB
        </Link>
        <Link href="/" className="hover:text-navy">
          Ke Beranda Sekolah
        </Link>
      </div>
    </div>
  );
}
