"use client";

import { useState } from "react";
import {
  Building2,
  Handshake,
  GraduationCap,
  ShieldCheck,
  Users,
  BookOpenCheck,
} from "lucide-react";
import {
  SCHOOL_INFO,
  MISSIONS,
  GRADUATE_DIMENSIONS,
  EDUCATORS,
  ROMBEL_LIST,
  GOVERNANCE_STAFF,
  SCHOOL_COMMITTEE,
  PARTNERSHIPS,
} from "@/data/schoolData";

type ProfileTab = "identitas" | "visimisi" | "pendidik" | "kemitraan";

const TABS: { id: ProfileTab; label: string }[] = [
  { id: "identitas", label: "Identitas & Sejarah" },
  { id: "visimisi", label: "Visi, Misi & Tujuan" },
  { id: "pendidik", label: "Pendidik, Rombel & Komite" },
  { id: "kemitraan", label: "Kemitraan" },
];

const ROMBEL_CARD_THEMES = [
  "bg-brand-tint/80 border-brand/20 text-brand",
  "bg-accent-soft border-accent/25 text-accent-text",
  "bg-surface border-line text-brand",
] as const;

export function ProfileSection() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("identitas");

  return (
    <section id="profil" className="scroll-mt-20 py-16 lg:py-20 bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-text mb-1.5">
              Profil Lembaga
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Tentang {SCHOOL_INFO.fullName}
            </h2>
            <div className="w-14 h-1 rounded-full bg-accent mt-3" />
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Lembaga PAUD formal di Kecamatan Buduran yang menanamkan akhlak mulia, kemandirian,
            dan kesiapan belajar sejak tahun {SCHOOL_INFO.foundedYear}.
          </p>
        </div>

        {/* Segmented Pill Tab Control */}
        <div
          role="tablist"
          aria-label="Informasi Profil Sekolah"
          className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-surface border border-line mb-8 text-xs sm:text-sm"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`profile-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`profile-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl transition-all ${
                  isActive
                    ? "bg-brand text-white font-semibold shadow-sm"
                    : "text-ink-muted hover:text-ink hover:bg-white/70 font-medium"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Identitas & Sejarah */}
        {activeTab === "identitas" && (
          <div
            id="profile-panel-identitas"
            role="tabpanel"
            aria-labelledby="profile-tab-identitas"
            className="grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white p-3 border border-line shadow-sm">
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="/images/hero-slide-1.jpg"
                    alt="Penyambutan siswa di pagi hari oleh para guru"
                    className="w-full h-72 object-cover"
                  />
                </div>
                <p className="text-xs text-ink-muted px-2 pt-3 pb-1">
                  Penyambutan pagi siswa oleh para guru sebelum kegiatan belajar dimulai.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Berdiri sejak tahun <strong className="text-ink">{SCHOOL_INFO.foundedYear}</strong>{" "}
                di bawah naungan <strong className="text-ink">{SCHOOL_INFO.foundation}</strong>,{" "}
                {SCHOOL_INFO.shortName} berkomitmen membangun fondasi akhlak mulia, kemandirian,
                dan kesiapan belajar anak usia dini yang selaras dengan kearifan budaya lokal Jawa
                Timur.
              </p>
              <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <Building2 className="w-3.5 h-3.5 text-brand" />
                    <span>NPSN / NSS</span>
                  </div>
                  <p className="font-display font-bold text-ink">
                    {SCHOOL_INFO.npsn} / {SCHOOL_INFO.nss}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                    <span>Status / Tahun Berdiri</span>
                  </div>
                  <p className="font-display font-bold text-ink">
                    {SCHOOL_INFO.status} • {SCHOOL_INFO.foundedYear}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <GraduationCap className="w-3.5 h-3.5 text-brand" />
                    <span>Kepala TK</span>
                  </div>
                  <p className="font-display font-bold text-ink">{SCHOOL_INFO.principal}</p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <BookOpenCheck className="w-3.5 h-3.5 text-brand" />
                    <span>Kurikulum &amp; Rapor Pendidikan</span>
                  </div>
                  <p className="font-display font-bold text-ink">
                    Kurikulum Merdeka • Predikat Baik (D2 &amp; D3)
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Visi, Misi & Tujuan */}
        {activeTab === "visimisi" && (
          <div
            id="profile-panel-visimisi"
            role="tabpanel"
            aria-labelledby="profile-tab-visimisi"
            className="space-y-6"
          >
            <div className="relative overflow-hidden bg-brand text-white rounded-3xl p-6 sm:p-9 border-b-4 border-accent shadow-sm">
              <svg
                viewBox="0 0 180 180"
                className="absolute -right-6 -bottom-10 w-44 h-44 text-white/10 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="90" cy="90" r="70" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="90" cy="90" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
              </svg>
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2.5">
                Visi Sekolah
              </p>
              <p className="font-serif italic text-xl sm:text-2xl font-semibold leading-snug max-w-4xl relative z-10">
                “{SCHOOL_INFO.vision}”
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-line">
                <h3 className="font-display text-base font-bold text-ink mb-4">Misi Sekolah</h3>
                <ol className="space-y-3 text-sm text-ink-muted">
                  {MISSIONS.map((mission, index) => (
                    <li key={mission} className="flex items-start gap-3 leading-relaxed">
                      <span className="w-6 h-6 rounded-full bg-brand-tint text-brand text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{mission}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-line flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-ink mb-3">
                    8 Dimensi Profil Lulusan PAUD
                  </h3>
                  <p className="text-sm text-ink-muted mb-5 leading-relaxed">
                    Dicapai melalui pendekatan Pembelajaran Mendalam yang{" "}
                    <em className="text-ink">berkesadaran, bermakna, dan menggembirakan</em>:
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-ink">
                    {GRADUATE_DIMENSIONS.map((dim) => (
                      <span
                        key={dim}
                        className="bg-canvas border border-line px-3.5 py-2 rounded-full"
                      >
                        {dim}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-line text-xs text-ink-subtle">
                  Selaras dengan Kurikulum Merdeka PAUD TA {SCHOOL_INFO.academicYear}.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Pendidik, Rombel & Komite (TA 2026/2027) */}
        {activeTab === "pendidik" && (
          <div
            id="profile-panel-pendidik"
            role="tabpanel"
            aria-labelledby="profile-tab-pendidik"
            className="space-y-7"
          >
            <div>
              <p className="text-sm text-ink-muted mb-4">
                Tenaga pendidik Tahun Ajaran {SCHOOL_INFO.academicYear} berpendidikan Sarjana dan{" "}
                <strong className="text-ink">100% telah bersertifikat pendidik</strong>.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EDUCATORS.map((edu) => (
                  <div
                    key={edu.name}
                    className="bg-white rounded-2xl p-5 border border-line hover:border-brand transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-brand-tint text-brand font-display font-bold text-xs">
                          {edu.name
                            .split(" ")
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")}
                        </span>
                        <span className="text-[11px] font-bold text-accent-text uppercase">
                          {edu.role}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-ink">{edu.name}</h3>
                      <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                        {edu.assignment}
                      </p>
                    </div>
                    <p className="text-[11px] text-ink-subtle mt-4 pt-3 border-t border-line">
                      {edu.credential}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pembagian Rombel TA 2026/2027 */}
            <div className="bg-white rounded-3xl p-6 border border-line">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-4 h-4 text-brand" />
                <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                  Pembagian Rombongan Belajar (Rombel) TA {SCHOOL_INFO.academicYear}
                </h3>
              </div>
              <div className="grid sm:grid-cols-3 gap-3.5 text-xs">
                {ROMBEL_LIST.map((rombel, idx) => (
                  <div
                    key={rombel.name}
                    className={`rounded-2xl border p-4 ${
                      ROMBEL_CARD_THEMES[idx % ROMBEL_CARD_THEMES.length]
                    }`}
                  >
                    <p className="font-display font-bold text-base text-ink">{rombel.name}</p>
                    <p className="text-ink-muted mt-0.5 font-medium">{rombel.ageRange}</p>
                    <p className="text-ink mt-3 pt-2.5 border-t border-black/10">
                      Wali Kelas: <strong>{rombel.teacher}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pengelola Yayasan & Komite Sekolah */}
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-line space-y-3">
                <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                  Pembina, Yayasan &amp; Kependidikan
                </h3>
                <div className="divide-y divide-line text-xs">
                  {GOVERNANCE_STAFF.map((item) => (
                    <div key={item.role} className="py-3 first:pt-1 last:pb-0">
                      <p className="text-ink-subtle">{item.role}</p>
                      <p className="font-semibold text-ink mt-0.5">{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-line">
                <h3 className="font-display text-sm sm:text-base font-bold text-ink mb-4">
                  Struktur Komite Sekolah TA {SCHOOL_INFO.academicYear}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {SCHOOL_COMMITTEE.map((member) => (
                    <div
                      key={member.role}
                      className="rounded-2xl bg-canvas border border-line px-4 py-3"
                    >
                      <p className="text-ink-subtle">{member.role}</p>
                      <p className="font-semibold text-ink mt-0.5">{member.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Kemitraan */}
        {activeTab === "kemitraan" && (
          <div
            id="profile-panel-kemitraan"
            role="tabpanel"
            aria-labelledby="profile-tab-kemitraan"
            className="grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {PARTNERSHIPS.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white p-5 rounded-2xl border border-line hover:border-brand transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-brand-tint text-brand flex items-center justify-center mb-3">
                    <Handshake className="w-4 h-4" />
                  </div>
                  <h3 className="font-display text-sm font-bold text-ink">{partner.name}</h3>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white p-3 border border-line shadow-sm">
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="/images/kemitraan-puskesmas.jpg"
                    alt="Pemeriksaan kesehatan gigi bersama Puskesmas Buduran"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <p className="text-xs text-ink-muted px-2 pt-3 pb-1">
                  Pemeriksaan kesehatan berkala bersama Puskesmas Buduran.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
