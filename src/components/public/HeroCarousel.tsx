"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { HERO_SLIDES, SCHOOL_INFO } from "@/data/schoolData";

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  function prevSlide() {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function nextSlide() {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  return (
    <section id="beranda" className="relative overflow-hidden bg-leaf-mist border-b border-line">
      {/* Subtle Organic Background Accents (Friendly Semi-Formal Touch) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-leaf-blob/60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-80 h-56 rounded-[100%] bg-leaf-blob/55"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-line px-3.5 py-1.5 text-xs font-semibold text-leaf-dark shadow-card">
              <span className="w-2 h-2 rounded-full bg-leaf" />
              Tahun Ajaran {SCHOOL_INFO.academicYear} • Kurikulum Merdeka
            </div>

            <div className="relative">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-ink leading-[1.18] tracking-tight">
                Selamat Datang di{" "}
                <span className="text-leaf-dark">{SCHOOL_INFO.fullName}</span>
                {/* Subtle Warm Sun Rays Accent */}
                <svg
                  viewBox="0 0 28 28"
                  className="inline-block w-6 h-6 sm:w-7 sm:h-7 ml-1.5 -mt-4 text-sun"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 12L10 4M13 15L22 10M15 21L23 20"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </h1>
            </div>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
              Bersama kita tumbuh, belajar dengan gembira, dan membangun fondasi akhlak mulia,
              kemandirian, serta prestasi anak usia dini sejak {SCHOOL_INFO.foundedYear}.
            </p>

            {/* Primary Friendly Pill Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/pmb"
                className="inline-flex items-center gap-2 bg-leaf hover:bg-leaf-hover text-white text-sm font-bold px-6 py-3.5 rounded-full shadow-soft transition-colors"
              >
                Daftar PMB Online
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#profil"
                className="inline-flex items-center gap-2 bg-white hover:bg-leaf-soft text-leaf-dark border border-line text-sm font-semibold px-5 py-3.5 rounded-full shadow-card transition-colors"
              >
                Kenali Sekolah Kami
              </a>
            </div>

            {/* Easy Parent Quick Link */}
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
              <span>Sudah mendaftar sebelumnya?</span>
              <Link
                href="/pmb/cek-status"
                className="inline-flex items-center gap-1 font-semibold text-leaf hover:text-leaf-dark underline underline-offset-4"
              >
                <Search className="w-3.5 h-3.5" />
                Cek Status / Lupa Nomor Pendaftaran
              </Link>
            </div>
          </div>

          {/* Right Bright Photo Showcase */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden bg-white border-4 border-white shadow-soft aspect-[16/11] sm:aspect-[16/10]">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <div
                    key={slide.title}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 via-ink/25 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-16 z-20 text-white">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-sun text-ink px-2.5 py-0.5 rounded-full mb-1.5">
                        {slide.kicker}
                      </span>
                      <p className="font-display text-sm sm:text-base font-bold leading-snug">
                        {slide.title}
                      </p>
                      <p className="text-xs text-white/90 line-clamp-1 mt-0.5">
                        {slide.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Clean Prev/Next Controls */}
              <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Foto sebelumnya"
                  className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-ink flex items-center justify-center shadow transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Foto berikutnya"
                  className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-ink flex items-center justify-center shadow transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Subtle Slide Dots Below Image */}
            <div className="flex items-center justify-center gap-2 mt-3">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      isActive ? "w-7 bg-leaf" : "w-2 bg-leaf-blob hover:bg-leaf/50"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
