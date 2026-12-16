"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Mail,
  FileText,
  UserCheck,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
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

export function HeroCarousel({ portalHref }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId>("beranda");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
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
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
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
      {/* Clean Sticky Navigation Header */}
      <header className="sticky top-0 z-30 bg-canvas/95 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-0 sm:min-h-[76px] flex items-center justify-between gap-3">
          <Link
            href="#beranda"
            onClick={() => setActiveSection("beranda")}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl bg-white border border-line p-1 flex items-center justify-center shadow-sm">
              <SchoolEmblem className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="font-display text-[13px] sm:text-sm xl:text-base font-bold text-ink leading-snug">
                {SCHOOL_INFO.fullName}
              </p>
              <p className="text-[11px] text-ink-muted mt-0.5 truncate">
                Buduran, Sidoarjo • Est. {SCHOOL_INFO.foundedYear}
              </p>
            </div>
          </Link>

          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-xs font-semibold shrink-0 bg-surface/90 border border-line rounded-full p-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                    isActive
                      ? "bg-white text-brand font-bold shadow-sm ring-1 ring-line/80"
                      : "text-ink-muted hover:text-brand hover:bg-white/60"
                  }`}
                >
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/pmb/cek-status"
              className="hidden xl:inline-flex items-center text-xs font-semibold text-brand hover:text-brand-dark px-3.5 py-2 rounded-full border border-line bg-white hover:border-brand transition-colors whitespace-nowrap"
            >
              Cek Status
            </Link>
            <Link
              href="/pmb"
              className="hidden sm:inline-flex items-center gap-1.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-sm transition-colors whitespace-nowrap"
            >
              Daftar PMB
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden p-2 rounded-full border transition-colors shrink-0 ${
                mobileMenuOpen
                  ? "bg-brand text-white border-brand"
                  : "bg-white text-ink border-line hover:border-brand"
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Floating Rounded Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute left-0 right-0 top-full px-3 pt-2 z-40">
            <div className="rounded-3xl bg-white border border-line p-3.5 space-y-1 text-xs font-semibold text-ink shadow-2xl ring-1 ring-black/5">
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
                    className={`flex items-center justify-between px-4 py-2.5 rounded-2xl transition-colors ${
                      isActive
                        ? "bg-brand-tint text-brand font-bold"
                        : "text-ink-muted hover:bg-canvas hover:text-brand"
                    }`}
                  >
                    <span>{item.label === "Profil" ? "Profil Sekolah" : item.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />}
                  </a>
                );
              })}
              <div className="pt-2.5 mt-1 border-t border-line flex gap-2.5">
                <Link
                  href="/pmb"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center bg-brand hover:bg-brand-dark text-white py-2.5 rounded-full font-bold"
                >
                  Daftar PMB
                </Link>
                <Link
                  href={portalHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 text-center border border-line bg-canvas text-ink py-2.5 rounded-full font-semibold"
                >
                  Portal Internal
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Asymmetric Editorial Bento Hero Section */}
      <section
        id="beranda"
        className="relative bg-canvas py-10 sm:py-14 lg:py-16 overflow-x-clip scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-tint border border-brand/15 px-3.5 py-1.5 text-xs font-semibold text-brand">
              <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span>
                {activeSlide.kicker} • TA {SCHOOL_INFO.academicYear}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-ink leading-[1.12]">
                {activeSlide.title}
              </h1>
              <svg
                viewBox="0 0 220 12"
                className="w-40 sm:w-48 h-3 text-accent"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C58 2.5 142 1.5 218 7.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
                {activeSlide.subtitle}
              </p>
            </div>

            {/* Primary CTA Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/pmb"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full shadow-sm transition-colors"
              >
                Daftar PMB Online
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pmb/cek-status"
                className="inline-flex items-center gap-2 border border-line bg-white hover:border-brand text-ink text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors"
              >
                Cek Status Pendaftaran
              </Link>
            </div>

            {/* Dual Compact Bento Highlight Cards */}
            <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
              <div className="rounded-2xl bg-surface border border-line p-4 flex items-center gap-3.5">
                <img
                  src="/images/kegiatan-guru.jpg"
                  alt="Pendidik TK Dharma Wanita Persatuan Sidomulyo"
                  className="w-16 h-16 rounded-xl object-cover object-top shrink-0 border border-white"
                />
                <div className="min-w-0">
                  <p className="font-display text-lg font-extrabold text-brand leading-none">
                    100%
                  </p>
                  <p className="text-xs font-bold text-ink mt-1">Pendidik Tersertifikasi</p>
                  <p className="text-[11px] text-ink-muted mt-0.5 leading-snug">
                    Sarjana PAUD &amp; Psikologi
                  </p>
                </div>
              </div>

              <a
                href="#profil"
                className="group rounded-2xl bg-surface border border-line hover:border-brand p-4 flex flex-col justify-between transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-extrabold text-brand leading-none">
                    Est. {SCHOOL_INFO.foundedYear}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white border border-line flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-white group-hover:border-brand transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed mt-2">
                  Mengabdi di Buduran dengan pendekatan{" "}
                  <strong className="text-ink">Kurikulum Merdeka</strong>.
                </p>
              </a>
            </div>
          </div>

          {/* Right Framed Bento Carousel Stage */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] bg-brand p-3 sm:p-4 shadow-xl overflow-hidden">
              <svg
                viewBox="0 0 200 200"
                className="absolute -right-8 -top-8 w-44 h-44 text-white/10 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="78" stroke="currentColor" strokeWidth="1.5" />
                <circle
                  cx="100"
                  cy="100"
                  r="54"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
              </svg>

              {/* Main Photo Carousel Viewport */}
              <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-brand-deep">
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
                      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-deep/85 via-brand-deep/35 to-transparent" />
                    </div>
                  );
                })}

                {/* Slide Controls Overlay at Bottom */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5 flex items-end justify-between gap-3">
                  <div className="text-white min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                      Galeri Kegiatan • 0{currentSlide + 1}/0{HERO_SLIDES.length}
                    </p>
                    <p className="font-display text-sm sm:text-base font-bold truncate mt-0.5">
                      {activeSlide.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className="hidden sm:flex items-center gap-1.5 mr-1">
                      {HERO_SLIDES.map((slide, idx) => {
                        const isActive = idx === currentSlide;
                        return (
                          <button
                            key={slide.title}
                            type="button"
                            onClick={() => setCurrentSlide(idx)}
                            aria-label={`Slide ${idx + 1}`}
                            className={`h-2 rounded-full transition-all ${
                              isActive ? "w-6 bg-accent" : "w-2 bg-white/55 hover:bg-white"
                            }`}
                          />
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Slide sebelumnya"
                      className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Slide berikutnya"
                      className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Lower Bento Accent Pills inside Stage */}
              <div className="grid grid-cols-2 gap-3 mt-3 relative z-10">
                <div className="rounded-2xl bg-brand-soft/90 border border-white/10 px-4 py-3 text-white">
                  <p className="text-[11px] text-white/75">Rapor Pendidikan</p>
                  <p className="font-display text-sm font-bold mt-0.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-accent shrink-0" />
                    Predikat Baik (D2 &amp; D3)
                  </p>
                </div>
                <div className="rounded-2xl bg-accent px-4 py-3 text-white">
                  <p className="text-[11px] text-white/90">Layanan Usia Dini</p>
                  <p className="font-display text-sm font-bold mt-0.5">
                    TK A (4–5 Thn) &amp; TK B (5–6 Thn)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right-Edge Floating Quick-Action Dock */}
        <div className="hidden xl:flex flex-col fixed right-4 top-1/2 -translate-y-1/2 z-30 rounded-2xl bg-white/95 backdrop-blur-md border border-line shadow-lg overflow-hidden">
          <a
            href={SCHOOL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Hubungi WhatsApp Sekolah"
            className="text-brand hover:bg-brand hover:text-white w-11 h-11 flex items-center justify-center border-b border-line transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <Link
            href="/pmb"
            title="Pendaftaran Murid Baru (PMB)"
            className="text-brand hover:bg-accent hover:text-white w-11 h-11 flex items-center justify-center border-b border-line transition-colors"
          >
            <FileText className="w-4 h-4" />
          </Link>
          <Link
            href={portalHref}
            title="Portal Internal Admin & Guru"
            className="text-brand hover:bg-brand hover:text-white w-11 h-11 flex items-center justify-center transition-colors"
          >
            <UserCheck className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
