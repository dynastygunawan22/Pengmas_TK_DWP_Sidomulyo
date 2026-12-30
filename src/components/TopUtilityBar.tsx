import Link from "next/link";
import { SCHOOL_INFO } from "@/data/schoolData";

interface TopUtilityBarProps {
  active: "public" | "ppdb" | "portal";
  portalHref?: string;
  portalLabel?: string;
}

export function TopUtilityBar({
  active,
  portalHref = "/login",
  portalLabel = "Portal Guru & Admin",
}: TopUtilityBarProps) {
  return (
    <div className="no-print bg-brand-deep text-white/85 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[38px] py-1.5 flex items-center justify-center md:justify-between gap-3 text-xs sm:text-[13px]">
        <div className="hidden md:flex items-center gap-3 text-white/75 min-w-0">
          <span className="shrink-0 font-semibold text-white">NPSN {SCHOOL_INFO.npsn}</span>
          <span className="text-white/30">•</span>
          <span className="truncate">{SCHOOL_INFO.shortLocation}</span>
        </div>
        <nav
          aria-label="Navigasi Modul"
          className="flex items-center justify-center gap-3 sm:gap-4 shrink-0 whitespace-nowrap"
        >
          <Link
            href="/"
            className={
              active === "public"
                ? "text-accent font-semibold"
                : "text-white/80 hover:text-white transition-colors"
            }
          >
            Beranda
          </Link>
          <span className="text-white/25">|</span>
          <Link
            href="/pmb"
            className={
              active === "ppdb"
                ? "text-accent font-semibold"
                : "text-white/80 hover:text-white transition-colors"
            }
          >
            PPDB Online
          </Link>
          <span className="text-white/25">|</span>
          <Link
            href={portalHref}
            className={
              active === "portal"
                ? "text-accent font-semibold"
                : "text-white/80 hover:text-white transition-colors"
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
