"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Copy,
  Check,
  Search,
  AlertCircle,
  AlertTriangle,
  Printer,
  HelpCircle,
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";

const LAST_PMB_STORAGE_KEY = "tkdwp_last_pmb_no";

interface SubmittedRegistration {
  registrationNo: string;
  academicYear: string;
  childFullName: string;
  targetGroup: string;
  status: string;
  createdAt: string;
}

export function PmbFormClient() {
  const router = useRouter();

  const [childFullName, setChildFullName] = useState("");
  const [childNickname, setChildNickname] = useState("");
  const [gender, setGender] = useState<"L" | "P">("P");
  const [birthPlace, setBirthPlace] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [targetGroup, setTargetGroup] = useState<"TK A" | "TK B">("TK A");
  const [parentName, setParentName] = useState("");
  const [parentRelation, setParentRelation] = useState<"Ibu" | "Ayah" | "Wali">("Ibu");
  const [whatsapp, setWhatsapp] = useState("");
  const [address, setAddress] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedRegistration | null>(null);
  const [copied, setCopied] = useState(false);
  const [hasSavedCode, setHasSavedCode] = useState(false);

  // Quick status check input in sidebar
  const [quickNo, setQuickNo] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/pmb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childFullName,
          childNickname,
          gender,
          birthPlace,
          birthDate,
          targetGroup,
          parentName,
          parentRelation,
          whatsapp,
          address,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mengirim formulir pendaftaran.");
        setSubmitting(false);
        return;
      }

      setSubmitted(data.registration);
      setHasSavedCode(false);
      setSubmitting(false);

      // Simpan cadangan nomor pendaftaran terakhir di perangkat ini
      try {
        localStorage.setItem(LAST_PMB_STORAGE_KEY, data.registration.registrationNo);
      } catch {
        // abaikan jika storage diblokir browser
      }

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("Terjadi gangguan koneksi ke server. Silakan coba kembali.");
      setSubmitting(false);
    }
  }

  function handleResetForm() {
    if (
      submitted &&
      !hasSavedCode &&
      !window.confirm(
        `Pastikan Anda sudah mencatat, menyalin, atau men-screenshot nomor pendaftaran ${submitted.registrationNo} sebelum menutup halaman bukti ini. Lanjutkan mendaftar anak lain?`
      )
    ) {
      return;
    }

    setSubmitted(null);
    setHasSavedCode(false);
    setCopied(false);
    setChildFullName("");
    setChildNickname("");
    setBirthPlace("");
    setBirthDate("");
    setParentName("");
    setWhatsapp("");
    setAddress("");
    setError(null);
  }

  async function copyRegNo(regNo: string) {
    try {
      await navigator.clipboard.writeText(regNo);
      setCopied(true);
      setHasSavedCode(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard restrictions
    }
  }

  function handlePrintReceipt() {
    setHasSavedCode(true);
    window.print();
  }

  function handleQuickCheck(e: FormEvent) {
    e.preventDefault();
    const cleaned = quickNo.trim().toUpperCase();
    if (!cleaned) return;
    router.push(`/pmb/cek-status?no=${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8 grid lg:grid-cols-12 gap-8">
      {/* Main Form / Receipt Column */}
      <div className="lg:col-span-7">
        {submitted ? (
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-5 shadow-sm">
            {/* Header Sukses */}
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Pendaftaran Berhasil Tercatat
                </p>
                <h2 className="text-xl font-bold text-navy mt-0.5">
                  Bukti Pencatatan Pendaftaran PMB
                </h2>
              </div>
            </div>

            {/* ALERT MENONJOL: WAJIB CATAT / SCREENSHOT NOMOR PENDAFTARAN */}
            <div
              role="alert"
              className="rounded-xl border-2 border-gold bg-amber-50 p-4 sm:p-5 flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-gold text-white flex items-center justify-center shrink-0 mt-0.5">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs sm:text-sm text-amber-950">
                <p className="font-bold text-navy">
                  PENTING: Segera Catat, Salin, atau Screenshot Nomor Pendaftaran Ini!
                </p>
                <p className="text-xs leading-relaxed text-amber-900">
                  Halaman bukti ini <strong>hanya muncul satu kali</strong> setelah pendaftaran
                  berhasil. Nomor pendaftaran di bawah wajib digunakan untuk mengecek status
                  verifikasi berkas di kemudian hari. Mohon simpan sebelum menutup halaman ini.
                </p>
              </div>
            </div>

            {/* KARTU KODE PENDAFTARAN UTAMA (KONTRAS TINGGI NAVY + GOLD) */}
            <div className="rounded-xl bg-navy text-white p-6 border-b-4 border-gold space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-300">
                    Nomor Pendaftaran Resmi Anda
                  </p>
                  <p className="text-3xl sm:text-4xl font-mono font-bold text-gold tracking-wider mt-1 select-all">
                    {submitted.registrationNo}
                  </p>
                </div>
                <div className="no-print flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyRegNo(submitted.registrationNo)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded transition-colors ${
                      copied
                        ? "bg-emerald-600 text-white"
                        : "bg-gold hover:bg-gold-hover text-white"
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Nomor Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Salin Nomor
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintReceipt}
                    className="inline-flex items-center gap-1.5 border border-white/30 hover:bg-white/10 text-white text-xs font-semibold px-3.5 py-2.5 rounded transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                    Cetak / PDF
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-white/15 text-xs">
                <div>
                  <p className="text-slate-300">Nama Calon Murid</p>
                  <p className="font-semibold text-white mt-0.5">{submitted.childFullName}</p>
                </div>
                <div>
                  <p className="text-slate-300">Pilihan Kelompok</p>
                  <p className="font-semibold text-white mt-0.5">
                    {submitted.targetGroup} (TA {submitted.academicYear})
                  </p>
                </div>
                <div>
                  <p className="text-slate-300">Status Saat Ini</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded bg-gold/20 border border-gold/40 text-gold font-semibold">
                    Menunggu Verifikasi Admin
                  </span>
                </div>
              </div>
            </div>

            {/* Ketentuan + Info Lupa Nomor */}
            <div className="bg-surface rounded-lg p-4 border-l-4 border-navy text-xs text-slate-600 leading-relaxed space-y-2">
              <p>
                <strong className="text-navy">Ketentuan Penerimaan:</strong> Nomor pendaftaran{" "}
                <strong>{submitted.registrationNo}</strong> digunakan untuk pencatatan dan pelacakan
                status berkas, dan <strong>bukan merupakan bukti penerimaan final</strong>.
                Keputusan penerimaan tetap ditetapkan oleh pihak sekolah setelah verifikasi dokumen
                (Akta Kelahiran, Kartu Keluarga, dan Pas Foto).
              </p>
              <p>
                <strong className="text-navy">Jika suatu saat lupa nomor ini:</strong> Anda tetap
                dapat menemukannya kembali di halaman{" "}
                <Link
                  href="/pmb/cek-status?mode=lupa"
                  className="font-semibold text-navy underline"
                >
                  Lupa Nomor Pendaftaran
                </Link>{" "}
                menggunakan Nama Lengkap Anak, Tanggal Lahir, dan Nomor WhatsApp saat mendaftar.
              </p>
            </div>

            {/* Konfirmasi Checklist sebelum keluar */}
            <label className="no-print flex items-center gap-2.5 text-xs text-slate-700 bg-surface border border-slate-200 rounded-lg px-3.5 py-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={hasSavedCode}
                onChange={(e) => setHasSavedCode(e.target.checked)}
                className="rounded border-slate-300 text-navy"
              />
              <span>
                Saya sudah mencatat, menyalin, atau men-screenshot nomor pendaftaran{" "}
                <strong className="text-navy">{submitted.registrationNo}</strong>.
              </span>
            </label>

            <div className="no-print flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/pmb/cek-status?no=${encodeURIComponent(submitted.registrationNo)}`}
                className="bg-navy hover:bg-navy-dark text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded transition-colors"
              >
                Pantau Status Pendaftaran →
              </Link>
              <button
                type="button"
                onClick={handleResetForm}
                className="text-xs sm:text-sm font-medium text-slate-600 hover:text-navy px-3 py-2.5"
              >
                Daftarkan Anak Lain
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-navy">Formulir Pendaftaran Online</h2>
            <p className="text-xs text-slate-500 mt-1 mb-6">
              Lengkapi data dasar calon murid dan orang tua/wali untuk pencatatan administrasi TA{" "}
              {SCHOOL_INFO.academicYear}.
            </p>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-gold-text pt-1">
                A. Data Calon Murid
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="childFullName"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Nama Lengkap Calon Murid <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="childFullName"
                    type="text"
                    required
                    value={childFullName}
                    onChange={(e) => setChildFullName(e.target.value)}
                    placeholder="Contoh: Aisyah Putri Rahmawati"
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label
                    htmlFor="childNickname"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Nama Panggilan
                  </label>
                  <input
                    id="childNickname"
                    type="text"
                    value={childNickname}
                    onChange={(e) => setChildNickname(e.target.value)}
                    placeholder="Contoh: Aisyah"
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="gender"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Jenis Kelamin <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "L" | "P")}
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="P">Perempuan</option>
                    <option value="L">Laki-laki</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="targetGroup"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Pilihan Kelompok Belajar <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="targetGroup"
                    value={targetGroup}
                    onChange={(e) => setTargetGroup(e.target.value as "TK A" | "TK B")}
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="TK A">TK A (Usia 4–5 Tahun)</option>
                    <option value="TK B">TK B (Usia 5–6 Tahun)</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="birthPlace"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Tempat Lahir <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="birthPlace"
                    type="text"
                    required
                    value={birthPlace}
                    onChange={(e) => setBirthPlace(e.target.value)}
                    placeholder="Contoh: Sidoarjo"
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label
                    htmlFor="birthDate"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Tanggal Lahir <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    required
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              </div>

              <p className="text-xs font-bold uppercase tracking-wider text-gold-text pt-3">
                B. Data Orang Tua / Wali
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="parentName"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Nama Orang Tua / Wali <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Contoh: Siti Aminah"
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label
                    htmlFor="parentRelation"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Hubungan <span className="text-rose-600">*</span>
                  </label>
                  <select
                    id="parentRelation"
                    value={parentRelation}
                    onChange={(e) => setParentRelation(e.target.value as "Ibu" | "Ayah" | "Wali")}
                    className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="Ibu">Ibu</option>
                    <option value="Ayah">Ayah</option>
                    <option value="Wali">Wali</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="whatsapp"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Nomor WhatsApp Aktif <span className="text-rose-600">*</span>
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Gunakan nomor aktif; nomor ini juga dipakai untuk verifikasi jika lupa nomor
                  pendaftaran.
                </p>
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Alamat Domisili Lengkap <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Jalan/Perumahan, Desa/Dusun, RT/RW, Kecamatan"
                  className="w-full rounded border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy"
                />
              </div>

              <div className="bg-surface rounded p-4 border-l-4 border-gold text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-navy">Ketentuan Pendaftaran:</p>
                <p>
                  Setelah mengirim formulir, Anda akan memperoleh <strong>Nomor Pendaftaran</strong>{" "}
                  untuk melacak status berkas. Mohon catat atau screenshot nomor tersebut. Nomor
                  pendaftaran <strong>bukan merupakan bukti penerimaan final</strong>; keputusan
                  penerimaan tetap berada pada pihak sekolah.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-navy hover:bg-navy-dark disabled:opacity-60 text-white font-semibold py-3 px-4 rounded transition-colors"
              >
                {submitting ? "Menyimpan Pendaftaran..." : "Kirim Formulir Pendaftaran"}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Right Sidebar Column */}
      <aside className="no-print lg:col-span-5 space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-base font-bold text-navy">Sudah Mendaftar? Cek Status</h2>
          <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">
            Masukkan nomor pendaftaran untuk memantau verifikasi berkas (contoh:{" "}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded">PMB-2026-001</code>).
          </p>
          <form onSubmit={handleQuickCheck} className="flex gap-2">
            <input
              type="text"
              value={quickNo}
              onChange={(e) => setQuickNo(e.target.value)}
              placeholder="PMB-2026-001"
              className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm uppercase focus:outline-none focus:border-navy"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-white text-xs font-bold uppercase px-4 py-2 rounded transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              Cek
            </button>
          </form>
          <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
            <Link
              href="/pmb/cek-status?mode=lupa"
              className="inline-flex items-center gap-1 font-semibold text-gold-text hover:text-navy transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Lupa nomor pendaftaran?
            </Link>
            <Link href="/pmb/cek-status" className="font-semibold text-navy hover:underline">
              Buka Cek Status →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 text-xs text-slate-600 space-y-3">
          <h3 className="text-sm font-bold text-navy">Alur Layanan PMB</h3>
          <ol className="space-y-2 list-decimal list-inside leading-relaxed">
            <li>
              Orang tua mengisi formulir PMB online dan <strong>mencatat nomor pendaftaran</strong>.
            </li>
            <li>
              Menyerahkan berkas fisik saat kunjungan verifikasi ke kantor TK: fotokopi{" "}
              <strong>Akta Kelahiran</strong>, <strong>Kartu Keluarga (KK)</strong>, dan{" "}
              <strong>Pas Foto anak</strong>.
            </li>
            <li>
              Admin sekolah memeriksa kelengkapan berkas dan memperbarui status pendaftaran pada
              sistem.
            </li>
            <li>Orang tua memantau status verifikasi melalui halaman Cek Status Pendaftaran.</li>
          </ol>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 text-xs text-slate-600 space-y-2.5">
          <h3 className="text-sm font-bold text-navy">Butuh Bantuan Pendaftaran?</h3>
          <p className="leading-relaxed">
            Hubungi WhatsApp resmi {SCHOOL_INFO.shortName} pada jam layanan ({SCHOOL_INFO.serviceHours}
            ).
          </p>
          <a
            href={SCHOOL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full border border-navy text-navy hover:bg-navy hover:text-white font-semibold py-2 px-4 rounded transition-colors"
          >
            WhatsApp: {SCHOOL_INFO.whatsappDisplay}
          </a>
        </div>
      </aside>
    </div>
  );
}
