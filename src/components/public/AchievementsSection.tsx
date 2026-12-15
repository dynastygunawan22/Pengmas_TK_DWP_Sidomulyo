"use client";

import { useState } from "react";
import { FEATURED_ACHIEVEMENT, OTHER_ACHIEVEMENTS } from "@/data/schoolData";
import { LightboxModal, type LightboxData } from "@/components/public/LightboxModal";

export function AchievementsSection() {
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  return (
    <section id="prestasi" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold-text mb-1.5">
              Prestasi Sekolah
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">
              Capaian &amp; Penghargaan Peserta Didik
            </h2>
            <div className="w-14 h-0.5 bg-gold mt-3" />
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Pembinaan keberanian, kreativitas, dan hafalan Al-Qur&apos;an mendorong siswa
            berprestasi di tingkat kecamatan hingga kabupaten.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Featured Achievement */}
          <article
            onClick={() =>
              setLightbox({
                image: FEATURED_ACHIEVEMENT.image,
                title: FEATURED_ACHIEVEMENT.title,
                description: FEATURED_ACHIEVEMENT.description,
              })
            }
            className="lg:col-span-6 rounded-xl border border-slate-200 bg-surface overflow-hidden flex flex-col sm:flex-row cursor-pointer hover:border-navy transition-colors"
          >
            <div className="sm:w-56 h-64 sm:h-auto shrink-0 bg-slate-200">
              <img
                src={FEATURED_ACHIEVEMENT.image}
                alt={FEATURED_ACHIEVEMENT.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-white bg-navy px-2.5 py-1 rounded-sm mb-3">
                  {FEATURED_ACHIEVEMENT.level}
                </span>
                <h3 className="text-lg font-bold text-navy leading-snug">
                  {FEATURED_ACHIEVEMENT.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {FEATURED_ACHIEVEMENT.description}
                </p>
              </div>
              <p className="text-xs font-medium text-slate-500 mt-4 pt-3 border-t border-slate-200">
                {FEATURED_ACHIEVEMENT.organizer}
              </p>
            </div>
          </article>

          {/* 3 Achievement Cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-3 gap-5">
            {OTHER_ACHIEVEMENTS.map((item) => (
              <article
                key={item.title}
                onClick={() =>
                  setLightbox({
                    image: item.image,
                    title: `${item.rank} — ${item.title}`,
                    description: item.description,
                  })
                }
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col cursor-pointer hover:border-navy transition-colors"
              >
                <div className="h-44 bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.objectPosition}`}
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold text-gold-text uppercase">{item.rank}</p>
                    <h3 className="text-sm font-bold text-navy mt-1">{item.title}</h3>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">{item.organizer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
