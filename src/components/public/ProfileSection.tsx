"use client";

import { useState } from "react";
import { Building2, Target, Users, Handshake } from "lucide-react";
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

const TABS: { id: ProfileTab; label: string; icon: typeof Building2 }[] = [
  { id: "identitas", label: "Identitas & Sejarah", icon: Building2 },
  { id: "visimisi", label: "Visi & Misi", icon: Target },
  { id: "pendidik", label: "Pendidik & Komite", icon: Users },
  { id: "kemitraan", label: "Kemitraan", icon: Handshake },
];

export function ProfileSection() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("identitas");

  return (
    <section id="profil" className="scroll-mt-20 py-14 lg:py-16 bg-cream border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-leaf bg-leaf-soft px-3 py-1 rounded-full mb-2.5">
            Tentang Kami
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
            Profil {SCHOOL_INFO.fullName}
          </h2>
          <p className="text-sm text-ink-muted mt-1.5">
            Pilih tab di bawah untuk melihat identitas resmi, visi misi, tenaga pendidik, dan
            kemitraan sekolah.
          </p>
        </div>

        {/* Friendly Pill Tabs — Easy to Tap on Phone & Desktop */}
        <div
          role="tablist"
          aria-label="Informasi Profil Sekolah"
          className="flex flex-wrap gap-2 sm:gap-2.5 mb-8"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                  isActive
                    ? "bg-leaf text-white border-leaf shadow-card"
                    : "bg-white text-ink-muted border-line hover:border-leaf hover:text-leaf"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Identitas & Sejarah */}
        {activeTab === "identitas" && (
          <div className="bg-white rounded-3xl border border-line p-5 sm:p-8 shadow-card grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-line bg-leaf-mist">
                <img
                  src="/images/hero-slide-1.jpg"
                  alt="Penyambutan siswa di pagi hari oleh para guru"
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
              <p className="text-xs text-ink-subtle mt-2.5">
                Penyambutan pagi siswa oleh para guru sebelum kegiatan belajar dimulai.
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Berdiri sejak tahun <strong className="text-ink">{SCHOOL_INFO.foundedYear}</strong>{" "}
                di bawah naungan <strong className="text-ink">{SCHOOL_INFO.foundation}</strong>,{" "}
                {SCHOOL_INFO.fullName} berkomitmen membangun fondasi akhlak mulia, kemandirian, dan
                kesiapan belajar anak usia dini yang hangat serta selaras dengan budaya lokal Jawa
                Timur.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="bg-cream p-4 rounded-2xl border border-line">
                  <p className="text-xs text-ink-subtle">NPSN / NSS</p>
                  <p className="font-semibold text-ink mt-0.5">
                    {SCHOOL_INFO.npsn} / {SCHOOL_INFO.nss}
                  </p>
                </div>
                <div className="bg-cream p-4 rounded-2xl border border-line">
                  <p className="text-xs text-ink-subtle">Status / Tahun Berdiri</p>
                  <p className="font-semibold text-ink mt-0.5">
                    {SCHOOL_INFO.status} • Sejak {SCHOOL_INFO.foundedYear}
                  </p>
                </div>
                <div className="bg-cream p-4 rounded-2xl border border-line">
                  <p className="text-xs text-ink-subtle">Kepala Sekolah</p>
                  <p className="font-semibold text-ink mt-0.5">{SCHOOL_INFO.principal}</p>
                </div>
                <div className="bg-cream p-4 rounded-2xl border border-line">
                  <p className="text-xs text-ink-subtle">Kurikulum &amp; Rapor Pendidikan</p>
                  <p className="font-semibold text-leaf-dark mt-0.5">
                    Kurikulum Merdeka • Predikat Baik (D2 &amp; D3)
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Visi, Misi & Tujuan */}
        {activeTab === "visimisi" && (
          <div className="space-y-6">
            <div className="bg-leaf text-white rounded-3xl p-6 sm:p-8 shadow-soft relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10"
              />
              <p className="text-xs font-bold uppercase tracking-widest text-sun-soft mb-2">
                Visi Sekolah
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold leading-snug max-w-3xl">
                “{SCHOOL_INFO.vision}”
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-line shadow-card">
                <h3 className="font-display text-base font-bold text-ink mb-3.5">Misi Sekolah</h3>
                <ol className="space-y-3 text-sm text-ink-muted list-decimal list-inside">
                  {MISSIONS.map((mission) => (
                    <li key={mission} className="leading-relaxed">
                      {mission}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-line shadow-card">
                <h3 className="font-display text-base font-bold text-ink mb-3">
                  8 Dimensi Profil Lulusan PAUD
                </h3>
                <p className="text-sm text-ink-muted mb-4 leading-relaxed">
                  Dicapai melalui pendekatan Pembelajaran Mendalam yang{" "}
                  <em>berkesadaran, bermakna, dan menggembirakan</em>:
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-leaf-dark">
                  {GRADUATE_DIMENSIONS.map((dim) => (
                    <span
                      key={dim}
                      className="bg-leaf-mist border border-line px-3.5 py-2 rounded-full"
                    >
                      {dim}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Pendidik, Rombel & Komite (TA 2026/2027) */}
        {activeTab === "pendidik" && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-line shadow-card">
              <p className="text-sm text-ink-muted mb-5">
                Tenaga pendidik Tahun Ajaran {SCHOOL_INFO.academicYear} berpendidikan Sarjana dan{" "}
                <strong className="text-leaf-dark">100% telah bersertifikat pendidik</strong>.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EDUCATORS.map((edu) => (
                  <div
                    key={edu.name}
                    className="bg-cream rounded-2xl p-5 border border-line flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-bold text-leaf bg-leaf-soft px-2.5 py-0.5 rounded-full">
                        {edu.role}
                      </span>
                      <h3 className="font-display text-base font-bold text-ink mt-2.5">
                        {edu.name}
                      </h3>
                      <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                        {edu.assignment}
                      </p>
                    </div>
                    <p className="text-[11px] text-ink-subtle mt-3 pt-2.5 border-t border-line">
                      {edu.credential}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pembagian Rombel TA 2026/2027 */}
            <div className="bg-white rounded-3xl p-6 border border-line shadow-card">
              <h3 className="font-display text-sm sm:text-base font-bold text-ink mb-4">
                Pembagian Rombongan Belajar (Rombel) TA {SCHOOL_INFO.academicYear}
              </h3>
              <div className="grid sm:grid-cols-3 gap-3.5 text-xs">
                {ROMBEL_LIST.map((rombel) => (
                  <div
                    key={rombel.name}
                    className="rounded-2xl bg-leaf-mist border border-line p-4"
                  >
                    <p className="font-display font-bold text-leaf-dark text-sm">{rombel.name}</p>
                    <p className="text-ink-subtle mt-0.5">{rombel.ageRange}</p>
                    <p className="text-ink mt-2.5">
                      Wali Kelas: <strong>{rombel.teacher}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pengelola Yayasan & Komite Sekolah */}
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-line shadow-card space-y-3">
                <h3 className="font-display text-sm sm:text-base font-bold text-ink">
                  Pembina, Yayasan &amp; Kependidikan
                </h3>
                <div className="divide-y divide-line text-xs">
                  {GOVERNANCE_STAFF.map((item) => (
                    <div key={item.role} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-ink-subtle">{item.role}</p>
                      <p className="font-semibold text-ink mt-0.5">{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-line shadow-card">
                <h3 className="font-display text-sm sm:text-base font-bold text-ink mb-4">
                  Struktur Komite Sekolah TA {SCHOOL_INFO.academicYear}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {SCHOOL_COMMITTEE.map((member) => (
                    <div
                      key={member.role}
                      className="rounded-2xl bg-cream border border-line px-4 py-3"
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
          <div className="bg-white rounded-3xl border border-line p-5 sm:p-8 shadow-card grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {PARTNERSHIPS.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-cream p-5 rounded-2xl border border-line"
                >
                  <h3 className="font-display text-sm font-bold text-leaf-dark">{partner.name}</h3>
                  <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-line bg-leaf-mist">
                <img
                  src="/images/kemitraan-puskesmas.jpg"
                  alt="Pemeriksaan kesehatan gigi bersama Puskesmas Buduran"
                  className="w-full h-64 object-cover"
                />
              </div>
              <p className="text-xs text-ink-subtle mt-2.5">
                Pemeriksaan kesehatan berkala bersama Puskesmas Buduran.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
