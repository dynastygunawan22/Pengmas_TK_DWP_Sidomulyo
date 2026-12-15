export const CURRENT_ACADEMIC_YEAR = "2026/2027";

export const ROMBEL_OPTIONS = [
  "Kelompok A-1",
  "Kelompok A-2",
  "Kelompok B",
] as const;

export const SEMESTER_OPTIONS = ["Semester 1", "Semester 2"] as const;

export const PMB_STATUS_META = {
  MENUNGGU_VERIFIKASI: {
    label: "Menunggu Verifikasi",
    description: "Data pendaftaran telah diterima. Admin sekolah akan memeriksa kelengkapan berkas administrasi.",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  BERKAS_BELUM_LENGKAP: {
    label: "Berkas Belum Lengkap",
    description: "Sebagian berkas persyaratan belum lengkap. Mohon melengkapi dokumen sesuai catatan admin.",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
  },
  BERKAS_LENGKAP: {
    label: "Berkas Lengkap & Terverifikasi",
    description: "Berkas administrasi telah lengkap dan terverifikasi. Menunggu penetapan penerimaan dari pihak sekolah.",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
  },
  DITERIMA: {
    label: "Diterima",
    description: "Calon peserta didik dinyatakan diterima oleh pihak sekolah. Silakan konfirmasi daftar ulang ke kantor TK.",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  TIDAK_DITERIMA: {
    label: "Belum Dapat Diterima",
    description: "Mohon maaf, calon peserta didik belum dapat diterima pada periode ini. Hubungi sekolah untuk informasi lanjut.",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300",
  },
} as const;

export type PmbStatusKey = keyof typeof PMB_STATUS_META;

export const PMB_STATUS_LIST = Object.keys(PMB_STATUS_META) as PmbStatusKey[];

export function getPmbStatusMeta(status: string) {
  return (
    PMB_STATUS_META[status as PmbStatusKey] ?? {
      label: status,
      description: "Status pendaftaran sedang diproses.",
      badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    }
  );
}

export function formatTanggalIndonesia(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return "-";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatDateInputValue(dateInput: Date | string): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().split("T")[0];
}
