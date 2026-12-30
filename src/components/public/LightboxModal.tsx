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
      className="fixed inset-0 z-50 bg-brand-deep/85 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-canvas rounded-2xl max-w-2xl w-full overflow-hidden border border-line shadow-2xl"
      >
        <div className="relative bg-brand-deep">
          <img
            src={item.image}
            alt={item.title}
            className="w-full max-h-[65vh] object-contain mx-auto"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau foto"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-canvas/95 hover:bg-white text-ink flex items-center justify-center shadow-md transition-transform hover:scale-105"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 sm:p-6 bg-white">
          <h3 className="font-serif text-lg sm:text-xl font-semibold text-brand">{item.title}</h3>
          <p className="text-xs sm:text-sm text-ink-muted mt-1.5 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
