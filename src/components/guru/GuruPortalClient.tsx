"use client";

import { useState, useEffect } from "react";
import {
  Printer,
  Save,
  CheckCircle2,
  AlertCircle,
  FileText,
  PenLine,
} from "lucide-react";
import {
  CURRENT_ACADEMIC_YEAR,
  ROMBEL_OPTIONS,
  SEMESTER_OPTIONS,
  formatTanggalIndonesia,
} from "@/lib/constants";
import { SCHOOL_INFO, ROMBEL_LIST } from "@/data/schoolData";
import { SchoolEmblem } from "@/components/SchoolEmblem";
import { SelectDropdown } from "@/components/ui/SelectDropdown";

export interface GuruAssessmentRecord {
  id: string;
  studentId: string;
  academicYear: string;
  semester: string;
  agamaBudiPekerti: string;
  jatiDiri: string;
  literasiSteams: string;
  kokurikulerEkstra: string | null;
  catatanGuru: string | null;
  tinggiBadanCm: number | null;
  beratBadanKg: number | null;
  sakitDays: number;
  izinDays: number;
  tanpaKeteranganDays: number;
  reportDate: string | null;
  status: string;
  teacher: {
    id: string;
    name: string;
    jabatan: string | null;
  };
}

export interface GuruStudentRecord {
  id: string;
  nis: string | null;
  fullName: string;
  nickname: string | null;
  gender: string;
  birthPlace: string | null;
  birthDate: string;
  rombel: string;
  academicYear: string;
  parentName: string;
  assessments: GuruAssessmentRecord[];
}

interface GuruPortalClientProps {
  teacherName: string;
  defaultRombel: string | null;
  initialStudents: GuruStudentRecord[];
}

const DEFAULT_REPORT_DATE = "Sidoarjo, 19 Desember 2026";

function getWaliKelasForRombel(rombel: string, fallbackName: string): string {
  const found = ROMBEL_LIST.find((r) => r.name === rombel);
  return found ? found.teacher : fallbackName;
}

export function GuruPortalClient({
  teacherName,
  defaultRombel,
  initialStudents,
}: GuruPortalClientProps) {
  const [rombelFilter, setRombelFilter] = useState<string>(defaultRombel || "ALL");
  const [semester, setSemester] = useState<"Semester 1" | "Semester 2">("Semester 1");
  const [students, setStudents] = useState<GuruStudentRecord[]>(initialStudents);
  const [loadingList, setLoadingList] = useState(false);

  const visibleStudents =
    rombelFilter === "ALL"
      ? students
      : students.filter((s) => s.rombel === rombelFilter);

  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    visibleStudents[0]?.id || initialStudents[0]?.id || ""
  );

  // Assessment form fields (purely narrative PAUD format)
  const [agamaBudiPekerti, setAgamaBudiPekerti] = useState("");
  const [jatiDiri, setJatiDiri] = useState("");
  const [literasiSteams, setLiterasiSteams] = useState("");
  const [kokurikulerEkstra, setKokurikulerEkstra] = useState("");
  const [catatanGuru, setCatatanGuru] = useState("");
  const [tinggiBadanCm, setTinggiBadanCm] = useState("");
  const [beratBadanKg, setBeratBadanKg] = useState("");
  const [sakitDays, setSakitDays] = useState("0");
  const [izinDays, setIzinDays] = useState("0");
  const [tanpaKeteranganDays, setTanpaKeteranganDays] = useState("0");
  const [reportDate, setReportDate] = useState(DEFAULT_REPORT_DATE);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const selectedStudent =
    visibleStudents.find((s) => s.id === selectedStudentId) || visibleStudents[0] || null;

  const existingAssessment = selectedStudent?.assessments[0] || null;

  // Fetch students & assessments when semester changes
  async function reloadForSemester(nextSemester: "Semester 1" | "Semester 2") {
    setLoadingList(true);
    try {
      const res = await fetch(
        `/api/guru/students?semester=${encodeURIComponent(nextSemester)}&academicYear=${encodeURIComponent(
          CURRENT_ACADEMIC_YEAR
        )}`
      );
      if (res.ok) {
        const data = await res.json();
        setStudents(data.students);
      }
    } finally {
      setLoadingList(false);
    }
  }

  // Ensure selectedStudentId stays valid when filter changes
  useEffect(() => {
    if (visibleStudents.length > 0 && !visibleStudents.some((s) => s.id === selectedStudentId)) {
      setSelectedStudentId(visibleStudents[0].id);
    }
  }, [rombelFilter, visibleStudents, selectedStudentId]);

  // Populate form when selected student or semester changes
  useEffect(() => {
    if (!selectedStudent) return;
    const rec = selectedStudent.assessments[0];
    if (rec) {
      setAgamaBudiPekerti(rec.agamaBudiPekerti);
      setJatiDiri(rec.jatiDiri);
      setLiterasiSteams(rec.literasiSteams);
      setKokurikulerEkstra(rec.kokurikulerEkstra || "");
      setCatatanGuru(rec.catatanGuru || "");
      setTinggiBadanCm(rec.tinggiBadanCm !== null ? String(rec.tinggiBadanCm) : "");
      setBeratBadanKg(rec.beratBadanKg !== null ? String(rec.beratBadanKg) : "");
      setSakitDays(String(rec.sakitDays));
      setIzinDays(String(rec.izinDays));
      setTanpaKeteranganDays(String(rec.tanpaKeteranganDays));
      setReportDate(rec.reportDate || DEFAULT_REPORT_DATE);
    } else {
      setAgamaBudiPekerti("");
      setJatiDiri("");
      setLiterasiSteams("");
      setKokurikulerEkstra("");
      setCatatanGuru("");
      setTinggiBadanCm("");
      setBeratBadanKg("");
      setSakitDays("0");
      setIzinDays("0");
      setTanpaKeteranganDays("0");
      setReportDate(DEFAULT_REPORT_DATE);
    }
    setFeedback(null);
  }, [selectedStudent?.id, existingAssessment?.id, semester]);

  async function handleSave(targetStatus: "DRAFT" | "FINAL") {
    if (!selectedStudent) return;
    setFeedback(null);
    setSaving(true);

    try {
      const res = await fetch("/api/guru/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: selectedStudent.id,
          academicYear: CURRENT_ACADEMIC_YEAR,
          semester,
          agamaBudiPekerti,
          jatiDiri,
          literasiSteams,
          kokurikulerEkstra,
          catatanGuru,
          tinggiBadanCm: tinggiBadanCm ? Number.parseInt(tinggiBadanCm, 10) : null,
          beratBadanKg: beratBadanKg ? Number.parseFloat(beratBadanKg) : null,
          sakitDays: Number.parseInt(sakitDays, 10) || 0,
          izinDays: Number.parseInt(izinDays, 10) || 0,
          tanpaKeteranganDays: Number.parseInt(tanpaKeteranganDays, 10) || 0,
          reportDate,
          status: targetStatus,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Gagal menyimpan penilaian perkembangan.",
        });
        setSaving(false);
        return;
      }

      setStudents((prev) =>
        prev.map((s) =>
          s.id === selectedStudent.id ? { ...s, assessments: [data.assessment] } : s
        )
      );
      setFeedback({
        type: "success",
        text:
          targetStatus === "FINAL"
            ? `Rapor ${selectedStudent.fullName} (${semester}) disimpan sebagai FINAL dan siap dicetak.`
            : `Draft penilaian ${selectedStudent.fullName} berhasil disimpan.`,
      });
    } catch {
      setFeedback({ type: "error", text: "Tidak dapat terhubung ke server." });
    } finally {
      setSaving(false);
    }
  }

  function applyNarrativeStarter() {
    if (!selectedStudent) return;
    const callName = selectedStudent.nickname || selectedStudent.fullName.split(" ")[0];
    if (!agamaBudiPekerti) {
      setAgamaBudiPekerti(
        `Ananda ${callName} mulai terbiasa membaca doa sebelum dan sesudah belajar, mengikuti praktik wudhu dan sholat dhuha setiap Jumat dengan tertib, serta bersikap santun kepada guru dan teman.`
      );
    }
    if (!jatiDiri) {
      setJatiDiri(
        `Ananda ${callName} mampu merapikan peralatan main secara mandiri, menjaga kebersihan diri, dan antusias bekerja sama dalam kelompok saat kegiatan proyek di kelas.`
      );
    }
    if (!literasiSteams) {
      setLiterasiSteams(
        `Ananda ${callName} gemar menyimak buku cerita bergambar di pojok baca, mengenal pola dan bilangan sederhana melalui benda konkret, serta berani menceritakan hasil karyanya di depan teman.`
      );
    }
  }

  const waliKelasDisplay = selectedStudent
    ? getWaliKelasForRombel(selectedStudent.rombel, existingAssessment?.teacher.name || teacherName)
    : teacherName;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
      {/* Top Filter & Selection Strip */}
      <div className="no-print bg-white rounded-3xl border border-line p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[11px] font-semibold uppercase text-ink-subtle mb-1">
              Rombongan Belajar
            </label>
            <SelectDropdown
              variant="filter"
              ariaLabel="Filter Rombongan Belajar"
              value={rombelFilter}
              onChange={(val) => setRombelFilter(val)}
              options={[
                { value: "ALL", label: "Semua Rombel" },
                ...ROMBEL_OPTIONS.map((r) => ({ value: r, label: r })),
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase text-ink-subtle mb-1">
              Periode Semester
            </label>
            <SelectDropdown
              variant="filter"
              ariaLabel="Pilih Periode Semester"
              value={semester}
              onChange={(val) => {
                const next = val as "Semester 1" | "Semester 2";
                setSemester(next);
                void reloadForSemester(next);
              }}
              options={SEMESTER_OPTIONS.map((s) => ({
                value: s,
                label: `${s} (${CURRENT_ACADEMIC_YEAR})`,
              }))}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <FileText className="w-4 h-4 text-accent-text shrink-0" />
          <span>
            Format <strong className="text-ink">Penilaian Naratif PAUD</strong> (tanpa konversi
            otomatis nilai angka)
          </span>
        </div>
      </div>

      {loadingList ? (
        <div className="no-print bg-white rounded-3xl border border-line p-10 text-center text-sm text-ink-muted">
          Memuat daftar murid dan penilaian...
        </div>
      ) : !selectedStudent ? (
        <div className="no-print bg-white rounded-3xl border border-line p-10 text-center text-sm text-ink-muted">
          Belum ada murid aktif pada rombongan belajar ini. Admin sekolah dapat menambahkan data
          murid melalui Dashboard Admin.
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: NARRATIVE INPUT FORM (Hidden on Print) */}
          <div className="no-print lg:col-span-6 space-y-5">
            {/* Student Picker List */}
            <div className="bg-white rounded-3xl border border-line p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-sm font-bold text-ink">
                  Pilih Peserta Didik ({visibleStudents.length})
                </h2>
                <span className="text-[11px] text-ink-subtle">
                  {semester} • {CURRENT_ACADEMIC_YEAR}
                </span>
              </div>
              <div className="grid sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto pr-1">
                {visibleStudents.map((student) => {
                  const isSelected = student.id === selectedStudent.id;
                  const status = student.assessments[0]?.status;
                  return (
                    <button
                      key={student.id}
                      type="button"
                      onClick={() => setSelectedStudentId(student.id)}
                      className={`text-left rounded-2xl border px-3 py-2.5 transition-colors ${
                        isSelected
                          ? "bg-brand text-white border-brand shadow-sm"
                          : "bg-canvas hover:border-brand text-ink border-line"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold truncate">{student.fullName}</p>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                            status === "FINAL"
                              ? isSelected
                                ? "bg-emerald-500/20 text-emerald-200"
                                : "bg-emerald-100 text-emerald-800"
                              : status === "DRAFT"
                              ? isSelected
                                ? "bg-amber-500/20 text-amber-200"
                                : "bg-amber-100 text-amber-800"
                              : isSelected
                              ? "bg-white/15 text-white/80"
                              : "bg-surface text-ink-muted"
                          }`}
                        >
                          {status === "FINAL" ? "Final" : status === "DRAFT" ? "Draft" : "Kosong"}
                        </span>
                      </div>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          isSelected ? "text-white/75" : "text-ink-subtle"
                        }`}
                      >
                        {student.rombel} • {student.nis || "Tanpa NIS"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Narrative Assessment Form */}
            <div className="bg-white rounded-3xl border border-line p-6 space-y-4 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-display text-base font-bold text-ink">
                    Input Penilaian Perkembangan Naratif
                  </h2>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Murid: <strong className="text-brand">{selectedStudent.fullName}</strong> (
                    {selectedStudent.rombel})
                  </p>
                </div>
                {!agamaBudiPekerti && !jatiDiri && !literasiSteams && (
                  <button
                    type="button"
                    onClick={applyNarrativeStarter}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand bg-canvas border border-line hover:border-brand px-3 py-1.5 rounded-full transition-colors"
                  >
                    <PenLine className="w-3.5 h-3.5 text-accent-text" />
                    Isi Kerangka Contoh
                  </button>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                    feedback.type === "success"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                      : "bg-rose-50 border-rose-200 text-rose-900"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-semibold text-ink mb-1">
                    1. Nilai Agama dan Budi Pekerti <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={agamaBudiPekerti}
                    onChange={(e) => setAgamaBudiPekerti(e.target.value)}
                    placeholder="Deskripsikan perkembangan ibadah harian, doa, akhlak mulia, rasa syukur, dan kepedulian anak..."
                    className="w-full rounded-xl border border-line p-2.5 text-xs leading-relaxed focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-ink mb-1">
                    2. Jati Diri &amp; Sosial-Emosional <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={jatiDiri}
                    onChange={(e) => setJatiDiri(e.target.value)}
                    placeholder="Deskripsikan kemandirian, regulasi emosi, interaksi dengan teman, dan motorik kasar/halus..."
                    className="w-full rounded-xl border border-line p-2.5 text-xs leading-relaxed focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-ink mb-1">
                    3. Dasar Literasi, Matematika, Sains, Teknologi, Rekayasa &amp; Seni{" "}
                    <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={literasiSteams}
                    onChange={(e) => setLiterasiSteams(e.target.value)}
                    placeholder="Deskripsikan minat baca, komunikasi lisan, eksplorasi STEAM, pemecahan masalah, dan kreativitas seni..."
                    className="w-full rounded-xl border border-line p-2.5 text-xs leading-relaxed focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-ink mb-1">
                    4. Kegiatan Kokurikuler (7 KAIH) &amp; Ekstrakurikuler
                  </label>
                  <textarea
                    rows={2}
                    value={kokurikulerEkstra}
                    onChange={(e) => setKokurikulerEkstra(e.target.value)}
                    placeholder="Catatan kegiatan BTQ, Tari Daerah, Pengenalan Komputer, Bhs. Inggris, ODL, atau 7 KAIH..."
                    className="w-full rounded-xl border border-line p-2.5 text-xs leading-relaxed focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-ink mb-1">
                    5. Catatan &amp; Rekomendasi Guru untuk Orang Tua
                  </label>
                  <textarea
                    rows={2}
                    value={catatanGuru}
                    onChange={(e) => setCatatanGuru(e.target.value)}
                    placeholder="Saran pendampingan hangat yang dapat dilanjutkan orang tua di rumah..."
                    className="w-full rounded-xl border border-line p-2.5 text-xs leading-relaxed focus:outline-none focus:border-brand"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div>
                    <label className="block font-semibold text-ink mb-1">
                      Tinggi Badan (cm)
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={160}
                      value={tinggiBadanCm}
                      onChange={(e) => setTinggiBadanCm(e.target.value)}
                      placeholder="105"
                      className="w-full rounded-xl border border-line px-2.5 py-2 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-ink mb-1">
                      Berat Badan (kg)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min={5}
                      max={80}
                      value={beratBadanKg}
                      onChange={(e) => setBeratBadanKg(e.target.value)}
                      placeholder="16.5"
                      className="w-full rounded-xl border border-line px-2.5 py-2 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block font-semibold text-ink mb-1">
                      Tempat &amp; Tgl Rapor
                    </label>
                    <input
                      type="text"
                      value={reportDate}
                      onChange={(e) => setReportDate(e.target.value)}
                      className="w-full rounded-xl border border-line px-2.5 py-2 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-semibold text-ink mb-1">Sakit (hari)</label>
                    <input
                      type="number"
                      min={0}
                      value={sakitDays}
                      onChange={(e) => setSakitDays(e.target.value)}
                      className="w-full rounded-xl border border-line px-2.5 py-2 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-ink mb-1">Izin (hari)</label>
                    <input
                      type="number"
                      min={0}
                      value={izinDays}
                      onChange={(e) => setIzinDays(e.target.value)}
                      className="w-full rounded-xl border border-line px-2.5 py-2 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-ink mb-1">
                      Tanpa Ket. (hari)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={tanpaKeteranganDays}
                      onChange={(e) => setTanpaKeteranganDays(e.target.value)}
                      className="w-full rounded-xl border border-line px-2.5 py-2 text-xs focus:outline-none focus:border-brand"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave("DRAFT")}
                  className="inline-flex items-center justify-center gap-1.5 border border-brand text-brand hover:bg-canvas disabled:opacity-60 text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                >
                  <Save className="w-3.5 h-3.5" />
                  Simpan Draft
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave("FINAL")}
                  className="inline-flex items-center justify-center gap-1.5 bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {saving ? "Menyimpan..." : "Simpan Final"}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-accent hover:bg-accent-hover text-accent-ink text-xs font-bold px-4 py-2.5 rounded-full transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  Cetak / Simpan PDF
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: LIVE OFFICIAL PAUD REPORT CARD PREVIEW (Printed cleanly to A4 PDF) */}
          <div className="lg:col-span-6">
            <div className="print-clean-card bg-white rounded-3xl border border-line p-6 sm:p-8 shadow-sm space-y-5">
              {/* Kop Surat Resmi */}
              <div className="border-b-2 border-brand pb-4 flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 flex items-center justify-center">
                  <SchoolEmblem className="w-11 h-11" />
                </div>
                <div className="flex-1 text-center pr-8 sm:pr-12">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-subtle">
                    Laporan Perkembangan Peserta Didik PAUD
                  </p>
                  <h3 className="text-sm sm:text-base font-bold text-brand uppercase mt-0.5">
                    {SCHOOL_INFO.fullName}
                  </h3>
                  <p className="text-[11px] text-ink-muted mt-0.5">
                    NPSN {SCHOOL_INFO.npsn} • {SCHOOL_INFO.address}
                  </p>
                </div>
              </div>

              {/* Identitas Murid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs bg-canvas p-4 rounded-xl border border-line">
                <div>
                  <span className="text-ink-subtle">Nama Peserta Didik:</span>
                  <p className="font-bold text-brand">{selectedStudent.fullName}</p>
                </div>
                <div>
                  <span className="text-ink-subtle">Periode Laporan:</span>
                  <p className="font-bold text-brand">
                    {semester} • TA {CURRENT_ACADEMIC_YEAR}
                  </p>
                </div>
                <div>
                  <span className="text-ink-subtle">NIS / Kelompok:</span>
                  <p className="font-semibold text-ink">
                    {selectedStudent.nis || "-"} / {selectedStudent.rombel}
                  </p>
                </div>
                <div>
                  <span className="text-ink-subtle">Tempat, Tanggal Lahir:</span>
                  <p className="font-medium text-ink">
                    {selectedStudent.birthPlace || "Sidoarjo"},{" "}
                    {formatTanggalIndonesia(selectedStudent.birthDate)}
                  </p>
                </div>
              </div>

              {/* Capaian Pembelajaran Naratif */}
              <div className="space-y-3 text-xs leading-relaxed">
                <div className="border border-line rounded-xl p-3.5 break-inside-avoid">
                  <p className="font-bold text-brand mb-1">1. Nilai Agama dan Budi Pekerti</p>
                  <p className="text-ink-muted whitespace-pre-line">
                    {agamaBudiPekerti || (
                      <span className="italic text-ink-subtle">
                        Belum diisi — tulis narasi perkembangan anak pada formulir di samping.
                      </span>
                    )}
                  </p>
                </div>

                <div className="border border-line rounded-xl p-3.5 break-inside-avoid">
                  <p className="font-bold text-brand mb-1">2. Jati Diri &amp; Sosial-Emosional</p>
                  <p className="text-ink-muted whitespace-pre-line">
                    {jatiDiri || (
                      <span className="italic text-ink-subtle">
                        Belum diisi — tulis narasi perkembangan anak pada formulir di samping.
                      </span>
                    )}
                  </p>
                </div>

                <div className="border border-line rounded-xl p-3.5 break-inside-avoid">
                  <p className="font-bold text-brand mb-1">
                    3. Dasar-Dasar Literasi, Matematika, Sains, Teknologi, Rekayasa &amp; Seni
                  </p>
                  <p className="text-ink-muted whitespace-pre-line">
                    {literasiSteams || (
                      <span className="italic text-ink-subtle">
                        Belum diisi — tulis narasi perkembangan anak pada formulir di samping.
                      </span>
                    )}
                  </p>
                </div>

                {kokurikulerEkstra && (
                  <div className="border border-line rounded-xl p-3.5 break-inside-avoid">
                    <p className="font-bold text-brand mb-1">
                      4. Kokurikuler (7 KAIH) &amp; Ekstrakurikuler
                    </p>
                    <p className="text-ink-muted whitespace-pre-line">{kokurikulerEkstra}</p>
                  </div>
                )}

                {catatanGuru && (
                  <div className="border border-line bg-canvas rounded-xl p-3.5 break-inside-avoid">
                    <p className="font-bold text-brand mb-1">
                      Catatan &amp; Rekomendasi untuk Orang Tua
                    </p>
                    <p className="text-ink-muted whitespace-pre-line">{catatanGuru}</p>
                  </div>
                )}
              </div>

              {/* Ringkasan Pertumbuhan & Kehadiran */}
              <div className="grid grid-cols-2 gap-3 text-xs break-inside-avoid">
                <div className="border border-line rounded-xl p-3">
                  <p className="font-bold text-brand mb-1.5">Pertumbuhan Fisik</p>
                  <div className="flex justify-between text-ink-muted">
                    <span>Tinggi Badan</span>
                    <strong className="text-ink">
                      {tinggiBadanCm ? `${tinggiBadanCm} cm` : "-"}
                    </strong>
                  </div>
                  <div className="flex justify-between text-ink-muted mt-1">
                    <span>Berat Badan</span>
                    <strong className="text-ink">
                      {beratBadanKg ? `${beratBadanKg} kg` : "-"}
                    </strong>
                  </div>
                </div>

                <div className="border border-line rounded-xl p-3">
                  <p className="font-bold text-brand mb-1.5">Rekap Kehadiran</p>
                  <div className="flex justify-between text-ink-muted">
                    <span>Sakit / Izin</span>
                    <strong className="text-ink">
                      {sakitDays || 0} / {izinDays || 0} hari
                    </strong>
                  </div>
                  <div className="flex justify-between text-ink-muted mt-1">
                    <span>Tanpa Keterangan</span>
                    <strong className="text-ink">{tanpaKeteranganDays || 0} hari</strong>
                  </div>
                </div>
              </div>

              {/* Blok Tanda Tangan */}
              <div className="pt-4 grid grid-cols-3 gap-3 text-[11px] text-ink-muted text-center break-inside-avoid">
                <div className="flex flex-col justify-between">
                  <div>
                    <p>Mengetahui,</p>
                    <p>Orang Tua / Wali</p>
                  </div>
                  <p className="font-semibold text-ink mt-12 border-t border-line pt-1 mx-2">
                    {selectedStudent.parentName}
                  </p>
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p>Mengetahui,</p>
                    <p>Kepala {SCHOOL_INFO.shortName}</p>
                  </div>
                  <p className="font-semibold text-ink mt-12 border-t border-line pt-1 mx-2">
                    {SCHOOL_INFO.principal}
                  </p>
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p>{reportDate || DEFAULT_REPORT_DATE}</p>
                    <p>Wali {selectedStudent.rombel}</p>
                  </div>
                  <p className="font-semibold text-ink mt-12 border-t border-line pt-1 mx-2">
                    {waliKelasDisplay}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
