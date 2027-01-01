"use client";

import { useState } from "react";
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
    <section id="galeri" className="scroll-mt-20 py-14 lg:py-16 bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-leaf bg-leaf-soft px-3 py-1 rounded-full mb-2.5">
              Dokumentasi Kegiatan
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              Galeri Sekolah
            </h2>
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
                      ? "bg-leaf text-white border-leaf shadow-card"
                      : "bg-cream text-ink-muted border-line hover:border-leaf hover:text-leaf"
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
              className="text-left rounded-2xl border border-line bg-cream overflow-hidden hover:border-leaf hover:bg-white transition-all shadow-card group"
            >
              <div className="h-44 bg-leaf-mist overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-display text-sm font-bold text-ink line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-muted mt-1 line-clamp-2 leading-relaxed">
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
