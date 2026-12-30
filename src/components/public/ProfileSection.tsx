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
  "bg-brand-tint/70 border-brand/20",
  "bg-accent-soft/80 border-accent/25",
  "bg-surface border-line",
] as const;

export function ProfileSection() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("identitas");

  return (
    <section id="profil" className="scroll-mt-20 py-16 lg:py-20 bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-text mb-2">
            Profil Lembaga
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-brand leading-tight">
            Tentang {SCHOOL_INFO.fullName}
          </h2>
          <p className="font-serif italic text-base sm:text-lg text-ink-muted mt-2 leading-relaxed">
            Lembaga PAUD formal di Kecamatan Buduran yang menanamkan akhlak mulia, kemandirian,
            dan kesiapan belajar sejak tahun {SCHOOL_INFO.foundedYear}.
          </p>
        </div>

        {/* Responsive Tab Switcher: 2x2 Grid on Mobile, Editorial Hairline Bar on Tablet/Desktop */}
        <div className="mb-9 md:border-b md:border-line">
          <div
            role="tablist"
            aria-label="Informasi Profil Sekolah"
            className="grid grid-cols-2 gap-2 md:flex md:justify-center md:gap-8 text-xs sm:text-sm"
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
                  className={`flex items-center justify-center text-center min-h-[44px] md:min-h-0 px-3 md:px-1 py-2.5 md:py-3.5 rounded-xl md:rounded-none border md:border-0 md:border-b-2 leading-snug transition-colors ${
                    isActive
                      ? "bg-brand border-brand text-white font-semibold md:bg-transparent md:text-brand md:border-accent"
                      : "bg-white border-line text-ink-muted hover:text-brand hover:border-brand/50 md:bg-transparent md:border-transparent font-medium"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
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
              <div className="rounded-2xl bg-white p-3 border border-line">
                <div className="rounded-xl overflow-hidden">
                  <img
                    src="/images/hero-slide-1.jpg"
                    alt="Penyambutan siswa di pagi hari oleh para guru"
                    className="w-full h-72 object-cover"
                  />
                </div>
                <p className="font-serif italic text-xs sm:text-sm text-ink-muted px-1 pt-3 pb-1 text-center">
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
                <div className="bg-white p-4 sm:p-5 rounded-xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <Building2 className="w-3.5 h-3.5 text-accent-text" />
                    <span>NPSN / NSS</span>
                  </div>
                  <p className="font-serif text-lg font-semibold text-brand">
                    {SCHOOL_INFO.npsn} / {SCHOOL_INFO.nss}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-accent-text" />
                    <span>Status / Tahun Berdiri</span>
                  </div>
                  <p className="font-serif text-lg font-semibold text-brand">
                    {SCHOOL_INFO.status} • {SCHOOL_INFO.foundedYear}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <GraduationCap className="w-3.5 h-3.5 text-accent-text" />
                    <span>Kepala TK</span>
                  </div>
                  <p className="font-serif text-lg font-semibold text-brand">
                    {SCHOOL_INFO.principal}
                  </p>
                </div>
                <div className="bg-white p-4 sm:p-5 rounded-xl border border-line">
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1">
                    <BookOpenCheck className="w-3.5 h-3.5 text-accent-text" />
                    <span>Kurikulum &amp; Rapor Pendidikan</span>
                  </div>
                  <p className="font-serif text-lg font-semibold text-brand">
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
            <div className="bg-brand text-white rounded-2xl p-7 sm:p-10 border-b-4 border-accent text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-light mb-2.5">
                Visi Sekolah
              </p>
              <p className="font-serif italic text-xl sm:text-3xl font-medium leading-snug max-w-3xl mx-auto">
                “{SCHOOL_INFO.vision}”
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-line">
                <h3 className="font-serif text-xl font-semibold text-brand mb-4">Misi Sekolah</h3>
                <ol className="space-y-3.5 text-sm text-ink-muted">
                  {MISSIONS.map((mission, index) => (
                    <li key={mission} className="flex items-start gap-3 leading-relaxed">
                      <span className="font-serif text-base font-bold text-accent-text shrink-0 mt-0.5">
                        0{index + 1}.
                      </span>
                      <span>{mission}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-line flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand mb-3">
                    8 Dimensi Profil Lulusan PAUD
                  </h3>
                  <p className="text-sm text-ink-muted mb-5 leading-relaxed">
                    Dicapai melalui pendekatan Pembelajaran Mendalam yang{" "}
                    <em className="text-ink">berkesadaran, bermakna, dan menggembirakan</em>:
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs font-medium text-brand">
                    {GRADUATE_DIMENSIONS.map((dim) => (
                      <span
                        key={dim}
                        className="bg-canvas border border-line px-3.5 py-2 rounded-lg"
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
              <p className="text-sm text-ink-muted mb-4 text-center md:text-left">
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
                      <p className="text-[11px] font-semibold text-accent-text uppercase tracking-wider">
                        {edu.role}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-brand mt-1">
                        {edu.name}
                      </h3>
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
            <div className="bg-white rounded-2xl p-6 border border-line">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-4 h-4 text-accent-text" />
                <h3 className="font-serif text-lg font-semibold text-brand">
                  Pembagian Rombongan Belajar (Rombel) TA {SCHOOL_INFO.academicYear}
                </h3>
              </div>
              <div className="grid sm:grid-cols-3 gap-3.5 text-xs">
                {ROMBEL_LIST.map((rombel, idx) => (
                  <div
                    key={rombel.name}
                    className={`rounded-xl border p-4 ${
                      ROMBEL_CARD_THEMES[idx % ROMBEL_CARD_THEMES.length]
                    }`}
                  >
                    <p className="font-serif font-bold text-lg text-brand">{rombel.name}</p>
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
              <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-line space-y-3">
                <h3 className="font-serif text-lg font-semibold text-brand">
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

              <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-line">
                <h3 className="font-serif text-lg font-semibold text-brand mb-4">
                  Struktur Komite Sekolah TA {SCHOOL_INFO.academicYear}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {SCHOOL_COMMITTEE.map((member) => (
                    <div
                      key={member.role}
                      className="rounded-xl bg-canvas border border-line px-4 py-3"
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
                  <div className="w-9 h-9 rounded-lg bg-brand-tint text-brand flex items-center justify-center mb-3">
                    <Handshake className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-brand">{partner.name}</h3>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white p-3 border border-line">
                <div className="rounded-xl overflow-hidden">
                  <img
                    src="/images/kemitraan-puskesmas.jpg"
                    alt="Pemeriksaan kesehatan gigi bersama Puskesmas Buduran"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <p className="font-serif italic text-xs sm:text-sm text-ink-muted px-1 pt-3 pb-1 text-center">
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
