"use client";

import { useState } from "react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { FEATURED_ACHIEVEMENT, OTHER_ACHIEVEMENTS } from "@/data/schoolData";
import { LightboxModal, type LightboxData } from "@/components/public/LightboxModal";

export function AchievementsSection() {
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  return (
    <section id="prestasi" className="scroll-mt-20 py-14 lg:py-18 bg-canvas border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-accent-text mb-1.5">Prestasi Sekolah</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-brand leading-tight">
            Capaian &amp; Penghargaan Peserta Didik
          </h2>
          <div className="w-14 h-1 rounded-full bg-accent mx-auto mt-3" />
          <p className="text-[15px] sm:text-base text-ink-body mt-3 leading-[1.65]">
            Pembinaan keberanian, kreativitas, dan hafalan Al-Qur&apos;an mendorong siswa
            berprestasi di tingkat kecamatan hingga kabupaten.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Achievement */}
          <article
            onClick={() =>
              setLightbox({
                image: FEATURED_ACHIEVEMENT.image,
                title: FEATURED_ACHIEVEMENT.title,
                description: FEATURED_ACHIEVEMENT.description,
              })
            }
            className="group lg:col-span-6 rounded-2xl border border-line bg-surface p-3.5 sm:p-4 flex flex-col sm:flex-row gap-5 cursor-pointer hover:border-brand transition-colors"
          >
            <div className="sm:w-52 lg:w-56 h-60 sm:h-72 shrink-0 rounded-xl overflow-hidden bg-canvas">
              <img
                src={FEATURED_ACHIEVEMENT.image}
                alt={FEATURED_ACHIEVEMENT.title}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="py-1 pr-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-brand px-3 py-1 rounded-full">
                    <Trophy className="w-3.5 h-3.5 text-accent" />
                    {FEATURED_ACHIEVEMENT.level}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-canvas border border-line flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-brand leading-snug">
                  {FEATURED_ACHIEVEMENT.title}
                </h3>
                <p className="text-[15px] text-ink-body mt-2.5 leading-[1.65]">
                  {FEATURED_ACHIEVEMENT.description}
                </p>
              </div>
              <p className="text-xs sm:text-sm font-medium text-ink-muted mt-4 pt-3 border-t border-line">
                {FEATURED_ACHIEVEMENT.organizer}
              </p>
            </div>
          </article>

          {/* 3 Compact Hairline-Divided Achievement Rows */}
          <div className="lg:col-span-6 rounded-2xl border border-line bg-canvas divide-y divide-line flex flex-col justify-between overflow-hidden">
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
                className="group flex-1 p-3.5 sm:p-4 flex items-center gap-4 cursor-pointer hover:bg-surface transition-colors"
              >
                <div className="w-24 sm:w-28 h-20 rounded-xl overflow-hidden bg-surface shrink-0 border border-line">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-[1.04] transition-transform duration-300`}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block text-xs font-bold text-accent-text bg-accent-soft px-2.5 py-0.5 rounded-full">
                      {item.rank}
                    </span>
                    <span className="text-xs text-ink-muted truncate">{item.organizer}</span>
                  </div>
                  <h3 className="text-base font-bold text-brand mt-1 truncate">{item.title}</h3>
                  <p className="text-sm text-ink-body mt-0.5 line-clamp-1">{item.description}</p>
                </div>

                <span className="hidden sm:flex w-8 h-8 rounded-full bg-canvas border border-line items-center justify-center text-brand group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
