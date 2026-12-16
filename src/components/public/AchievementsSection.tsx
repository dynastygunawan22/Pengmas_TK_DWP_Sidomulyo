"use client";

import { useState } from "react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { FEATURED_ACHIEVEMENT, OTHER_ACHIEVEMENTS } from "@/data/schoolData";
import { LightboxModal, type LightboxData } from "@/components/public/LightboxModal";

export function AchievementsSection() {
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  return (
    <section id="prestasi" className="scroll-mt-20 py-14 lg:py-16 bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent-text mb-1.5">
              Prestasi Sekolah
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Capaian &amp; Penghargaan Peserta Didik
            </h2>
            <div className="w-14 h-1 rounded-full bg-accent mt-3" />
          </div>
          <p className="text-sm text-ink-muted max-w-md leading-relaxed">
            Pembinaan keberanian, kreativitas, dan hafalan Al-Qur&apos;an mendorong siswa
            berprestasi di tingkat kecamatan hingga kabupaten.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Achievement — Bounded Portrait Frame, Tight Fit */}
          <article
            onClick={() =>
              setLightbox({
                image: FEATURED_ACHIEVEMENT.image,
                title: FEATURED_ACHIEVEMENT.title,
                description: FEATURED_ACHIEVEMENT.description,
              })
            }
            className="group lg:col-span-6 rounded-3xl border border-line bg-surface p-3 sm:p-4 flex flex-col sm:flex-row gap-4 sm:gap-5 cursor-pointer hover:border-brand transition-all"
          >
            <div className="sm:w-52 lg:w-56 h-60 sm:h-72 shrink-0 rounded-2xl overflow-hidden bg-white">
              <img
                src={FEATURED_ACHIEVEMENT.image}
                alt={FEATURED_ACHIEVEMENT.title}
                className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <div className="py-1.5 pr-1 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white bg-brand px-3 py-1 rounded-full">
                    <Trophy className="w-3 h-3 text-accent" />
                    {FEATURED_ACHIEVEMENT.level}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white border border-line flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-ink leading-snug">
                  {FEATURED_ACHIEVEMENT.title}
                </h3>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                  {FEATURED_ACHIEVEMENT.description}
                </p>
              </div>
              <p className="text-xs font-medium text-ink-subtle mt-4 pt-3 border-t border-line">
                {FEATURED_ACHIEVEMENT.organizer}
              </p>
            </div>
          </article>

          {/* 3 Compact Horizontal Achievement Rows — Exact Balanced Height */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-3.5">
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
                className="group flex-1 rounded-2xl border border-line bg-canvas p-2.5 sm:p-3 flex items-center gap-3.5 sm:gap-4 cursor-pointer hover:border-brand hover:bg-white transition-all"
              >
                <div className="w-24 sm:w-28 h-20 rounded-xl overflow-hidden bg-surface shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${item.objectPosition} group-hover:scale-[1.04] transition-transform duration-300`}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block text-[10px] font-bold text-accent-text bg-accent-soft px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                      {item.rank}
                    </span>
                    <span className="text-[11px] text-ink-subtle truncate">{item.organizer}</span>
                  </div>
                  <h3 className="font-display text-sm sm:text-[15px] font-bold text-ink mt-1 truncate">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-0.5 line-clamp-1">{item.description}</p>
                </div>

                <span className="hidden sm:flex w-8 h-8 rounded-full bg-white border border-line items-center justify-center text-brand group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors shrink-0">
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
