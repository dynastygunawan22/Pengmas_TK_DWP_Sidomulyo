export function SchoolEmblem({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      {/* Warm Sunshine / Petals */}
      <circle cx="20" cy="13.5" r="4.5" fill="#F4B942" />
      <path
        d="M20 4.5v3M12.5 8l2 2.2M27.5 8l-2 2.2"
        stroke="#F4B942"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Open Book / Leaves Symbolizing Growth & Learning */}
      <path
        d="M6 21c4.8-.6 9.5 1.2 14 5.5 4.5-4.3 9.2-6.1 14-5.5-1.2 7.2-6.4 12.2-14 13.5C12.4 33.2 7.2 28.2 6 21Z"
        fill="#4B7F52"
      />
      <path
        d="M20 26.5V34.5"
        stroke="#FAFBF8"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M11 23.8c3.2.5 6 1.9 9 4.5 3-2.6 5.8-4 9-4.5"
        stroke="#DCE8D5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
