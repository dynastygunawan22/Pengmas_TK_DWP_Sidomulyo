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
        <div className="bg-white rounded-2xl border border-line p-5 shadow-card">
          <p className="text-xs text-ink-subtle">Total Pendaftar PMB</p>
          <p className="font-display text-2xl font-extrabold text-leaf-dark mt-1">{totalPmb}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 shadow-card">
          <p className="text-xs text-ink-subtle">Menunggu Verifikasi</p>
          <p className="font-display text-2xl font-extrabold text-sun-text mt-1">{pendingPmb}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 shadow-card">
          <p className="text-xs text-ink-subtle">Murid Aktif (2026/2027)</p>
          <p className="font-display text-2xl font-extrabold text-leaf mt-1">{activeStudentsCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-line p-5 shadow-card">
          <p className="text-xs text-ink-subtle">Akun Guru Aktif</p>
          <p className="font-display text-2xl font-extrabold text-ink mt-1">{activeTeachersCount}</p>
        </div>
      </div>

      {/* Navigation Pill Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("pmb")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
            activeTab === "pmb"
              ? "bg-leaf text-white border-leaf shadow-card"
              : "bg-white text-ink-muted border-line hover:border-leaf hover:text-leaf"
          }`}
        >
          <ClipboardCheck className="w-4 h-4" />
          Pendaftar PMB ({totalPmb})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("students")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
            activeTab === "students"
              ? "bg-leaf text-white border-leaf shadow-card"
              : "bg-white text-ink-muted border-line hover:border-leaf hover:text-leaf"
          }`}
        >
          <Users className="w-4 h-4" />
          Data Murid ({students.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("teachers")}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
            activeTab === "teachers"
              ? "bg-leaf text-white border-leaf shadow-card"
              : "bg-white text-ink-muted border-line hover:border-leaf hover:text-leaf"
          }`}
        >
          <UserCog className="w-4 h-4" />
          Manajemen Akun Guru ({users.length})
        </button>
      </div>

      {/* ================= TAB 1: PENDAFTAR PMB ================= */}
      {activeTab === "pmb" && (
        <div className="bg-white rounded-3xl border border-line shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-navy">Daftar Pendaftar PMB Online</h2>
              <p className="text-xs text-slate-500">
                Periksa kelengkapan berkas, ubah status verifikasi, dan daftarkan calon murid
                diterima ke rombongan belajar.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pmbSearch}
                  onChange={(e) => setPmbSearch(e.target.value)}
                  placeholder="Cari nomor / nama / WA..."
                  className="rounded border border-slate-300 pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-navy"
                />
              </div>
              <select
                value={pmbStatusFilter}
                onChange={(e) => setPmbStatusFilter(e.target.value)}
                className="rounded border border-slate-300 px-2.5 py-1.5 text-xs bg-white focus:outline-none focus:border-navy"
              >
                <option value="ALL">Semua Status</option>
                {PMB_STATUS_LIST.map((key) => (
                  <option key={key} value={key}>
                    {PMB_STATUS_META[key].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface text-slate-600 border-b border-slate-200">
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
              <tbody className="divide-y divide-slate-200">
                {filteredPmb.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-xs text-slate-500">
                      Tidak ada data pendaftar yang cocok dengan filter pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredPmb.map((item) => {
                    const meta = getPmbStatusMeta(item.status);
                    const docsDone = [item.hasAkta, item.hasKk, item.hasFoto].filter(Boolean).length;
                    return (
                      <tr key={item.id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 font-semibold text-navy whitespace-nowrap">
                          {item.registrationNo}
                          <p className="text-[11px] font-normal text-slate-500">
                            {formatTanggalIndonesia(item.createdAt)}
                          </p>
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-medium text-slate-800">{item.childFullName}</p>
                          <p className="text-[11px] text-slate-500">
                            {item.gender === "L" ? "Laki-laki" : "Perempuan"} • {item.birthPlace},{" "}
                            {formatTanggalIndonesia(item.birthDate)}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">{item.targetGroup}</td>
                        <td className="py-3.5 px-4 text-slate-600">
                          <p>{item.parentName}</p>
                          <p className="text-[11px] text-slate-500">{item.whatsapp}</p>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded ${
                              docsDone === 3
                                ? "bg-emerald-50 text-emerald-800"
                                : "bg-slate-100 text-slate-700"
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
                              className="bg-navy hover:bg-navy-dark text-white text-xs font-semibold px-3 py-1.5 rounded transition-colors"
                            >
                              Verifikasi
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeletePmb(item)}
                              title="Hapus Pendaftar"
                              className="p-1.5 rounded border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 transition-colors"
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
        <div className="bg-white rounded-3xl border border-line shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-navy">Pengelolaan Data Murid</h2>
              <p className="text-xs text-slate-500">
                Kelola rombongan belajar Kelompok A-1, A-2, dan B untuk penilaian rapor guru.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  placeholder="Cari nama / NIS / ortu..."
                  className="rounded border border-slate-300 pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-navy"
                />
              </div>
              <select
                value={studentRombelFilter}
                onChange={(e) => setStudentRombelFilter(e.target.value)}
                className="rounded border border-slate-300 px-2.5 py-1.5 text-xs bg-white focus:outline-none focus:border-navy"
              >
                <option value="ALL">Semua Rombel</option>
                {ROMBEL_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={openCreateStudentModal}
                className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-white text-xs font-bold px-3.5 py-1.5 rounded transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah Murid
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface text-slate-600 border-b border-slate-200">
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
              <tbody className="divide-y divide-slate-200">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-xs text-slate-500">
                      Belum ada data murid untuk filter ini.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-4 font-mono text-xs text-navy font-semibold whitespace-nowrap">
                        {s.nis || "-"}
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-slate-800">{s.fullName}</p>
                        <p className="text-[11px] text-slate-500">
                          {s.gender === "L" ? "Laki-laki" : "Perempuan"} • Lahir{" "}
                          {formatTanggalIndonesia(s.birthDate)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap font-medium text-navy">
                        {s.rombel}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        <p>{s.parentName}</p>
                        <p className="text-[11px] text-slate-500">{s.whatsapp}</p>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded border ${
                            s.status === "AKTIF"
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : "bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {s._count.assessments} catatan
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditStudentModal(s)}
                            className="inline-flex items-center gap-1 border border-slate-300 hover:border-navy text-navy text-xs font-medium px-2.5 py-1 rounded transition-colors"
                          >
                            <Pencil className="w-3 h-3" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(s)}
                            className="p-1.5 rounded border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 transition-colors"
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
        <div className="bg-white rounded-3xl border border-line shadow-card overflow-hidden">
          <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-navy">Manajemen Akun Guru &amp; Admin</h2>
              <p className="text-xs text-slate-500">
                Kelola akses masuk guru wali kelas untuk pengisian penilaian naratif dan cetak rapor
                PAUD.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateTeacherModal}
              className="inline-flex items-center gap-1.5 bg-gold hover:bg-gold-hover text-white text-xs font-bold px-3.5 py-2 rounded self-start transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Tambah Akun Guru
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4 font-semibold">Nama &amp; Jabatan</th>
                  <th className="py-3 px-4 font-semibold">Username</th>
                  <th className="py-3 px-4 font-semibold">Peran</th>
                  <th className="py-3 px-4 font-semibold">Rombel Ampuan</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-navy">{u.name}</p>
                      <p className="text-[11px] text-slate-500">{u.jabatan || "-"}</p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-700">{u.username}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded ${
                          u.role === "ADMIN"
                            ? "bg-navy text-white"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{u.rombel || "Semua / Umum"}</td>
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
                          className="inline-flex items-center gap-1 border border-slate-300 hover:border-navy text-navy text-xs font-medium px-2.5 py-1 rounded transition-colors"
                        >
                          <Pencil className="w-3 h-3" />
                          Kelola
                        </button>
                        {u.id !== currentUserId && (
                          <button
                            type="button"
                            onClick={() => handleDeleteTeacher(u)}
                            className="p-1.5 rounded border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 transition-colors"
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
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedPmb(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8"
          >
            <div className="bg-navy text-white px-6 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-gold font-semibold uppercase">Verifikasi Berkas PMB</p>
                <h3 className="text-base font-bold">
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
              <div className="grid sm:grid-cols-2 gap-3 bg-surface rounded-lg border border-slate-200 p-4 text-xs">
                <div>
                  <p className="text-slate-500">Nama Lengkap / Panggilan</p>
                  <p className="font-semibold text-navy">
                    {selectedPmb.childFullName}
                    {selectedPmb.childNickname ? ` (${selectedPmb.childNickname})` : ""}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Tempat, Tanggal Lahir</p>
                  <p className="font-medium text-slate-800">
                    {selectedPmb.birthPlace}, {formatTanggalIndonesia(selectedPmb.birthDate)}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Orang Tua / Wali</p>
                  <p className="font-medium text-slate-800">
                    {selectedPmb.parentName} ({selectedPmb.parentRelation}) •{" "}
                    {selectedPmb.whatsapp}
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Alamat Domisili</p>
                  <p className="text-slate-800">{selectedPmb.address}</p>
                </div>
              </div>

              {/* Checklist Berkas */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Pemeriksaan Kelengkapan Berkas Fisik
                </p>
                <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
                  <label className="flex items-center gap-2 rounded border border-slate-200 px-3 py-2.5 cursor-pointer hover:bg-surface">
                    <input
                      type="checkbox"
                      checked={selectedPmb.hasAkta}
                      onChange={(e) =>
                        setSelectedPmb({ ...selectedPmb, hasAkta: e.target.checked })
                      }
                      className="rounded border-slate-300 text-navy"
                    />
                    <span>Akta Kelahiran</span>
                  </label>
                  <label className="flex items-center gap-2 rounded border border-slate-200 px-3 py-2.5 cursor-pointer hover:bg-surface">
                    <input
                      type="checkbox"
                      checked={selectedPmb.hasKk}
                      onChange={(e) => setSelectedPmb({ ...selectedPmb, hasKk: e.target.checked })}
                      className="rounded border-slate-300 text-navy"
                    />
                    <span>Kartu Keluarga (KK)</span>
                  </label>
                  <label className="flex items-center gap-2 rounded border border-slate-200 px-3 py-2.5 cursor-pointer hover:bg-surface">
                    <input
                      type="checkbox"
                      checked={selectedPmb.hasFoto}
                      onChange={(e) =>
                        setSelectedPmb({ ...selectedPmb, hasFoto: e.target.checked })
                      }
                      className="rounded border-slate-300 text-navy"
                    />
                    <span>Pas Foto Anak</span>
                  </label>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Status Verifikasi
                  </label>
                  <select
                    value={selectedPmb.status}
                    onChange={(e) => setSelectedPmb({ ...selectedPmb, status: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    {PMB_STATUS_LIST.map((key) => (
                      <option key={key} value={key}>
                        {PMB_STATUS_META[key].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kelompok Tujuan
                  </label>
                  <select
                    value={selectedPmb.targetGroup}
                    onChange={(e) =>
                      setSelectedPmb({ ...selectedPmb, targetGroup: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="TK A">TK A</option>
                    <option value="TK B">TK B</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Catatan Admin (ditampilkan di halaman Cek Status)
                </label>
                <textarea
                  rows={2}
                  value={selectedPmb.adminNotes || ""}
                  onChange={(e) => setSelectedPmb({ ...selectedPmb, adminNotes: e.target.value })}
                  placeholder="Contoh: Mohon membawa fotokopi KK saat kunjungan verifikasi."
                  className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                />
              </div>

              {/* Promote to Active Student */}
              <div className="rounded-lg border border-slate-200 bg-surface p-4 space-y-2.5">
                <p className="text-xs font-bold text-navy">Penetapan ke Data Murid Aktif</p>
                {selectedPmb.student ? (
                  <p className="text-xs text-emerald-800">
                    Calon murid ini sudah terdaftar sebagai murid aktif di{" "}
                    <strong>{selectedPmb.student.rombel}</strong> (NIS:{" "}
                    <strong>{selectedPmb.student.nis || "-"}</strong>).
                  </p>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <select
                      value={enrollRombel}
                      onChange={(e) => setEnrollRombel(e.target.value)}
                      className="rounded border border-slate-300 px-3 py-1.5 text-xs bg-white focus:outline-none focus:border-navy"
                    >
                      {ROMBEL_OPTIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={enrolling}
                      onClick={handleEnrollPmb}
                      className="bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-xs font-semibold px-4 py-1.5 rounded transition-colors"
                    >
                      {enrolling ? "Memproses..." : "Tetapkan Diterima & Masuk Data Murid"}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setSelectedPmb(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-navy"
                >
                  Tutup
                </button>
                <button
                  type="submit"
                  disabled={pmbSaving}
                  className="bg-navy hover:bg-navy-dark disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded transition-colors"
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
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setStudentModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8"
          >
            <div className="bg-navy text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold">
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NIS (Opsional)
                  </label>
                  <input
                    type="text"
                    value={studentForm.nis}
                    onChange={(e) => setStudentForm({ ...studentForm, nis: e.target.value })}
                    placeholder="2026-A1-003"
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Rombel <span className="text-rose-600">*</span>
                  </label>
                  <select
                    value={studentForm.rombel}
                    onChange={(e) => setStudentForm({ ...studentForm, rombel: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    {ROMBEL_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.fullName}
                    onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Panggilan
                  </label>
                  <input
                    type="text"
                    value={studentForm.nickname}
                    onChange={(e) => setStudentForm({ ...studentForm, nickname: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={studentForm.gender}
                    onChange={(e) => setStudentForm({ ...studentForm, gender: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="P">Perempuan</option>
                    <option value="L">Laki-laki</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tempat Lahir
                  </label>
                  <input
                    type="text"
                    value={studentForm.birthPlace}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, birthPlace: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Lahir <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={studentForm.birthDate}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, birthDate: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Orang Tua / Wali <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.parentName}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, parentName: e.target.value })
                    }
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nomor WhatsApp <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.whatsapp}
                    onChange={(e) => setStudentForm({ ...studentForm, whatsapp: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Alamat <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.address}
                    onChange={(e) => setStudentForm({ ...studentForm, address: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                  <select
                    value={studentForm.status}
                    onChange={(e) => setStudentForm({ ...studentForm, status: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="AKTIF">AKTIF</option>
                    <option value="LULUS">LULUS</option>
                    <option value="PINDAH">PINDAH</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStudentModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-navy"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={studentSaving}
                  className="bg-navy hover:bg-navy-dark disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded transition-colors"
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
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setTeacherModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden my-8"
          >
            <div className="bg-navy text-white px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-bold">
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
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Lengkap &amp; Gelar <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={teacherForm.name}
                  onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                  placeholder="Contoh: Nurul Kusmiati, S.Pd"
                  className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Peran</label>
                  <select
                    value={teacherForm.role}
                    onChange={(e) => setTeacherForm({ ...teacherForm, role: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="GURU">GURU</option>
                    <option value="ADMIN">ADMIN</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Rombel Ampuan
                  </label>
                  <select
                    value={teacherForm.rombel}
                    onChange={(e) => setTeacherForm({ ...teacherForm, rombel: e.target.value })}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:border-navy"
                  >
                    <option value="">Umum / Tidak Terikat</option>
                    {ROMBEL_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Jabatan</label>
                <input
                  type="text"
                  value={teacherForm.jabatan}
                  onChange={(e) => setTeacherForm({ ...teacherForm, jabatan: e.target.value })}
                  placeholder="Contoh: Guru Kelompok A-1"
                  className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                  className="w-full rounded border border-slate-300 px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy"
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

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setTeacherModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-navy"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={teacherSaving}
                  className="bg-navy hover:bg-navy-dark disabled:opacity-60 text-white text-xs sm:text-sm font-semibold px-5 py-2 rounded transition-colors"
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
