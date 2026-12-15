"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Mail, FileText, UserCheck } from "lucide-react";
import { HERO_SLIDES, SCHOOL_INFO } from "@/data/schoolData";
import { SchoolEmblem } from "@/components/SchoolEmblem";

interface HeroCarouselProps {
  portalHref: string;
}

export function HeroCarousel({ portalHref }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="beranda"
      className="relative w-full h-[560px] sm:h-[620px] lg:h-[680px] overflow-hidden bg-navy-dark"
    >
      {/* Transparent Overlay Navigation Bar */}
      <header
        className={`absolute top-0 left-0 right-0 z-30 transition-colors duration-200 ${
          mobileMenuOpen ? "bg-navy shadow-lg" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-0 sm:min-h-[80px] flex items-center justify-between gap-3">
          <Link
            href="#beranda"
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-md bg-white/95 p-1 flex items-center justify-center shadow-sm">
              <SchoolEmblem className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div className="min-w-0 leading-tight text-white">
              <p className="font-serif text-[13px] sm:text-sm xl:text-base font-semibold leading-snug">
                {SCHOOL_INFO.fullName}
              </p>
              <p className="text-[11px] text-white/75 mt-0.5 truncate">
                Buduran, Sidoarjo • Est. {SCHOOL_INFO.foundedYear}
              </p>
            </div>
          </Link>

          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs font-semibold uppercase tracking-wider text-white/90 shrink-0"
          >
            <a href="#profil" className="hover:text-gold transition-colors whitespace-nowrap">
              Profil
            </a>
            <a href="#prestasi" className="hover:text-gold transition-colors whitespace-nowrap">
              Prestasi
            </a>
            <a href="#program" className="hover:text-gold transition-colors whitespace-nowrap">
              Program
            </a>
            <a href="#fasilitas" className="hover:text-gold transition-colors whitespace-nowrap">
              Fasilitas
            </a>
            <a href="#galeri" className="hover:text-gold transition-colors whitespace-nowrap">
              Galeri
            </a>
            <a href="#kontak" className="hover:text-gold transition-colors whitespace-nowrap">
              Kontak
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/pmb"
              className="hidden sm:inline-flex bg-gold hover:bg-gold-hover text-white text-xs font-bold uppercase tracking-wider px-4 xl:px-5 py-2.5 rounded shadow transition-colors whitespace-nowrap"
            >
              Daftar PMB
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded border border-white/35 bg-navy/40 backdrop-blur-sm text-white shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-navy border-t border-white/10 px-5 py-4 space-y-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-xl">
            <a
              href="#profil"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 border-b border-white/10"
            >
              Profil Sekolah
            </a>
            <a
              href="#prestasi"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 border-b border-white/10"
            >
              Prestasi
            </a>
            <a
              href="#program"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 border-b border-white/10"
            >
              Program
            </a>
            <a
              href="#fasilitas"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 border-b border-white/10"
            >
              Fasilitas
            </a>
            <a
              href="#galeri"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 border-b border-white/10"
            >
              Galeri
            </a>
            <a
              href="#kontak"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 border-b border-white/10"
            >
              Kontak
            </a>
            <div className="pt-3 flex gap-2.5">
              <Link
                href="/pmb"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center bg-gold hover:bg-gold-hover text-white py-2.5 rounded font-bold"
              >
                Daftar PMB
              </Link>
              <Link
                href={portalHref}
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 text-center border border-white/30 text-white py-2.5 rounded"
              >
                Portal Internal
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero Slides */}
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
            <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/25 to-navy-deep/85" />
            <div className="absolute bottom-14 sm:bottom-16 left-0 right-0 z-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl pl-4 sm:pl-5 border-l-4 border-gold text-white">
                  <p className="font-serif italic text-sm sm:text-base text-white/90">
                    {slide.kicker}
                  </p>
                  <h1 className="text-2xl sm:text-4xl lg:text-[2.6rem] font-bold uppercase tracking-wide leading-tight mt-1">
                    {slide.title}
                  </h1>
                  <p className="text-xs sm:text-base text-white/85 mt-2 leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <div className="sm:hidden mt-4 flex flex-wrap items-center gap-2.5">
                    <Link
                      href="/pmb"
                      className="inline-flex items-center bg-gold hover:bg-gold-hover text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded shadow transition-colors"
                    >
                      Daftar PMB Online
                    </Link>
                    <Link
                      href="/pmb/cek-status"
                      className="inline-flex items-center border border-white/40 bg-navy/40 text-white text-xs font-semibold px-3.5 py-2.5 rounded"
                    >
                      Cek Status
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Bottom-Right Pagination Dots */}
      <div className="absolute bottom-5 sm:bottom-10 right-5 sm:right-12 z-20 flex items-center gap-3">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={slide.title}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                isActive ? "border border-white" : ""
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isActive ? "bg-white" : "bg-white/55"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right-Edge Floating Quick-Action Dock */}
      <div className="hidden sm:flex flex-col fixed right-0 top-1/2 -translate-y-1/2 z-30 shadow-lg">
        <a
          href={SCHOOL_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Hubungi WhatsApp Sekolah"
          className="bg-navy hover:bg-gold text-white w-11 h-11 flex items-center justify-center border-b border-white/15 transition-colors"
        >
          <Mail className="w-4 h-4" />
        </a>
        <Link
          href="/pmb"
          title="Pendaftaran Murid Baru (PMB)"
          className="bg-navy hover:bg-gold text-white w-11 h-11 flex items-center justify-center border-b border-white/15 transition-colors"
        >
          <FileText className="w-4 h-4" />
        </Link>
        <Link
          href={portalHref}
          title="Portal Internal Admin & Guru"
          className="bg-navy hover:bg-gold text-white w-11 h-11 flex items-center justify-center transition-colors"
        >
          <UserCheck className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
