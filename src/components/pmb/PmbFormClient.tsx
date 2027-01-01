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
      // abaikan jika clipboard diblokir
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8 grid lg:grid-cols-12 gap-7">
      {/* Main Form / Receipt Column */}
      <div className="lg:col-span-7">
        {submitted ? (
          <div className="bg-white rounded-3xl border border-line p-6 sm:p-8 space-y-5 shadow-card">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-leaf-soft text-leaf flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-leaf">
                  Pendaftaran Berhasil Tercatat
                </p>
                <h2 className="font-display text-xl font-bold text-ink mt-0.5">
                  Bukti Pencatatan Pendaftaran PMB
                </h2>
              </div>
            </div>

            {/* ALERT MENONJOL: WAJIB CATAT / SCREENSHOT NOMOR PENDAFTARAN */}
            <div
              role="alert"
              className="rounded-2xl border-2 border-sun bg-sun-soft p-4 sm:p-5 flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-xl bg-sun text-ink flex items-center justify-center shrink-0 mt-0.5">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs sm:text-sm text-ink">
                <p className="font-display font-bold text-ink">
                  PENTING: Segera Catat, Salin, atau Screenshot Nomor Pendaftaran Ini!
                </p>
                <p className="text-xs leading-relaxed text-ink-muted">
                  Halaman bukti ini <strong className="text-ink">hanya muncul satu kali</strong>{" "}
                  setelah pendaftaran berhasil. Nomor pendaftaran di bawah wajib digunakan untuk
                  mengecek status verifikasi berkas. Mohon simpan sebelum menutup halaman ini.
                </p>
              </div>
            </div>

            {/* KARTU KODE PENDAFTARAN KONTRAS TINGGI */}
            <div className="rounded-2xl bg-leaf text-white p-6 border-b-4 border-sun space-y-4 shadow-soft">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-leaf-soft">
                    Nomor Pendaftaran Resmi Anda
                  </p>
                  <p className="text-3xl sm:text-4xl font-mono font-bold text-sun tracking-wider mt-1 select-all">
                    {submitted.registrationNo}
                  </p>
                </div>
                <div className="no-print flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyRegNo(submitted.registrationNo)}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-full transition-colors ${
                      copied
                        ? "bg-white text-leaf-dark"
                        : "bg-sun hover:bg-sun-hover text-ink"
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
                    className="inline-flex items-center gap-1.5 border border-white/35 hover:bg-white/10 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                    Cetak / PDF
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-white/15 text-xs">
                <div>
                  <p className="text-leaf-soft">Nama Calon Murid</p>
                  <p className="font-semibold text-white mt-0.5">{submitted.childFullName}</p>
                </div>
                <div>
                  <p className="text-leaf-soft">Pilihan Kelompok</p>
                  <p className="font-semibold text-white mt-0.5">
                    {submitted.targetGroup} (TA {submitted.academicYear})
                  </p>
                </div>
                <div>
                  <p className="text-leaf-soft">Status Saat Ini</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-white/15 text-sun-soft font-semibold">
                    Menunggu Verifikasi Admin
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-leaf-mist rounded-2xl p-4 border border-line text-xs text-ink-muted leading-relaxed space-y-2">
              <p>
                <strong className="text-ink">Ketentuan Penerimaan:</strong> Nomor pendaftaran{" "}
                <strong className="text-ink">{submitted.registrationNo}</strong> digunakan untuk
                pencatatan dan pelacakan status berkas, dan{" "}
                <strong className="text-ink">bukan merupakan bukti penerimaan final</strong>.
                Keputusan penerimaan ditetapkan oleh pihak sekolah setelah verifikasi dokumen (Akta
                Kelahiran, Kartu Keluarga, dan Pas Foto).
              </p>
              <p>
                <strong className="text-ink">Jika suatu saat lupa nomor ini:</strong> Anda tetap
                dapat menemukannya kembali di halaman{" "}
                <Link
                  href="/pmb/cek-status?mode=lupa"
                  className="font-semibold text-leaf underline"
                >
                  Lupa Nomor Pendaftaran
                </Link>{" "}
                menggunakan Nama Lengkap Anak, Tanggal Lahir, dan Nomor WhatsApp saat mendaftar.
              </p>
            </div>

            <label className="no-print flex items-center gap-2.5 text-xs text-ink bg-cream border border-line rounded-xl px-4 py-3 cursor-pointer">
              <input
                type="checkbox"
                checked={hasSavedCode}
                onChange={(e) => setHasSavedCode(e.target.checked)}
                className="rounded border-line text-leaf focus:ring-leaf"
              />
              <span>
                Saya sudah mencatat, menyalin, atau men-screenshot nomor pendaftaran{" "}
                <strong className="text-leaf-dark">{submitted.registrationNo}</strong>.
              </span>
            </label>

            <div className="no-print flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/pmb/cek-status?no=${encodeURIComponent(submitted.registrationNo)}`}
                className="bg-leaf hover:bg-leaf-hover text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-full transition-colors"
              >
                Pantau Status Pendaftaran →
              </Link>
              <button
                type="button"
                onClick={handleResetForm}
                className="text-xs sm:text-sm font-semibold text-ink-muted hover:text-leaf px-3 py-2.5"
              >
                Daftarkan Anak Lain
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-line p-6 sm:p-8 shadow-card">
            <h2 className="font-display text-lg sm:text-xl font-bold text-ink">
              Isi Data Pendaftaran
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted mt-1 mb-6">
              Lengkapi data calon murid dan orang tua/wali dengan benar. Tanda{" "}
              <span className="text-coral font-bold">*</span> wajib diisi.
            </p>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2.5 rounded-2xl border border-coral/30 bg-coral-soft px-4 py-3.5 text-xs text-rose-900"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-coral" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="flex items-center gap-2.5 pt-1">
                <span className="w-6 h-6 rounded-full bg-leaf text-white text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <p className="font-display text-sm font-bold text-ink">Data Calon Murid</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="childFullName"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Nama Lengkap Calon Murid <span className="text-coral">*</span>
                  </label>
                  <input
                    id="childFullName"
                    type="text"
                    required
                    value={childFullName}
                    onChange={(e) => setChildFullName(e.target.value)}
                    placeholder="Contoh: Aisyah Putri Rahmawati"
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="childNickname"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Nama Panggilan
                  </label>
                  <input
                    id="childNickname"
                    type="text"
                    value={childNickname}
                    onChange={(e) => setChildNickname(e.target.value)}
                    placeholder="Aisyah"
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="gender"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Jenis Kelamin <span className="text-coral">*</span>
                  </label>
                  <select
                    id="gender"
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "L" | "P")}
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                  >
                    <option value="P">Perempuan</option>
                    <option value="L">Laki-laki</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="targetGroup"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Pilihan Kelompok Belajar <span className="text-coral">*</span>
                  </label>
                  <select
                    id="targetGroup"
                    value={targetGroup}
                    onChange={(e) => setTargetGroup(e.target.value as "TK A" | "TK B")}
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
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
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Tempat Lahir <span className="text-coral">*</span>
                  </label>
                  <input
                    id="birthPlace"
                    type="text"
                    required
                    value={birthPlace}
                    onChange={(e) => setBirthPlace(e.target.value)}
                    placeholder="Contoh: Sidoarjo"
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="birthDate"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Tanggal Lahir <span className="text-coral">*</span>
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    required
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-4 border-t border-line">
                <span className="w-6 h-6 rounded-full bg-leaf text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <p className="font-display text-sm font-bold text-ink">Data Orang Tua / Wali</p>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="parentName"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Nama Orang Tua / Wali <span className="text-coral">*</span>
                  </label>
                  <input
                    id="parentName"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Contoh: Siti Aminah"
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="parentRelation"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Hubungan <span className="text-coral">*</span>
                  </label>
                  <select
                    id="parentRelation"
                    value={parentRelation}
                    onChange={(e) => setParentRelation(e.target.value as "Ibu" | "Ayah" | "Wali")}
                    className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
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
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Nomor WhatsApp Aktif <span className="text-coral">*</span>
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="08xxxxxxxxxx"
                  className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                />
                <p className="text-[11px] text-ink-subtle mt-1.5">
                  Nomor aktif ini juga digunakan untuk mencari kembali nomor pendaftaran bila suatu
                  saat lupa.
                </p>
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Alamat Domisili Lengkap <span className="text-coral">*</span>
                </label>
                <textarea
                  id="address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Jalan/Perumahan, Desa/Dusun, RT/RW, Kecamatan"
                  className="w-full rounded-xl border border-line bg-cream/60 px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/15"
                />
              </div>

              <div className="bg-sun-soft rounded-2xl p-4 border border-sun/40 text-xs text-ink-muted space-y-1">
                <p className="font-bold text-ink">Informasi Penting:</p>
                <p className="leading-relaxed">
                  Setelah mengirim formulir, Anda akan langsung mendapat{" "}
                  <strong className="text-ink">Nomor Pendaftaran</strong> untuk memantau status
                  berkas. Mohon catat atau screenshot nomor tersebut. Nomor pendaftaran{" "}
                  <strong className="text-ink">bukan bukti penerimaan final</strong>; keputusan
                  penerimaan ditetapkan oleh pihak sekolah.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-leaf hover:bg-leaf-hover disabled:opacity-60 text-white font-bold py-3.5 px-5 rounded-full shadow-card transition-colors"
              >
                {submitting ? "Menyimpan Pendaftaran..." : "Kirim Formulir Pendaftaran"}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Right Sidebar Column */}
      <aside className="no-print lg:col-span-5 space-y-5">
        <div className="bg-white rounded-3xl border border-line p-6 shadow-card">
          <h2 className="font-display text-base font-bold text-ink">
            Sudah Mendaftar? Cek Status
          </h2>
          <p className="text-xs text-ink-muted mt-1 mb-4 leading-relaxed">
            Masukkan nomor pendaftaran untuk melihat progres verifikasi berkas (contoh:{" "}
            <code className="bg-leaf-mist text-leaf-dark px-1.5 py-0.5 rounded font-mono">
              PMB-2026-001
            </code>
            ).
          </p>
          <form onSubmit={handleQuickCheck} className="flex gap-2">
            <input
              type="text"
              value={quickNo}
              onChange={(e) => setQuickNo(e.target.value)}
              placeholder="PMB-2026-001"
              className="flex-1 rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm uppercase focus:bg-white focus:outline-none focus:border-leaf"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-leaf hover:bg-leaf-hover text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              Cek
            </button>
          </form>
          <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-xs">
            <Link
              href="/pmb/cek-status?mode=lupa"
              className="inline-flex items-center gap-1 font-semibold text-sun-text hover:text-leaf transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Lupa nomor pendaftaran?
            </Link>
            <Link href="/pmb/cek-status" className="font-semibold text-leaf hover:underline">
              Buka Cek Status →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-line p-6 shadow-card text-xs text-ink-muted space-y-3">
          <h3 className="font-display text-sm font-bold text-ink">Alur Pendaftaran PMB</h3>
          <ol className="space-y-2.5 list-decimal list-inside leading-relaxed">
            <li>
              Orang tua mengisi formulir PMB online dan{" "}
              <strong className="text-ink">mencatat nomor pendaftaran</strong>.
            </li>
            <li>
              Menyerahkan berkas persyaratan ke kantor TK: fotokopi{" "}
              <strong className="text-ink">Akta Kelahiran</strong>,{" "}
              <strong className="text-ink">Kartu Keluarga (KK)</strong>, dan{" "}
              <strong className="text-ink">Pas Foto anak</strong>.
            </li>
            <li>
              Admin sekolah memeriksa kelengkapan berkas dan memperbarui status pendaftaran.
            </li>
            <li>Orang tua memantau status verifikasi melalui halaman Cek Status Pendaftaran.</li>
          </ol>
        </div>

        <div className="bg-leaf-mist rounded-3xl border border-line p-6 text-xs text-ink-muted space-y-3">
          <h3 className="font-display text-sm font-bold text-ink">Butuh Bantuan?</h3>
          <p className="leading-relaxed">
            Hubungi WhatsApp resmi {SCHOOL_INFO.fullName} pada jam layanan (
            {SCHOOL_INFO.serviceHours}).
          </p>
          <a
            href={SCHOOL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full bg-white border border-line hover:border-leaf text-leaf-dark font-bold py-2.5 px-4 rounded-full transition-colors"
          >
            WhatsApp: {SCHOOL_INFO.whatsappDisplay}
          </a>
        </div>
      </aside>
    </div>
  );
}
