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
    <section id="galeri" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gold-text mb-1.5">
              Dokumentasi
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy">Galeri Kegiatan Sekolah</h2>
            <div className="w-14 h-0.5 bg-gold mt-3" />
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = category === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setCategory(filter.id)}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded border transition-colors ${
                    isActive
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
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
              className="text-left rounded-xl border border-slate-200 bg-white overflow-hidden hover:border-navy transition-colors group"
            >
              <div className="h-44 bg-slate-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-3.5">
                <h3 className="text-sm font-semibold text-navy line-clamp-1">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
