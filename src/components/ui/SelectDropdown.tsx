"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectDropdownProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  variant?: "form" | "filter";
  align?: "left" | "right";
  className?: string;
  ariaLabel?: string;
}

export function SelectDropdown({
  id,
  value,
  onChange,
  options,
  placeholder = "Pilih opsi...",
  variant = "form",
  align = "left",
  className = "",
  ariaLabel,
}: SelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((opt) => opt.value === value)
    )
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  useEffect(() => {
    const idx = options.findIndex((opt) => opt.value === value);
    if (idx >= 0) setHighlightedIndex(idx);
  }, [value, options]);

  function handleSelect(nextValue: string) {
    onChange(nextValue);
    setOpen(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setHighlightedIndex((prev) => (prev + 1) % Math.max(1, options.length));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      setHighlightedIndex((prev) => (prev - 1 + options.length) % Math.max(1, options.length));
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      if (open && options[highlightedIndex]) {
        e.preventDefault();
        handleSelect(options[highlightedIndex].value);
      }
    }
  }

  const isFilter = variant === "filter";

  return (
    <div ref={containerRef} className={`relative ${isFilter ? "inline-block" : "w-full"} ${className}`}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`w-full flex items-center justify-between gap-2.5 text-left transition-all border focus:outline-none ${
          isFilter
            ? "rounded-full pl-3.5 pr-2 py-1.5 text-xs font-semibold bg-white"
            : "rounded-2xl pl-3.5 pr-2.5 py-2 text-xs sm:text-sm font-medium bg-white"
        } ${
          open
            ? "border-brand ring-2 ring-brand/15 shadow-sm text-ink"
            : "border-line hover:border-brand/60 text-ink"
        }`}
      >
        <span className={`truncate ${selectedOption ? "text-ink" : "text-ink-subtle"}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span
          className={`shrink-0 flex items-center justify-center rounded-full transition-all duration-200 ${
            isFilter ? "w-5 h-5" : "w-6 h-6"
          } ${
            open
              ? "bg-brand text-white rotate-180"
              : "bg-brand-tint text-brand"
          }`}
        >
          <ChevronDown className={isFilter ? "w-3 h-3" : "w-3.5 h-3.5"} />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className={`absolute z-50 mt-2 min-w-full w-max max-w-[min(88vw,320px)] max-h-64 overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-xl ring-1 ring-black/5 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onMouseEnter={() => setHighlightedIndex(idx)}
                  onClick={() => handleSelect(opt.value)}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors ${
                    isFilter ? "text-xs" : "text-xs sm:text-sm"
                  } ${
                    isSelected
                      ? "bg-brand-tint text-brand font-semibold"
                      : isHighlighted
                      ? "bg-canvas text-brand"
                      : "text-ink hover:bg-canvas"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-brand shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
