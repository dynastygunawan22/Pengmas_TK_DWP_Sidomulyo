"use client";

import { useState } from "react";
import { Trophy, ZoomIn } from "lucide-react";
import { FEATURED_ACHIEVEMENT, OTHER_ACHIEVEMENTS } from "@/data/schoolData";
import { LightboxModal, type LightboxData } from "@/components/public/LightboxModal";

export function AchievementsSection() {
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  return (
    <section id="prestasi" className="scroll-mt-20 py-14 lg:py-16 bg-white border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-leaf bg-leaf-soft px-3 py-1 rounded-full mb-2.5">
              <Trophy className="w-3.5 h-3.5 text-sun-text" />
              Prestasi Peserta Didik
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Capaian &amp; Penghargaan Sekolah
            </h2>
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Pembinaan keberanian, kreativitas, dan hafalan Al-Qur&apos;an mendorong anak-anak
            tampil percaya diri hingga tingkat kecamatan dan kabupaten.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Featured County-Level Achievement */}
          <article
            onClick={() =>
              setLightbox({
                image: FEATURED_ACHIEVEMENT.image,
                title: FEATURED_ACHIEVEMENT.title,
                description: FEATURED_ACHIEVEMENT.description,
              })
            }
            className="group lg:col-span-6 rounded-3xl border border-line bg-leaf-mist p-3.5 sm:p-4 flex flex-col sm:flex-row gap-5 cursor-pointer hover:border-leaf transition-all shadow-card"
          >
            <div className="sm:w-52 h-60 sm:h-auto shrink-0 rounded-2xl overflow-hidden bg-white relative">
              <img
                src={FEATURED_ACHIEVEMENT.image}
                alt={FEATURED_ACHIEVEMENT.title}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="py-1.5 pr-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-leaf px-3 py-1 rounded-full mb-3">
                  {FEATURED_ACHIEVEMENT.level}
                </span>
                <h3 className="font-display text-lg font-bold text-ink leading-snug">
                  {FEATURED_ACHIEVEMENT.title}
                </h3>
                <p className="text-sm text-ink-muted mt-2.5 leading-relaxed">
                  {FEATURED_ACHIEVEMENT.description}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs font-medium text-ink-subtle mt-4 pt-3 border-t border-line">
                <span>{FEATURED_ACHIEVEMENT.organizer}</span>
                <span className="inline-flex items-center gap-1 text-leaf font-semibold">
                  <ZoomIn className="w-3.5 h-3.5" />
                  Lihat Foto
                </span>
              </div>
            </div>
          </article>

          {/* 3 Friendly Award Cards */}
          <div className="lg:col-span-6 grid sm:grid-cols-3 gap-4">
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
                className="group rounded-2xl border border-line bg-cream overflow-hidden flex flex-col cursor-pointer hover:border-leaf hover:bg-white transition-all shadow-card"
              >
                <div className="h-44 bg-leaf-mist overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold text-sun-text bg-sun-soft px-2.5 py-0.5 rounded-full">
                      {item.rank}
                    </span>
                    <h3 className="font-display text-sm font-bold text-ink mt-2 leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs text-ink-subtle mt-3">{item.organizer}</p>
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
