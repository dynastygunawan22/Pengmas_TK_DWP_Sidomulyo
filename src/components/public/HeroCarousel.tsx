"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Mail,
  FileText,
  UserCheck,
} from "lucide-react";
import { HERO_SLIDES, SCHOOL_INFO } from "@/data/schoolData";
import { SchoolEmblem } from "@/components/SchoolEmblem";

interface HeroCarouselProps {
  portalHref: string;
}

const NAV_ITEMS = [
  { id: "beranda", label: "Beranda" },
  { id: "prestasi", label: "Prestasi" },
  { id: "profil", label: "Profil" },
  { id: "program", label: "Program" },
  { id: "fasilitas", label: "Fasilitas" },
  { id: "galeri", label: "Galeri" },
  { id: "kontak", label: "Kontak" },
] as const;

type NavSectionId = (typeof NAV_ITEMS)[number]["id"];

const HERO_STRIP_PHOTOS = [
  {
    image: HERO_SLIDES[0].image,
    alt: HERO_SLIDES[0].title,
    caption: HERO_SLIDES[0].title,
    slideIndex: 0,
  },
  {
    image: HERO_SLIDES[1].image,
    alt: HERO_SLIDES[1].title,
    caption: HERO_SLIDES[1].title,
    slideIndex: 1,
  },
  {
    image: HERO_SLIDES[2].image,
    alt: HERO_SLIDES[2].title,
    caption: HERO_SLIDES[2].title,
    slideIndex: 2,
  },
  {
    image: "/images/sambut-pagi.jpg",
    alt: "Penyambutan pagi siswa TK Dharma Wanita Persatuan Sidomulyo",
    caption: "PENYAMBUTAN PAGI",
    slideIndex: null,
  },
] as const;

export function HeroCarousel({ portalHref }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>("beranda");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const hashId = window.location.hash.replace("#", "") as NavSectionId;
    if (NAV_ITEMS.some((item) => item.id === hashId)) {
      setActiveSection(hashId);
    }

    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as NavSectionId);
        }
      },
      {
        rootMargin: "-96px 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    function handleScrollEdges() {
      if (window.scrollY < 100) {
        setActiveSection("beranda");
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        setActiveSection("kontak");
      }
    }

    window.addEventListener("scroll", handleScrollEdges, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollEdges);
    };
  }, []);

  const activeSlide = HERO_SLIDES[currentSlide];

  function handlePrev() {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function handleNext() {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  return (
    <>
      {/* Editorial Sticky Header with Thin Hairline Rule */}
      <header className="sticky top-0 z-30 bg-canvas/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-3.5 sm:py-0 sm:min-h-[82px] flex items-center justify-between gap-4 border-b border-line">
            <Link
              href="#beranda"
              onClick={() => setActiveSection("beranda")}
              className="flex items-center gap-3 min-w-0 flex-1 lg:flex-initial"
            >
              <div className="w-10 h-10 shrink-0 rounded-xl bg-white border border-line p-1 flex items-center justify-center shadow-sm">
                <SchoolEmblem className="w-7 h-7" />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="font-serif text-base sm:text-lg xl:text-xl font-bold tracking-wide text-brand leading-snug truncate">
                  {SCHOOL_INFO.fullName}
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-ink-subtle mt-0.5 truncate">
                  Buduran, Sidoarjo • Est. {SCHOOL_INFO.foundedYear}
                </p>
              </div>
            </Link>

            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] shrink-0"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveSection(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`py-1.5 border-b-2 transition-colors whitespace-nowrap ${
                      isActive
                        ? "border-accent text-brand font-semibold"
                        : "border-transparent text-ink-muted hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/pmb/cek-status"
                className="hidden xl:inline-flex items-center text-xs font-medium text-ink-muted hover:text-brand transition-colors whitespace-nowrap"
              >
                Cek Status
              </Link>
              <Link
                href="/pmb"
                className="hidden sm:inline-flex items-center gap-1.5 border border-accent text-accent-text hover:bg-brand hover:border-brand hover:text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap"
              >
                Daftar PMB
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
                aria-expanded={mobileMenuOpen}
                className={`lg:hidden p-2 rounded-xl border transition-colors shrink-0 ${
                  mobileMenuOpen
                    ? "bg-brand text-white border-brand"
                    : "bg-white text-brand border-line hover:border-brand"
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Floating Rounded Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full px-3 pt-2 z-40">
            <div className="rounded-2xl bg-white border border-line p-3.5 space-y-1 text-xs font-semibold text-ink shadow-2xl ring-1 ring-black/5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block px-4 py-2.5 rounded-xl transition-colors ${
                      isActive
                        ? "bg-brand text-white font-semibold"
                        : "text-ink-muted hover:bg-canvas hover:text-brand"
                    }`}
                  >
                    {item.label === "Profil" ? "Profil Sekolah" : item.label}
                  </a>
                );
              })}
              <div className="pt-2.5 mt-1 border-t border-line flex gap-2.5">
                <Link
                  href="/pmb"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center bg-brand hover:bg-brand-dark text-white py-2.5 rounded-xl font-semibold"
                >
                  Daftar PMB
                </Link>
                <Link
                  href={portalHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center border border-line bg-canvas text-ink py-2.5 rounded-xl font-semibold"
                >
                  Portal Internal
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Centered Editorial Hero + 4-Panel Horizontal Photo Strip */}
      <section id="beranda" className="relative bg-canvas pt-10 sm:pt-14 lg:pt-16 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-accent-text">
            {activeSlide.kicker} • Tahun Ajaran {SCHOOL_INFO.academicYear}
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-semibold text-brand leading-[1.08] tracking-tight mt-3.5">
            {activeSlide.title}
          </h1>

          <div className="w-14 h-[2px] bg-accent mx-auto mt-4" />

          <p className="font-serif italic text-lg sm:text-2xl text-ink-muted max-w-2xl mx-auto mt-4 leading-relaxed">
            {activeSlide.subtitle}
          </p>

          <p className="text-xs sm:text-[13px] text-ink-subtle mt-3 tracking-wide">
            Layanan Usia Dini TK A (4–5 Tahun) &amp; TK B (5–6 Tahun) • Kurikulum Merdeka • NPSN{" "}
            {SCHOOL_INFO.npsn}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/pmb"
              className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-lg shadow-sm transition-colors"
            >
              Daftar PMB Online
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pmb/cek-status"
              className="inline-flex items-center border border-line bg-white hover:border-brand text-brand text-xs sm:text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
            >
              Cek Status Pendaftaran
            </Link>
          </div>
        </div>

        {/* 4-Panel Architectural Photo Strip */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-2 rounded-2xl overflow-hidden border border-line bg-line p-1.5">
            {HERO_STRIP_PHOTOS.map((panel, idx) => {
              const isSelectedSlide = panel.slideIndex === currentSlide;
              if (panel.slideIndex !== null) {
                const targetSlide = panel.slideIndex;
                return (
                  <button
                    key={panel.caption}
                    type="button"
                    onClick={() => setCurrentSlide(targetSlide)}
                    aria-label={`Tampilkan sorotan ${panel.caption}`}
                    className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-deep text-left focus:outline-none"
                  >
                    <img
                      src={panel.image}
                      alt={panel.alt}
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        isSelectedSlide ? "scale-[1.03]" : "group-hover:scale-[1.04]"
                      }`}
                    />
                    <div
                      className={`absolute inset-0 transition-colors ${
                        isSelectedSlide
                          ? "bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent ring-2 ring-inset ring-accent/80"
                          : "bg-brand-deep/15 group-hover:bg-brand-deep/5"
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between text-white">
                      <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider drop-shadow-sm">
                        0{idx + 1} • {panel.caption}
                      </span>
                    </div>
                  </button>
                );
              }

              return (
                <a
                  key={panel.caption}
                  href="#galeri"
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-brand-deep text-left"
                >
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between text-white">
                    <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider drop-shadow-sm">
                      04 • {panel.caption}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-accent-light opacity-85 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </a>
              );
            })}
          </div>

          {/* Editorial Sub-Bar Below Photo Strip */}
          <div className="py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Sorotan sebelumnya"
                className="w-7 h-7 rounded-full border border-line bg-white hover:border-brand text-brand flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Sorotan berikutnya"
                className="w-7 h-7 rounded-full border border-line bg-white hover:border-brand text-brand flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] uppercase tracking-wider text-ink-subtle ml-1">
                Sorotan 0{currentSlide + 1}/0{HERO_SLIDES.length}
              </span>
            </div>

            <p className="hidden md:block font-serif italic text-sm text-ink-muted">
              Kelompok A-1 &amp; A-2 (4–5 Thn) • Kelompok B (5–6 Thn) • Pembelajaran Mendalam
            </p>

            <a
              href="#profil"
              className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-accent-text transition-colors"
            >
              Jelajahi Profil Sekolah
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right-Edge Floating Quick-Action Dock */}
        <div className="hidden xl:flex flex-col fixed right-4 top-1/2 -translate-y-1/2 z-30 rounded-xl bg-white/95 backdrop-blur-md border border-line shadow-md overflow-hidden">
          <a
            href={SCHOOL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Hubungi WhatsApp Sekolah"
            className="text-brand hover:bg-brand hover:text-white w-10 h-10 flex items-center justify-center border-b border-line transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <Link
            href="/pmb"
            title="Pendaftaran Murid Baru (PMB)"
            className="text-brand hover:bg-accent hover:text-white w-10 h-10 flex items-center justify-center border-b border-line transition-colors"
          >
            <FileText className="w-4 h-4" />
          </Link>
          <Link
            href={portalHref}
            title="Portal Internal Admin & Guru"
            className="text-brand hover:bg-brand hover:text-white w-10 h-10 flex items-center justify-center transition-colors"
          >
            <UserCheck className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
