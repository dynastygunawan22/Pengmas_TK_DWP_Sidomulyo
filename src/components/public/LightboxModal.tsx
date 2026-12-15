"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

export interface LightboxData {
  image: string;
  title: string;
  description: string;
}

export function LightboxModal({
  item,
  onClose,
}: {
  item: LightboxData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl max-w-2xl w-full overflow-hidden border border-slate-200 shadow-2xl"
      >
        <div className="relative bg-slate-950">
          <img
            src={item.image}
            alt={item.title}
            className="w-full max-h-[65vh] object-contain mx-auto"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau foto"
            className="absolute top-3 right-3 w-8 h-8 rounded bg-white/95 hover:bg-white text-slate-900 flex items-center justify-center shadow"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">
          <h3 className="text-base font-bold text-navy">{item.title}</h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
