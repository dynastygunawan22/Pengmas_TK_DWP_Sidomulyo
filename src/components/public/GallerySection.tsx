"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GALLERY_ITEMS, type GalleryCategory } from "@/data/schoolData";
import { LightboxModal, type LightboxData } from "@/components/public/LightboxModal";

const FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "prestasi", label: "Prestasi" },
  { id: "kegiatan", label: "Pembelajaran" },
  { id: "outing", label: "Outing & Mitra" },
];

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>("all");
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  const visibleItems =
    category === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  return (
    <section id="galeri" className="scroll-mt-20 py-16 lg:py-20 bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-text mb-1.5">
              Dokumentasi
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-brand">
              Galeri Kegiatan Sekolah
            </h2>
            <div className="w-12 h-[2px] bg-accent mt-3" />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = category === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setCategory(filter.id)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-colors ${
                    isActive
                      ? "bg-brand text-white border-brand shadow-sm"
                      : "bg-canvas text-ink-muted border-line hover:border-brand hover:text-brand"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item) => (
            <button
              key={`${item.category}-${item.title}`}
              type="button"
              onClick={() =>
                setLightbox({
                  image: item.image,
                  title: item.title,
                  description: item.description,
                })
              }
              className="text-left group flex flex-col focus:outline-none"
            >
              <div className="relative aspect-[4/3] w-full rounded-xl bg-surface overflow-hidden border border-line group-hover:border-brand transition-colors">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-canvas/95 text-brand flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="pt-2.5 px-0.5">
                <h3 className="font-serif text-base font-semibold text-brand line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-muted mt-0.5 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
