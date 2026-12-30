import Link from "next/link";
import { SCHOOL_INFO } from "@/data/schoolData";

interface TopUtilityBarProps {
  active: "public" | "pmb" | "portal";
  portalHref?: string;
  portalLabel?: string;
}

export function TopUtilityBar({
  active,
  portalHref = "/login",
  portalLabel = "Portal Guru & Admin",
}: TopUtilityBarProps) {
  return (
    <div className="no-print bg-brand-deep text-white/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[36px] py-1.5 flex items-center justify-center md:justify-between gap-3 text-[11px] sm:text-xs">
        <div className="hidden md:flex items-center gap-3 text-white/70 min-w-0">
          <span className="shrink-0 font-medium text-white/90">NPSN {SCHOOL_INFO.npsn}</span>
          <span className="text-white/25">•</span>
          <span className="truncate">{SCHOOL_INFO.shortLocation}</span>
        </div>
        <nav
          aria-label="Navigasi Modul"
          className="flex items-center justify-center gap-2.5 sm:gap-4 shrink-0 whitespace-nowrap"
        >
          <Link
            href="/"
            className={
              active === "public"
                ? "text-accent-light font-semibold"
                : "text-white/75 hover:text-white transition-colors"
            }
          >
            Beranda
          </Link>
          <span className="text-white/25">|</span>
          <Link
            href="/pmb"
            className={
              active === "pmb"
                ? "text-accent-light font-semibold"
                : "text-white/75 hover:text-white transition-colors"
            }
          >
            PMB Online
          </Link>
          <span className="text-white/25">|</span>
          <Link
            href={portalHref}
            className={
              active === "portal"
                ? "text-accent-light font-semibold"
                : "text-white/75 hover:text-white transition-colors"
            }
          >
            <span className="sm:hidden">Portal Internal</span>
            <span className="hidden sm:inline">{portalLabel}</span>
          </Link>
        </nav>
      </div>
    </div>
  );
}
