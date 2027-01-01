"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, UserPlus, LogIn, Search } from "lucide-react";
import { SCHOOL_INFO } from "@/data/schoolData";
import { SchoolEmblem } from "@/components/SchoolEmblem";

interface SiteHeaderProps {
  active: "home" | "pmb" | "status" | "portal";
  portalHref?: string;
  portalLabel?: string;
}

const HOME_LINKS = [
  { href: "/#beranda", label: "Beranda", key: "home" },
  { href: "/#profil", label: "Tentang Kami", key: "profil" },
  { href: "/#program", label: "Program", key: "program" },
  { href: "/#prestasi", label: "Prestasi", key: "prestasi" },
  { href: "/#galeri", label: "Galeri", key: "galeri" },
  { href: "/#kontak", label: "Kontak", key: "kontak" },
] as const;

export function SiteHeader({
  active,
  portalHref = "/login",
  portalLabel = "Portal Guru & Admin",
}: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-line shadow-[0_1px_10px_rgba(31,48,43,0.04)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-0 lg:h-[76px] flex items-center justify-between gap-3">
        {/* School Brand — Full Name, Friendly & Clear */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 lg:flex-initial"
        >
          <div className="w-10 h-10 shrink-0 rounded-2xl bg-leaf-mist border border-line flex items-center justify-center">
            <SchoolEmblem className="w-8 h-8" />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="font-display text-[13px] sm:text-sm xl:text-[15px] font-bold text-ink leading-snug">
              {SCHOOL_INFO.fullName}
            </p>
            <p className="text-[11px] text-ink-subtle truncate mt-0.5">
              Buduran, Sidoarjo • NPSN {SCHOOL_INFO.npsn}
            </p>
          </div>
        </Link>

        {/* Desktop Center Navigation */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] font-medium text-ink-muted shrink-0"
        >
          {HOME_LINKS.map((item) => {
            const isHomeActive = active === "home" && item.key === "home";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap ${
                  isHomeActive
                    ? "text-leaf font-semibold border-leaf"
                    : "border-transparent hover:text-leaf"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/pmb/cek-status"
            title="Cek Status Pendaftaran PMB"
            className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full border transition-colors whitespace-nowrap ${
              active === "status"
                ? "bg-leaf-soft border-leaf text-leaf-dark"
                : "bg-cream border-line text-ink-muted hover:border-leaf hover:text-leaf"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Cek Status</span>
          </Link>

          <Link
            href="/pmb"
            className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-4 xl:px-5 py-2.5 rounded-full shadow-sm transition-colors whitespace-nowrap ${
              active === "pmb"
                ? "bg-leaf-dark text-white"
                : "bg-leaf hover:bg-leaf-hover text-white"
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            PMB Online
          </Link>

          <Link
            href={portalHref}
            title={portalLabel}
            className={`hidden md:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full border transition-colors whitespace-nowrap ${
              active === "portal"
                ? "bg-sun-soft border-sun text-sun-text"
                : "bg-white border-line text-ink-muted hover:border-leaf hover:text-leaf"
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span className="hidden 2xl:inline">{portalLabel}</span>
            <span className="2xl:hidden">Portal</span>
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 rounded-xl border border-line bg-cream text-ink hover:border-leaf shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer — Clean & Easy to Tap for Parents */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-line px-4 sm:px-6 py-4 space-y-1.5 shadow-lg">
          {HOME_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-xl text-sm font-medium text-ink hover:bg-leaf-mist hover:text-leaf transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-3 mt-2 border-t border-line grid grid-cols-2 gap-2.5">
            <Link
              href="/pmb"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 bg-leaf hover:bg-leaf-hover text-white text-xs font-bold py-3 px-4 rounded-xl transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              Daftar PMB
            </Link>
            <Link
              href="/pmb/cek-status"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 bg-leaf-mist border border-line text-leaf-dark text-xs font-semibold py-3 px-4 rounded-xl"
            >
              <Search className="w-4 h-4" />
              Cek Status
            </Link>
          </div>

          <Link
            href={portalHref}
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-1.5 w-full border border-line bg-cream text-ink-muted hover:text-leaf text-xs font-semibold py-2.5 px-4 rounded-xl"
          >
            <LogIn className="w-3.5 h-3.5" />
            {portalLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
