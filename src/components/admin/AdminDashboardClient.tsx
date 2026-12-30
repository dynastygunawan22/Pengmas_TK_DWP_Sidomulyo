"use client";

import { useState, FormEvent } from "react";
import {
  Search,
  Plus,
  CheckCircle2,
  XCircle,
  ClipboardCheck,
  Users,
  UserCog,
  Pencil,
  Trash2,
  UserPlus,
  X,
  AlertCircle,
} from "lucide-react";
import {
  getPmbStatusMeta,
  PMB_STATUS_LIST,
  PMB_STATUS_META,
  ROMBEL_OPTIONS,
  formatTanggalIndonesia,
  formatDateInputValue,
} from "@/lib/constants";
import { SelectDropdown } from "@/components/ui/SelectDropdown";

export interface AdminPmbItem {
  id: string;
  registrationNo: string;
  academicYear: string;
  childFullName: string;
  childNickname: string | null;
  gender: string;
  birthPlace: string;
  birthDate: string;
  targetGroup: string;
  parentName: string;
  parentRelation: string;
  whatsapp: string;
  address: string;
  hasAkta: boolean;
  hasKk: boolean;
  hasFoto: boolean;
  adminNotes: string | null;
  status: string;
  createdAt: string;
  student: { id: string; nis: string | null; rombel: string } | null;
}

export interface AdminStudentItem {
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
  whatsapp: string;
  address: string;
  status: string;
  _count: { assessments: number };
}

export interface AdminUserItem {
  id: string;
  username: string;
  name: string;
  role: string;
  jabatan: string | null;
  rombel: string | null;
  isActive: boolean;
  createdAt: string;
  _count: { assessments: number };
}

interface AdminDashboardClientProps {
  currentUserId: string;
  initialRegistrations: AdminPmbItem[];
  initialStudents: AdminStudentItem[];
  initialUsers: AdminUserItem[];
}

type AdminTab = "pmb" | "students" | "teachers";

export function AdminDashboardClient({
  currentUserId,
  initialRegistrations,
  initialStudents,
  initialUsers,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("pmb");
  const [registrations, setRegistrations] = useState<AdminPmbItem[]>(initialRegistrations);
  const [students, setStudents] = useState<AdminStudentItem[]>(initialStudents);
  const [users, setUsers] = useState<AdminUserItem[]>(initialUsers);

  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // PMB filters & verification modal
  const [pmbSearch, setPmbSearch] = useState("");
  const [pmbStatusFilter, setPmbStatusFilter] = useState("ALL");
  const [selectedPmb, setSelectedPmb] = useState<AdminPmbItem | null>(null);
  const [pmbSaving, setPmbSaving] = useState(false);
  const [enrollRombel, setEnrollRombel] = useState<string>("Kelompok A-1");
  const [enrolling, setEnrolling] = useState(false);

  // Student filters & modal
  const [studentSearch, setStudentSearch] = useState("");
  const [studentRombelFilter, setStudentRombelFilter] = useState("ALL");
  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<AdminStudentItem | null>(null);
  const [studentSaving, setStudentSaving] = useState(false);
  const [studentForm, setStudentForm] = useState({
    nis: "",
    fullName: "",
    nickname: "",
    gender: "P",
    birthPlace: "Sidoarjo",
    birthDate: "2022-01-01",
    rombel: "Kelompok A-1",
    parentName: "",
    whatsapp: "",
    address: "",
    status: "AKTIF",
  });

  // Teacher modal
  const [teacherModalOpen, setTeacherModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<AdminUserItem | null>(null);
  const [teacherSaving, setTeacherSaving] = useState(false);
  const [teacherForm, setTeacherForm] = useState({
    username: "",
    name: "",
    password: "",
    role: "GURU",
    jabatan: "",
    rombel: "",
    isActive: true,
  });

  function showToast(type: "success" | "error", text: string) {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4500);
  }

  // Stats
  const totalPmb = registrations.length;
  const pendingPmb = registrations.filter((r) => r.status === "MENUNGGU_VERIFIKASI").length;
  const activeStudentsCount = students.filter((s) => s.status === "AKTIF").length;
  const activeTeachersCount = users.filter((u) => u.role === "GURU" && u.isActive).length;

  // Filtered lists
  const filteredPmb = registrations.filter((item) => {
    if (pmbStatusFilter !== "ALL" && item.status !== pmbStatusFilter) return false;
    if (!pmbSearch.trim()) return true;
    const q = pmbSearch.toLowerCase();
    return (
      item.registrationNo.toLowerCase().includes(q) ||
      item.childFullName.toLowerCase().includes(q) ||
      item.parentName.toLowerCase().includes(q) ||
      item.whatsapp.toLowerCase().includes(q)
    );
  });

  const filteredStudents = students.filter((item) => {
    if (studentRombelFilter !== "ALL" && item.rombel !== studentRombelFilter) return false;
    if (!studentSearch.trim()) return true;
    const q = studentSearch.toLowerCase();
    return (
      item.fullName.toLowerCase().includes(q) ||
      (item.nis || "").toLowerCase().includes(q) ||
      item.parentName.toLowerCase().includes(q)
    );
  });

  // --- PMB Handlers ---
  function openVerifyModal(item: AdminPmbItem) {
    setSelectedPmb({ ...item });
    setEnrollRombel(item.targetGroup === "TK B" ? "Kelompok B" : "Kelompok A-1");
  }

  async function handleSavePmbVerification(e: FormEvent) {
    e.preventDefault();
    if (!selectedPmb) return;
    setPmbSaving(true);
    try {
      const res = await fetch(`/api/admin/pmb/${selectedPmb.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: selectedPmb.status,
          hasAkta: selectedPmb.hasAkta,
          hasKk: selectedPmb.hasKk,
          hasFoto: selectedPmb.hasFoto,
          adminNotes: selectedPmb.adminNotes || null,
          targetGroup: selectedPmb.targetGroup,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Gagal menyimpan verifikasi PMB.");
        setPmbSaving(false);
        return;
      }
      setRegistrations((prev) =>
        prev.map((r) => (r.id === data.registration.id ? data.registration : r))
      );
      setSelectedPmb(data.registration);
      showToast("success", `Status ${data.registration.registrationNo} berhasil diperbarui.`);
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    } finally {
      setPmbSaving(false);
    }
  }

  async function handleEnrollPmb() {
    if (!selectedPmb) return;
    setEnrolling(true);
    try {
      const res = await fetch(`/api/admin/pmb/${selectedPmb.id}/enroll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rombel: enrollRombel }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Gagal mendaftarkan ke data murid.");
        setEnrolling(false);
        return;
      }
      const newStudent: AdminStudentItem = { ...data.student, _count: { assessments: 0 } };
      setStudents((prev) => [...prev, newStudent]);
      setRegistrations((prev) =>
        prev.map((r) =>
          r.id === selectedPmb.id
            ? {
                ...r,
                status: "DITERIMA",
                student: {
                  id: newStudent.id,
                  nis: newStudent.nis,
                  rombel: newStudent.rombel,
                },
              }
            : r
        )
      );
      setSelectedPmb((prev) =>
        prev
          ? {
              ...prev,
              status: "DITERIMA",
              student: { id: newStudent.id, nis: newStudent.nis, rombel: newStudent.rombel },
            }
          : null
      );
      showToast(
        "success",
        `${newStudent.fullName} resmi masuk sebagai murid aktif di ${newStudent.rombel} (NIS: ${newStudent.nis}).`
      );
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    } finally {
      setEnrolling(false);
    }
  }

  async function handleDeletePmb(item: AdminPmbItem) {
    if (!window.confirm(`Hapus data pendaftaran ${item.registrationNo} (${item.childFullName})?`)) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/pmb/${item.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        showToast("error", data.error || "Gagal menghapus pendaftar.");
        return;
      }
      setRegistrations((prev) => prev.filter((r) => r.id !== item.id));
      if (selectedPmb?.id === item.id) setSelectedPmb(null);
      showToast("success", `Pendaftar ${item.registrationNo} dihapus.`);
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    }
  }

  // --- Student Handlers ---
  function openCreateStudentModal() {
    setEditingStudent(null);
    setStudentForm({
      nis: "",
      fullName: "",
      nickname: "",
      gender: "P",
      birthPlace: "Sidoarjo",
      birthDate: "2022-01-01",
      rombel: "Kelompok A-1",
      parentName: "",
      whatsapp: "",
      address: "",
      status: "AKTIF",
    });
    setStudentModalOpen(true);
  }

  function openEditStudentModal(s: AdminStudentItem) {
    setEditingStudent(s);
    setStudentForm({
      nis: s.nis || "",
      fullName: s.fullName,
      nickname: s.nickname || "",
      gender: s.gender,
      birthPlace: s.birthPlace || "",
      birthDate: formatDateInputValue(s.birthDate),
      rombel: s.rombel,
      parentName: s.parentName,
      whatsapp: s.whatsapp,
      address: s.address,
      status: s.status,
    });
    setStudentModalOpen(true);
  }

  async function handleSaveStudent(e: FormEvent) {
    e.preventDefault();
    setStudentSaving(true);
    try {
      const url = editingStudent
        ? `/api/admin/students/${editingStudent.id}`
        : "/api/admin/students";
      const method = editingStudent ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(studentForm),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Gagal menyimpan data murid.");
        setStudentSaving(false);
        return;
      }

      if (editingStudent) {
        setStudents((prev) => prev.map((s) => (s.id === data.student.id ? data.student : s)));
        showToast("success", `Data murid ${data.student.fullName} diperbarui.`);
      } else {
        setStudents((prev) => [...prev, data.student]);
        showToast("success", `Murid baru ${data.student.fullName} ditambahkan.`);
      }
      setStudentModalOpen(false);
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    } finally {
      setStudentSaving(false);
    }
  }

  async function handleDeleteStudent(s: AdminStudentItem) {
    if (
      !window.confirm(
        `Hapus data murid "${s.fullName}"? Seluruh penilaian rapor terkait murid ini juga akan terhapus.`
      )
    ) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/students/${s.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        showToast("error", data.error || "Gagal menghapus data murid.");
        return;
      }
      setStudents((prev) => prev.filter((item) => item.id !== s.id));
      showToast("success", `Data murid ${s.fullName} dihapus.`);
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    }
  }

  // --- Teacher Account Handlers ---
  function openCreateTeacherModal() {
    setEditingTeacher(null);
    setTeacherForm({
      username: "",
      name: "",
      password: "",
      role: "GURU",
      jabatan: "",
      rombel: "Kelompok A-1",
      isActive: true,
    });
    setTeacherModalOpen(true);
  }

  function openEditTeacherModal(u: AdminUserItem) {
    setEditingTeacher(u);
    setTeacherForm({
      username: u.username,
      name: u.name,
      password: "",
      role: u.role,
      jabatan: u.jabatan || "",
      rombel: u.rombel || "",
      isActive: u.isActive,
    });
    setTeacherModalOpen(true);
  }

  async function handleSaveTeacher(e: FormEvent) {
    e.preventDefault();
    setTeacherSaving(true);
    try {
      if (editingTeacher) {
        const res = await fetch(`/api/admin/teachers/${editingTeacher.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: teacherForm.name,
            role: teacherForm.role,
            jabatan: teacherForm.jabatan || null,
            rombel: teacherForm.rombel || null,
            isActive: teacherForm.isActive,
            newPassword: teacherForm.password || "",
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast("error", data.error || "Gagal memperbarui akun.");
          setTeacherSaving(false);
          return;
        }
        setUsers((prev) => prev.map((u) => (u.id === data.user.id ? data.user : u)));
        showToast("success", `Akun ${data.user.name} diperbarui.`);
      } else {
        const res = await fetch("/api/admin/teachers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: teacherForm.username,
            name: teacherForm.name,
            password: teacherForm.password,
            role: teacherForm.role,
            jabatan: teacherForm.jabatan,
            rombel: teacherForm.rombel || null,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          showToast("error", data.error || "Gagal membuat akun baru.");
          setTeacherSaving(false);
          return;
        }
        setUsers((prev) => [...prev, data.user]);
        showToast("success", `Akun ${data.user.username} berhasil dibuat.`);
      }
      setTeacherModalOpen(false);
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    } finally {
      setTeacherSaving(false);
    }
  }

  async function handleDeleteTeacher(u: AdminUserItem) {
    if (!window.confirm(`Hapus akun "${u.name}" (${u.username})?`)) return;
    try {
      const res = await fetch(`/api/admin/teachers/${u.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Gagal menghapus akun.");
        return;
      }
      setUsers((prev) => prev.filter((item) => item.id !== u.id));
      showToast("success", `Akun ${u.username} berhasil dihapus.`);
    } catch {
      showToast("error", "Gagal terhubung ke server.");
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-xs sm:text-sm ${
            toast.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-rose-50 border-rose-200 text-rose-900"
          }`}
        >
          <div className="flex items-center gap-2">
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{toast.text}</span>
          </div>
          <button type="button" onClick={() => setToast(null)} className="opacity-70 hover:opacity-100">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-line p-5 border-l-4 border-l-brand">
          <p className="text-xs text-ink-subtle">Total Pendaftar PMB</p>
          <p className="font-display text-2xl font-bold text-brand mt-1">{totalPmb}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 border-l-4 border-l-accent">
          <p className="text-xs text-ink-subtle">Menunggu Verifikasi</p>
          <p className="font-display text-2xl font-bold text-accent-text mt-1">{pendingPmb}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 border-l-4 border-l-emerald-700">
          <p className="text-xs text-ink-subtle">Murid Aktif (2026/2027)</p>
          <p className="font-display text-2xl font-bold text-emerald-800 mt-1">
            {activeStudentsCount}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 border-l-4 border-l-brand-soft">
          <p className="text-xs text-ink-subtle">Akun Guru Aktif</p>
          <p className="font-display text-2xl font-bold text-ink mt-1">{activeTeachersCount}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 md:inline-flex md:gap-1.5 md:p-1.5 md:rounded-2xl md:bg-surface md:border md:border-line">
        <button
          type="button"
          onClick={() => setActiveTab("pmb")}
          className={`inline-flex items-center gap-2 px-3.5 md:px-4 py-2 rounded-full md:rounded-xl border md:border-0 text-xs sm:text-sm transition-all ${
            activeTab === "pmb"
              ? "bg-brand border-brand text-white font-semibold shadow-sm"
              : "bg-white border-line text-ink-muted hover:text-ink hover:border-brand/50 md:bg-transparent md:hover:bg-white/70 font-medium"
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          Pendaftar PMB ({totalPmb})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("students")}
          className={`inline-flex items-center gap-2 px-3.5 md:px-4 py-2 rounded-full md:rounded-xl border md:border-0 text-xs sm:text-sm transition-all ${
            activeTab === "students"
              ? "bg-brand border-brand text-white font-semibold shadow-sm"
              : "bg-white border-line text-ink-muted hover:text-ink hover:border-brand/50 md:bg-transparent md:hover:bg-white/70 font-medium"
          }`}
        >
          <Users className="w-4 h-4" />
          Data Murid ({students.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("teachers")}
          className={`inline-flex items-center gap-2 px-3.5 md:px-4 py-2 rounded-full md:rounded-xl border md:border-0 text-xs sm:text-sm transition-all ${
            activeTab === "teachers"
              ? "bg-brand border-brand text-white font-semibold shadow-sm"
              : "bg-white border-line text-ink-muted hover:text-ink hover:border-brand/50 md:bg-transparent md:hover:bg-white/70 font-medium"
          }`}
        >
          <UserCog className="w-4 h-4" />
          Manajemen Akun Guru ({users.length})
        </button>
      </div>

      {/* ================= TAB 1: PENDAFTAR PMB ================= */}
      {activeTab === "pmb" && (
        <div className="bg-white rounded-3xl border border-line shadow-sm">
          <div className="p-5 sm:p-6 border-b border-line flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-ink">
                Daftar Pendaftar PMB Online
              </h2>
              <p className="text-xs text-ink-muted">
                Periksa kelengkapan berkas, ubah status verifikasi, dan daftarkan calon murid
                diterima ke rombongan belajar.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pmbSearch}
                  onChange={(e) => setPmbSearch(e.target.value)}
                  placeholder="Cari nomor / nama / WA..."
                  className="rounded-xl border border-line pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-brand"
                />
              </div>
              <SelectDropdown
                variant="filter"
                align="right"
                ariaLabel="Filter Status Pendaftar PMB"
                value={pmbStatusFilter}
                onChange={(val) => setPmbStatusFilter(val)}
                options={[
                  { value: "ALL", label: "Semua Status" },
                  ...PMB_STATUS_LIST.map((key) => ({
                    value: key,
                    label: PMB_STATUS_META[key].label,
                  })),
                ]}
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-b-3xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-canvas text-ink-muted border-b border-line">
                <tr>
                  <th className="py-3 px-4 font-semibold">No. Pendaftaran</th>
                  <th className="py-3 px-4 font-semibold">Calon Murid</th>
                  <th className="py-3 px-4 font-semibold">Kelompok</th>
                  <th className="py-3 px-4 font-semibold">Orang Tua / WA</th>
                  <th className="py-3 px-4 font-semibold">Berkas</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredPmb.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-xs text-ink-muted">
                      Tidak ada data pendaftar yang cocok dengan filter pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredPmb.map((item) => {
                    const meta = getPmbStatusMeta(item.status);
                    const docsDone = [item.hasAkta, item.hasKk, item.hasFoto].filter(Boolean).length;
                    return (
                      <tr key={item.id} className="hover:bg-canvas/60">
                        <td className="py-3.5 px-4 font-semibold text-brand whitespace-nowrap">
                          {item.registrationNo}
                          <p className="text-[11px] font-normal text-ink-subtle">
                            {formatTanggalIndonesia(item.createdAt)}
                          </p>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-medium text-ink">{item.childFullName}</p>
                          <p className="text-[11px] text-ink-subtle">
                            {item.gender === "L" ? "Laki-laki" : "Perempuan"} • {item.birthPlace},{" "}
                            {formatTanggalIndonesia(item.birthDate)}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">{item.targetGroup}</td>
                        <td className="py-3.5 px-4 text-ink-muted">
                          <p>{item.parentName}</p>
                          <p className="text-[11px] text-ink-subtle">{item.whatsapp}</p>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                              docsDone === 3
                                ? "bg-emerald-50 text-emerald-800"
                                : "bg-surface text-ink-muted"
                            }`}
                          >
                            {docsDone}/3 Berkas
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full border ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                          {item.student && (
                            <p className="text-[11px] text-emerald-700 mt-1">
                              Masuk: {item.student.rombel}
                            </p>
                          )}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openVerifyModal(item)}
                              className="bg-brand hover:bg-brand-dark text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors"
                            >
                              Verifikasi
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePmb(item)}
                              title="Hapus Pendaftar"
                              className="p-1.5 rounded-full border border-line text-ink-subtle hover:text-rose-600 hover:border-rose-200 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= TAB 2: DATA MURID ================= */}
      {activeTab === "students" && (
        <div className="bg-white rounded-3xl border border-line shadow-sm">
          <div className="p-5 sm:p-6 border-b border-line flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-ink">Pengelolaan Data Murid</h2>
              <p className="text-xs text-ink-muted">
                Kelola rombongan belajar Kelompok A-1, A-2, dan B untuk penilaian rapor guru.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Cari nama / NIS / ortu..."
                  className="rounded-xl border border-line pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-brand"
                />
              </div>
              <SelectDropdown
                variant="filter"
                align="right"
                ariaLabel="Filter Rombel Murid"
                value={studentRombelFilter}
                onChange={(val) => setStudentRombelFilter(val)}
                options={[
                  { value: "ALL", label: "Semua Rombel" },
                  ...ROMBEL_OPTIONS.map((r) => ({ value: r, label: r })),
                ]}
              />
              <button
                type="button"
                onClick={openCreateStudentModal}
                className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-bold px-4 py-1.5 rounded-full transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Murid
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-b-3xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-canvas text-ink-muted border-b border-line">
                <tr>
                  <th className="py-3 px-4 font-semibold">NIS</th>
                  <th className="py-3 px-4 font-semibold">Nama Murid</th>
                  <th className="py-3 px-4 font-semibold">Rombel</th>
                  <th className="py-3 px-4 font-semibold">Orang Tua / WA</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold">Rapor</th>
                  <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-xs text-ink-muted">
                      Belum ada data murid untuk filter ini.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-canvas/60">
                      <td className="py-3.5 px-4 font-mono text-xs text-brand font-semibold whitespace-nowrap">
                        {s.nis || "-"}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-ink">{s.fullName}</p>
                        <p className="text-[11px] text-ink-subtle">
                          {s.gender === "L" ? "Laki-laki" : "Perempuan"} • Lahir{" "}
                          {formatTanggalIndonesia(s.birthDate)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap font-medium text-brand">
                        {s.rombel}
                      </td>
                      <td className="py-3.5 px-4 text-ink-muted">
                        <p>{s.parentName}</p>
                        <p className="text-[11px] text-ink-subtle">{s.whatsapp}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            s.status === "AKTIF"
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : "bg-surface text-ink-muted border-line"
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-ink-muted">
                        {s._count.assessments} catatan
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditStudentModal(s)}
                            className="inline-flex items-center gap-1 border border-line hover:border-brand text-brand text-xs font-medium px-3 py-1 rounded-full transition-colors"
                          >
                            <Pencil className="w-3 h-3" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(s)}
                            className="p-1.5 rounded-full border border-line text-ink-subtle hover:text-rose-600 hover:border-rose-200 transition-colors"
                            title="Hapus Murid"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= TAB 3: MANAJEMEN AKUN GURU ================= */}
      {activeTab === "teachers" && (
        <div className="bg-white rounded-3xl border border-line overflow-hidden shadow-sm">
          <div className="p-5 sm:p-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-bold text-ink">
                Manajemen Akun Guru &amp; Admin
              </h2>
              <p className="text-xs text-ink-muted">
                Kelola akses masuk guru wali kelas untuk pengisian penilaian naratif dan cetak rapor
                PAUD.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateTeacherModal}
              className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-hover text-white text-xs font-bold px-4 py-2 rounded-full self-start transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Tambah Akun Guru
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-canvas text-ink-muted border-b border-line">
                <tr>
                  <th className="py-3 px-4 font-semibold">Nama &amp; Jabatan</th>
                  <th className="py-3 px-4 font-semibold">Username</th>
                  <th className="py-3 px-4 font-semibold">Peran</th>
                  <th className="py-3 px-4 font-semibold">Rombel Ampuan</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-canvas/60">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-ink">{u.name}</p>
                      <p className="text-[11px] text-ink-subtle">{u.jabatan || "-"}</p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-ink-muted">{u.username}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          u.role === "ADMIN"
                            ? "bg-brand text-white"
                            : "bg-surface text-ink-muted"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-ink-muted">{u.rombel || "Semua / Umum"}</td>
                    <td className="py-3.5 px-4">
                      {u.isActive ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Aktif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-700">
                          <XCircle className="w-3.5 h-3.5" /> Nonaktif
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditTeacherModal(u)}
                          className="inline-flex items-center gap-1 border border-line hover:border-brand text-brand text-xs font-medium px-3 py-1 rounded-full transition-colors"
                        >
                          <Pencil className="w-3 h-3" />
                          Kelola
                        </button>
                        {u.id !== currentUserId && (
                          <button
                            type="button"
                            onClick={() => handleDeleteTeacher(u)}
                            className="p-1.5 rounded-full border border-line text-ink-subtle hover:text-rose-600 hover:border-rose-200 transition-colors"
                            title="Hapus Akun"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= MODAL: VERIFIKASI PMB ================= */}
      {selectedPmb && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-brand-deep/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedPmb(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full border border-line shadow-2xl my-8"
          >
            <div className="bg-brand text-white px-6 py-4 rounded-t-3xl flex items-center justify-between">
              <div>
                <p className="text-xs text-accent-light font-semibold uppercase tracking-wider">
                  Verifikasi Berkas PMB
                </p>
                <h3 className="font-serif text-lg font-semibold">
                  {selectedPmb.registrationNo} — {selectedPmb.childFullName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPmb(null)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePmbVerification} className="p-6 space-y-5 text-xs sm:text-sm">
              {/* Applicant Info */}
              <div className="grid sm:grid-cols-2 gap-3 bg-canvas rounded-2xl border border-line p-4 text-xs">
                <div>
                  <p className="text-ink-subtle">Nama Lengkap / Panggilan</p>
                  <p className="font-semibold text-ink">
                    {selectedPmb.childFullName}
                    {selectedPmb.childNickname ? ` (${selectedPmb.childNickname})` : ""}
                  </p>
                </div>
                <div>
                  <p className="text-ink-subtle">Tempat, Tanggal Lahir</p>
                  <p className="font-medium text-ink">
                    {selectedPmb.birthPlace}, {formatTanggalIndonesia(selectedPmb.birthDate)}
                  </p>
                </div>
                <div>
                  <p className="text-ink-subtle">Orang Tua / Wali</p>
                  <p className="font-medium text-ink">
                    {selectedPmb.parentName} ({selectedPmb.parentRelation}) •{" "}
                    {selectedPmb.whatsapp}
                  </p>
                </div>
                <div>
                  <p className="text-ink-subtle">Alamat Domisili</p>
                  <p className="text-ink">{selectedPmb.address}</p>
                </div>
              </div>

              {/* Checklist Berkas */}
              <div>
                <p className="text-xs font-semibold text-ink mb-2">
                  Pemeriksaan Kelengkapan Berkas Fisik
                </p>
                <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
                  <label className="flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 cursor-pointer hover:bg-canvas">
                    <input
                      type="checkbox"
                      checked={selectedPmb.hasAkta}
                      onChange={(e) =>
                        setSelectedPmb({ ...selectedPmb, hasAkta: e.target.checked })
                      }
                      className="rounded border-line text-brand"
                    />
                    <span>Akta Kelahiran</span>
                  </label>
                  <label className="flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 cursor-pointer hover:bg-canvas">
                    <input
                      type="checkbox"
                      checked={selectedPmb.hasKk}
                      onChange={(e) => setSelectedPmb({ ...selectedPmb, hasKk: e.target.checked })}
                      className="rounded border-line text-brand"
                    />
                    <span>Kartu Keluarga (KK)</span>
                  </label>
                  <label className="flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 cursor-pointer hover:bg-canvas">
                    <input
                      type="checkbox"
                      checked={selectedPmb.hasFoto}
                      onChange={(e) =>
                        setSelectedPmb({ ...selectedPmb, hasFoto: e.target.checked })
                      }
                      className="rounded border-line text-brand"
                    />
                    <span>Pas Foto Anak</span>
                  </label>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Status Verifikasi
                  </label>
                  <SelectDropdown
                    ariaLabel="Status Verifikasi"
                    value={selectedPmb.status}
                    onChange={(val) => setSelectedPmb({ ...selectedPmb, status: val })}
                    options={PMB_STATUS_LIST.map((key) => ({
                      value: key,
                      label: PMB_STATUS_META[key].label,
                    }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Kelompok Tujuan
                  </label>
                  <SelectDropdown
                    ariaLabel="Kelompok Tujuan"
                    value={selectedPmb.targetGroup}
                    onChange={(val) => setSelectedPmb({ ...selectedPmb, targetGroup: val })}
                    options={[
                      { value: "TK A", label: "TK A" },
                      { value: "TK B", label: "TK B" },
                    ]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Catatan Admin (ditampilkan di halaman Cek Status)
                </label>
                <textarea
                  rows={2}
                  value={selectedPmb.adminNotes || ""}
                  onChange={(e) => setSelectedPmb({ ...selectedPmb, adminNotes: e.target.value })}
                  placeholder="Contoh: Mohon membawa fotokopi KK saat kunjungan verifikasi."
                  className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                />
              </div>

              {/* Promote to Active Student */}
              <div className="rounded-2xl border border-line bg-canvas p-4 space-y-2.5">
                <p className="text-xs font-bold text-ink">Penetapan ke Data Murid Aktif</p>
                {selectedPmb.student ? (
                  <p className="text-xs text-emerald-800">
                    Calon murid ini sudah terdaftar sebagai murid aktif di{" "}
                    <strong>{selectedPmb.student.rombel}</strong> (NIS:{" "}
                    <strong>{selectedPmb.student.nis || "-"}</strong>).
                  </p>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <SelectDropdown
                      variant="filter"
                      ariaLabel="Pilih Rombel Penetapan"
                      value={enrollRombel}
                      onChange={(val) => setEnrollRombel(val)}
                      options={ROMBEL_OPTIONS.map((r) => ({ value: r, label: r }))}
                    />
                    <button
                      type="button"
                      disabled={enrolling}
                      onClick={handleEnrollPmb}
                      className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold px-4 py-1.5 rounded-full transition-colors"
                    >
                      {enrolling ? "Memproses..." : "Tetapkan Diterima & Masuk Data Murid"}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-line">
                <button
                  type="button"
                  onClick={() => setSelectedPmb(null)}
                  className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-brand"
                >
                  Tutup
                </button>
                <button
                  type="submit"
                  disabled={pmbSaving}
                  className="bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                >
                  {pmbSaving ? "Menyimpan..." : "Simpan Perubahan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: TAMBAH / EDIT MURID ================= */}
      {studentModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-brand-deep/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setStudentModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-xl w-full border border-line shadow-2xl my-8"
          >
            <div className="bg-brand text-white px-6 py-4 rounded-t-3xl flex items-center justify-between">
              <h3 className="font-display text-base font-bold">
                {editingStudent ? "Edit Data Murid" : "Tambah Murid Aktif"}
              </h3>
              <button
                type="button"
                onClick={() => setStudentModalOpen(false)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="p-6 space-y-4 text-xs sm:text-sm">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    NIS (Opsional)
                  </label>
                  <input
                    type="text"
                    value={studentForm.nis}
                    onChange={(e) => setStudentForm({ ...studentForm, nis: e.target.value })}
                    placeholder="2026-A1-003"
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Rombel <span className="text-rose-600">*</span>
                  </label>
                  <SelectDropdown
                    ariaLabel="Rombel Murid"
                    value={studentForm.rombel}
                    onChange={(val) => setStudentForm({ ...studentForm, rombel: val })}
                    options={ROMBEL_OPTIONS.map((r) => ({ value: r, label: r }))}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Nama Lengkap <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.fullName}
                    onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })}
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Panggilan
                  </label>
                  <input
                    type="text"
                    value={studentForm.nickname}
                    onChange={(e) => setStudentForm({ ...studentForm, nickname: e.target.value })}
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Jenis Kelamin
                  </label>
                  <SelectDropdown
                    ariaLabel="Jenis Kelamin Murid"
                    value={studentForm.gender}
                    onChange={(val) => setStudentForm({ ...studentForm, gender: val })}
                    options={[
                      { value: "P", label: "Perempuan" },
                      { value: "L", label: "Laki-laki" },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    value={studentForm.birthPlace}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, birthPlace: e.target.value })
                    }
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Tanggal Lahir <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={studentForm.birthDate}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, birthDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Nama Orang Tua / Wali <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.parentName}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, parentName: e.target.value })
                    }
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Nomor WhatsApp <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.whatsapp}
                    onChange={(e) => setStudentForm({ ...studentForm, whatsapp: e.target.value })}
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Alamat <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.address}
                    onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })}
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Status</label>
                  <SelectDropdown
                    ariaLabel="Status Murid"
                    value={studentForm.status}
                    onChange={(val) => setStudentForm({ ...studentForm, status: val })}
                    options={[
                      { value: "AKTIF", label: "AKTIF" },
                      { value: "LULUS", label: "LULUS" },
                      { value: "PINDAH", label: "PINDAH" },
                    ]}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setStudentModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-brand"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={studentSaving}
                  className="bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                >
                  {studentSaving ? "Menyimpan..." : "Simpan Data Murid"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: TAMBAH / EDIT AKUN GURU ================= */}
      {teacherModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-brand-deep/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setTeacherModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-lg w-full border border-line shadow-2xl my-8"
          >
            <div className="bg-brand text-white px-6 py-4 rounded-t-3xl flex items-center justify-between">
              <h3 className="font-display text-base font-bold">
                {editingTeacher ? `Kelola Akun (${editingTeacher.username})` : "Tambah Akun Guru"}
              </h3>
              <button
                type="button"
                onClick={() => setTeacherModalOpen(false)}
                className="text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTeacher} className="p-6 space-y-4 text-xs sm:text-sm">
              {!editingTeacher && (
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Username <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={teacherForm.username}
                    onChange={(e) =>
                      setTeacherForm({ ...teacherForm, username: e.target.value })
                    }
                    placeholder="Contoh: guru.baru"
                    className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Nama Lengkap &amp; Gelar <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={teacherForm.name}
                  onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                  placeholder="Contoh: Nurul Kusmiati, S.Pd"
                  className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">Peran</label>
                  <SelectDropdown
                    ariaLabel="Peran Akun"
                    value={teacherForm.role}
                    onChange={(val) => setTeacherForm({ ...teacherForm, role: val })}
                    options={[
                      { value: "GURU", label: "GURU" },
                      { value: "ADMIN", label: "ADMIN" },
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Rombel Ampuan
                  </label>
                  <SelectDropdown
                    ariaLabel="Rombel Ampuan"
                    value={teacherForm.rombel}
                    onChange={(val) => setTeacherForm({ ...teacherForm, rombel: val })}
                    options={[
                      { value: "", label: "Umum / Tidak Terikat" },
                      ...ROMBEL_OPTIONS.map((r) => ({ value: r, label: r })),
                    ]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">Jabatan</label>
                <input
                  type="text"
                  value={teacherForm.jabatan}
                  onChange={(e) => setTeacherForm({ ...teacherForm, jabatan: e.target.value })}
                  placeholder="Contoh: Guru Kelompok A-1"
                  className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  {editingTeacher
                    ? "Reset Kata Sandi (kosongkan jika tidak diubah)"
                    : "Kata Sandi Awal (min. 6 karakter)"}
                </label>
                <input
                  type="password"
                  required={!editingTeacher}
                  minLength={editingTeacher ? undefined : 6}
                  value={teacherForm.password}
                  onChange={(e) => setTeacherForm({ ...teacherForm, password: e.target.value })}
                  placeholder={editingTeacher ? "Biarkan kosong bila tetap" : "Minimal 6 karakter"}
                  className="w-full rounded-xl border border-line px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-brand"
                />
              </div>

              {editingTeacher && editingTeacher.id !== currentUserId && (
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={teacherForm.isActive}
                    onChange={(e) =>
                      setTeacherForm({ ...teacherForm, isActive: e.target.checked })
                    }
                  />
                  <span>Akun aktif (dapat login ke portal sekolah)</span>
                </label>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-line">
                <button
                  type="button"
                  onClick={() => setTeacherModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-brand"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={teacherSaving}
                  className="bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded-full transition-colors"
                >
                  {teacherSaving ? "Menyimpan..." : "Simpan Akun"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
