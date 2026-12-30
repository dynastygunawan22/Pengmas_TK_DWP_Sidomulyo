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
    caption: "Penyambutan Pagi",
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
      {/* Clean Sticky Header */}
      <header className="sticky top-0 z-30 bg-canvas/95 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-3 sm:py-0 sm:min-h-[80px] flex items-center justify-between gap-4">
            <Link
              href="#beranda"
              onClick={() => setActiveSection("beranda")}
              className="flex items-center gap-3 min-w-0 flex-1 lg:flex-initial"
            >
              <div className="w-10 h-10 shrink-0 rounded-xl bg-surface border border-line p-1 flex items-center justify-center">
                <SchoolEmblem className="w-7 h-7" />
              </div>
              <div className="min-w-0 leading-tight">
                <p className="text-[15px] sm:text-base xl:text-lg font-bold text-brand leading-snug truncate">
                  {SCHOOL_INFO.fullName}
                </p>
                <p className="text-xs font-medium text-ink-muted mt-0.5 truncate">
                  Buduran, Sidoarjo • Est. {SCHOOL_INFO.foundedYear}
                </p>
              </div>
            </Link>

            <nav
              aria-label="Navigasi Utama"
              className="hidden lg:flex items-center gap-5 xl:gap-7 text-[15px] font-medium shrink-0"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setActiveSection(item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`py-2 border-b-2 transition-colors whitespace-nowrap ${
                      isActive
                        ? "border-brand text-brand font-semibold"
                        : "border-transparent text-ink-muted hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/pmb/cek-status"
                className="hidden xl:inline-flex items-center text-sm font-semibold text-brand hover:text-brand-dark px-3.5 py-2 transition-colors whitespace-nowrap"
              >
                Cek Status
              </Link>
              <Link
                href="/pmb"
                className="hidden sm:inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-accent-ink text-[14px] font-bold px-5 py-2.5 min-h-[42px] rounded-xl shadow-sm transition-colors whitespace-nowrap"
              >
                Daftar PPDB
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
                aria-expanded={mobileMenuOpen}
                className={`lg:hidden p-2.5 rounded-xl border transition-colors shrink-0 ${
                  mobileMenuOpen
                    ? "bg-brand text-white border-brand"
                    : "bg-canvas text-brand border-line hover:border-brand"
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
            <div className="rounded-2xl bg-canvas border border-line p-3.5 space-y-1 text-[15px] font-semibold text-ink-body shadow-xl">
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
                        : "text-ink-muted hover:bg-surface hover:text-brand"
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
                  className="flex-1 text-center bg-accent hover:bg-accent-hover text-accent-ink py-3 px-4 rounded-xl text-[14px] font-bold"
                >
                  Daftar PPDB
                </Link>
                <Link
                  href={portalHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center border border-line bg-surface text-brand py-3 px-4 rounded-xl text-[14px] font-semibold"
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
          <p className="text-sm font-semibold text-accent-text">
            {activeSlide.kicker} • Tahun Ajaran {SCHOOL_INFO.academicYear}
          </p>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-brand leading-[1.15] tracking-tight mt-3">
            {activeSlide.title}
          </h1>

          <div className="w-16 h-1 rounded-full bg-accent mx-auto mt-4" />

          <p className="text-base sm:text-lg text-ink-body max-w-2xl mx-auto mt-4 leading-[1.65]">
            {activeSlide.subtitle}
          </p>

          <p className="text-sm text-ink-muted mt-2.5">
            Layanan Usia Dini TK A (4–5 Tahun) &amp; TK B (5–6 Tahun) • Kurikulum Merdeka • NPSN{" "}
            {SCHOOL_INFO.npsn}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              href="/pmb"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-accent-ink text-[15px] font-bold px-6 py-3 min-h-[46px] rounded-xl shadow-sm transition-colors"
            >
              Daftar PPDB Online
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pmb/cek-status"
              className="inline-flex items-center justify-center border border-line bg-canvas hover:border-brand text-brand text-[15px] font-semibold px-6 py-3 min-h-[46px] rounded-xl transition-colors"
            >
              Cek Status Pendaftaran
            </Link>
          </div>
        </div>

        {/* Clean 4-Panel Horizontal Photo Strip (No Extra Floating Badges/Cards) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
            {HERO_STRIP_PHOTOS.map((panel) => {
              const isSelectedSlide = panel.slideIndex === currentSlide;
              if (panel.slideIndex !== null) {
                const targetSlide = panel.slideIndex;
                return (
                  <button
                    key={panel.caption}
                    type="button"
                    onClick={() => setCurrentSlide(targetSlide)}
                    aria-label={`Tampilkan sorotan ${panel.caption}`}
                    className={`group relative aspect-[4/3] overflow-hidden rounded-xl border text-left focus:outline-none transition-colors ${
                      isSelectedSlide ? "border-brand ring-2 ring-brand/20" : "border-line"
                    }`}
                  >
                    <img
                      src={panel.image}
                      alt={panel.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-deep/85 via-brand-deep/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                      <span className="text-xs sm:text-sm font-semibold text-white">
                        {panel.caption}
                      </span>
                    </div>
                  </button>
                );
              }

              return (
                <a
                  key={panel.caption}
                  href="#galeri"
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-line hover:border-brand text-left transition-colors"
                >
                  <img
                    src={panel.image}
                    alt={panel.alt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-deep/85 via-brand-deep/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {panel.caption}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Sub-Bar Below Photo Strip */}
          <div className="py-4 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-muted">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Sorotan sebelumnya"
                className="w-8 h-8 rounded-full border border-line bg-canvas hover:border-brand text-brand flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Sorotan berikutnya"
                className="w-8 h-8 rounded-full border border-line bg-canvas hover:border-brand text-brand flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-medium text-ink-muted ml-1">
                Sorotan 0{currentSlide + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            <p className="hidden md:block text-sm font-medium text-ink-muted">
              Kelompok A-1 &amp; A-2 (4–5 Tahun) • Kelompok B (5–6 Tahun) • Pembelajaran Mendalam
            </p>

            <a
              href="#profil"
              className="inline-flex items-center gap-1.5 font-semibold text-brand hover:text-brand-dark transition-colors"
            >
              Jelajahi Profil Sekolah
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Right-Edge Floating Quick-Action Dock */}
        <div className="hidden xl:flex flex-col fixed right-4 top-1/2 -translate-y-1/2 z-30 rounded-xl bg-canvas/95 backdrop-blur-md border border-line shadow-md overflow-hidden">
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
            title="Pendaftaran Peserta Didik Baru (PPDB)"
            className="text-brand hover:bg-accent hover:text-accent-ink w-10 h-10 flex items-center justify-center border-b border-line transition-colors"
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
