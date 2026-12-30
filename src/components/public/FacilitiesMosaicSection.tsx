"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { FACILITIES } from "@/data/schoolData";
import { LightboxModal, type LightboxData } from "@/components/public/LightboxModal";

interface MosaicPhoto {
  image: string;
  caption: string;
  description: string;
}

const MOSAIC_LEFT: MosaicPhoto = {
  image: "/images/sambut-pagi.jpg",
  caption: "Penyambutan pagi siswa",
  description: "Pembiasaan salam, sapa, dan kemandirian anak saat tiba di halaman sekolah.",
};

const MOSAIC_MID_LEFT: MosaicPhoto[] = [
  {
    image: "/images/program-membaca.jpg",
    caption: "Pojok baca di setiap kelas",
    description: "Koleksi buku cerita bergambar, Islami, dan tematik yang ramah anak.",
  },
  {
    image: "/images/kelas-belajar.jpg",
    caption: "Ruang kelas fleksibel",
    description: "6 ruang kelas fleksibel dengan sudut bermain peran, konstruksi, dan seni.",
  },
];

const MOSAIC_CENTER: MosaicPhoto = {
  image: "/images/halaman-kelas.jpg",
  caption: "Halaman & tampak depan kelas",
  description:
    "Halaman dan tampak depan ruang kelas TK Dharma Wanita Persatuan Sidomulyo, Buduran.",
};

const MOSAIC_MID_RIGHT: MosaicPhoto[] = [
  {
    image: "/images/program-outing.jpg",
    caption: "Outdoor learning & bermain",
    description: "Kegiatan belajar dan stimulasi motorik anak di area bermain terbuka.",
  },
  {
    image: "/images/program-profesi.jpg",
    caption: "Kegiatan tematik & budaya",
    description: "Pengenalan cita-cita, pakaian profesi, dan keberagaman budaya Nusantara.",
  },
];

const MOSAIC_RIGHT: MosaicPhoto = {
  image: "/images/hero-sekolah.jpg",
  caption: "Suasana kekeluargaan sekolah",
  description: "Kebersamaan warga sekolah dalam lingkungan belajar yang aman dan ramah anak.",
};

export function FacilitiesMosaicSection() {
  const [lightbox, setLightbox] = useState<LightboxData | null>(null);

  function openPhoto(photo: MosaicPhoto) {
    setLightbox({
      image: photo.image,
      title: photo.caption,
      description: photo.description,
    });
  }

  return (
    <section id="fasilitas" className="scroll-mt-20 py-16 lg:py-20 bg-surface border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 5-Column Photo Mosaic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {/* Column 1: Tall Left Image */}
          <button
            type="button"
            onClick={() => openPhoto(MOSAIC_LEFT)}
            className="group text-left flex flex-col focus:outline-none"
          >
            <div className="flex-1 min-h-[260px] lg:min-h-[340px] w-full rounded-xl overflow-hidden border border-line bg-canvas">
              <img
                src={MOSAIC_LEFT.image}
                alt={MOSAIC_LEFT.caption}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <p className="text-sm text-ink-muted mt-2 text-center font-medium">
              {MOSAIC_LEFT.caption}
            </p>
          </button>

          {/* Column 2: 2 Stacked Photos */}
          <div className="flex flex-col gap-4">
            {MOSAIC_MID_LEFT.map((photo) => (
              <button
                key={photo.caption}
                type="button"
                onClick={() => openPhoto(photo)}
                className="group flex-1 text-left flex flex-col focus:outline-none"
              >
                <div className="flex-1 min-h-[145px] w-full rounded-xl overflow-hidden border border-line bg-canvas">
                  <img
                    src={photo.image}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <p className="text-sm text-ink-muted mt-1.5 text-center font-medium">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>

          {/* Column 3: Centered Heading + Featured Center Photo */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col justify-between gap-4">
            <div className="text-center px-1 pt-1">
              <p className="text-sm font-semibold text-accent-text mb-1">Sarana &amp; Prasarana</p>
              <h2 className="text-2xl font-bold text-brand leading-tight">
                Lingkungan Belajar Aman &amp; Nyaman
              </h2>
              <div className="w-12 h-1 rounded-full bg-accent mx-auto mt-2.5" />
              <p className="text-sm text-ink-body mt-2.5 leading-[1.6]">
                Dirancang fleksibel untuk stimulasi motorik, literasi, dan eksplorasi anak.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openPhoto(MOSAIC_CENTER)}
              className="group text-left flex flex-col focus:outline-none"
            >
              <div className="h-52 lg:h-56 w-full rounded-xl overflow-hidden border border-line bg-canvas">
                <img
                  src={MOSAIC_CENTER.image}
                  alt={MOSAIC_CENTER.caption}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-ink-muted mt-2 text-center font-medium">
                {MOSAIC_CENTER.caption}
              </p>
            </button>
          </div>

          {/* Column 4: 2 Stacked Photos */}
          <div className="flex flex-col gap-4">
            {MOSAIC_MID_RIGHT.map((photo) => (
              <button
                key={photo.caption}
                type="button"
                onClick={() => openPhoto(photo)}
                className="group flex-1 text-left flex flex-col focus:outline-none"
              >
                <div className="flex-1 min-h-[145px] w-full rounded-xl overflow-hidden border border-line bg-canvas">
                  <img
                    src={photo.image}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <p className="text-sm text-ink-muted mt-1.5 text-center font-medium">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>

          {/* Column 5: Tall Right Image */}
          <button
            type="button"
            onClick={() => openPhoto(MOSAIC_RIGHT)}
            className="group text-left flex flex-col focus:outline-none"
          >
            <div className="flex-1 min-h-[260px] lg:min-h-[340px] w-full rounded-xl overflow-hidden border border-line bg-canvas">
              <img
                src={MOSAIC_RIGHT.image}
                alt={MOSAIC_RIGHT.caption}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
            </div>
            <p className="text-sm text-ink-muted mt-2 text-center font-medium">
              {MOSAIC_RIGHT.caption}
            </p>
          </button>
        </div>

        {/* 4-Column Facility Specifications Strip */}
        <div className="mt-10 pt-8 border-t border-line grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FACILITIES.map((facility) => (
            <div
              key={facility.title}
              className="rounded-xl bg-canvas border border-line p-4 sm:p-5 flex items-start gap-3"
            >
              <CheckCircle2 className="w-4 h-4 text-accent-text shrink-0 mt-1" />
              <div>
                <h3 className="text-base font-bold text-brand">{facility.title}</h3>
                <p className="text-sm text-ink-body mt-1 leading-relaxed">{facility.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
