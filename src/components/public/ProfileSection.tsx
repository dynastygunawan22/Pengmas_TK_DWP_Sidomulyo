"use client";

import { useState } from "react";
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

export function ProfileSection() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("identitas");

  return (
    <section id="profil" className="py-16 lg:py-20 bg-surface border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-text mb-1.5">
            Profil Lembaga
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy">
            Tentang {SCHOOL_INFO.fullName}
          </h2>
          <div className="w-14 h-0.5 bg-gold mt-3" />
        </div>

        <div
          role="tablist"
          aria-label="Informasi Profil Sekolah"
          className="flex flex-wrap gap-x-5 gap-y-2 sm:gap-6 border-b border-slate-300 mb-8 text-xs sm:text-sm"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 transition-colors ${
                  isActive
                    ? "text-navy border-b-2 border-gold font-semibold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Identitas & Sejarah */}
        {activeTab === "identitas" && (
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                <img
                  src="/images/hero-slide-1.jpg"
                  alt="Penyambutan siswa di pagi hari oleh para guru"
                  className="w-full h-72 object-cover"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Penyambutan pagi siswa oleh para guru sebelum kegiatan belajar dimulai.
              </p>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Berdiri sejak tahun <strong>{SCHOOL_INFO.foundedYear}</strong> di bawah naungan{" "}
                <strong>{SCHOOL_INFO.foundation}</strong>, {SCHOOL_INFO.shortName} berkomitmen
                membangun fondasi akhlak mulia, kemandirian, dan kesiapan belajar anak usia dini
                yang selaras dengan kearifan budaya lokal Jawa Timur.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="bg-white p-4 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500">NPSN / NSS</p>
                  <p className="font-semibold text-navy mt-0.5">
                    {SCHOOL_INFO.npsn} / {SCHOOL_INFO.nss}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500">Status / Tahun Berdiri</p>
                  <p className="font-semibold text-navy mt-0.5">
                    {SCHOOL_INFO.status} • {SCHOOL_INFO.foundedYear}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500">Kepala TK</p>
                  <p className="font-semibold text-navy mt-0.5">{SCHOOL_INFO.principal}</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-slate-200">
                  <p className="text-xs text-slate-500">Kurikulum &amp; Rapor Pendidikan</p>
                  <p className="font-semibold text-navy mt-0.5">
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
            <div className="bg-navy text-white rounded-xl p-6 sm:p-8 border-l-4 border-gold">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-2">
                Visi Sekolah
              </p>
              <p className="font-serif text-xl sm:text-2xl font-semibold leading-snug">
                “{SCHOOL_INFO.vision}”
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="text-base font-bold text-navy mb-3">Misi Sekolah</h3>
                <ol className="space-y-2.5 text-sm text-slate-600 list-decimal list-inside">
                  {MISSIONS.map((mission) => (
                    <li key={mission} className="leading-relaxed">
                      {mission}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="text-base font-bold text-navy mb-3">
                  8 Dimensi Profil Lulusan PAUD
                </h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  Dicapai melalui pendekatan Pembelajaran Mendalam yang{" "}
                  <em>berkesadaran, bermakna, dan menggembirakan</em>:
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700">
                  {GRADUATE_DIMENSIONS.map((dim) => (
                    <span
                      key={dim}
                      className="bg-surface border border-slate-200 px-3 py-1.5 rounded"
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
          <div className="space-y-7">
            <div>
              <p className="text-sm text-slate-600 mb-4">
                Tenaga pendidik Tahun Ajaran {SCHOOL_INFO.academicYear} berpendidikan Sarjana dan{" "}
                <strong>100% telah bersertifikat pendidik</strong>.
              </p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {EDUCATORS.map((edu) => (
                  <div
                    key={edu.name}
                    className="bg-white rounded-xl p-5 border border-slate-200 border-t-2 border-t-navy flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-xs font-semibold text-gold-text uppercase">{edu.role}</p>
                      <h3 className="text-base font-bold text-navy mt-1">{edu.name}</h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {edu.assignment}
                      </p>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-3 pt-2.5 border-t border-slate-100">
                      {edu.credential}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pembagian Rombel TA 2026/2027 */}
            <div className="bg-white rounded-xl p-5 border border-slate-200">
              <h3 className="text-sm font-bold text-navy mb-3">
                Pembagian Rombongan Belajar (Rombel) TA {SCHOOL_INFO.academicYear}
              </h3>
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                {ROMBEL_LIST.map((rombel) => (
                  <div
                    key={rombel.name}
                    className="rounded-lg bg-surface border border-slate-200 p-3.5"
                  >
                    <p className="font-bold text-navy text-sm">{rombel.name}</p>
                    <p className="text-slate-500 mt-0.5">{rombel.ageRange}</p>
                    <p className="text-slate-700 mt-2">
                      Wali Kelas: <strong>{rombel.teacher}</strong>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pengelola Yayasan & Komite Sekolah */}
            <div className="grid lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 bg-white rounded-xl p-5 border border-slate-200 space-y-3">
                <h3 className="text-sm font-bold text-navy">Pembina, Yayasan &amp; Kependidikan</h3>
                <div className="divide-y divide-slate-100 text-xs">
                  {GOVERNANCE_STAFF.map((item) => (
                    <div key={item.role} className="py-2.5 first:pt-0 last:pb-0">
                      <p className="text-slate-500">{item.role}</p>
                      <p className="font-semibold text-navy mt-0.5">{item.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-xl p-5 border border-slate-200">
                <h3 className="text-sm font-bold text-navy mb-3">
                  Struktur Komite Sekolah TA {SCHOOL_INFO.academicYear}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {SCHOOL_COMMITTEE.map((member) => (
                    <div
                      key={member.role}
                      className="rounded-lg bg-surface border border-slate-200 px-3.5 py-2.5"
                    >
                      <p className="text-slate-500">{member.role}</p>
                      <p className="font-semibold text-navy mt-0.5">{member.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Kemitraan */}
        {activeTab === "kemitraan" && (
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {PARTNERSHIPS.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-white p-5 rounded-xl border border-slate-200"
                >
                  <h3 className="text-sm font-bold text-navy">{partner.name}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                <img
                  src="/images/kemitraan-puskesmas.jpg"
                  alt="Pemeriksaan kesehatan gigi bersama Puskesmas Buduran"
                  className="w-full h-64 object-cover"
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Pemeriksaan kesehatan berkala bersama Puskesmas Buduran.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
