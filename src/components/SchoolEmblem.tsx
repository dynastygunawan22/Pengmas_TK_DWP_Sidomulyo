export function SchoolEmblem({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <path
        d="M18 3L5 8v10c0 8 5.5 13.5 13 15 7.5-1.5 13-7 13-15V8L18 3z"
        fill="#1B2559"
        stroke="#F2A900"
        strokeWidth="2"
      />
      <path
        d="M18 9v16M11 14.5c2.5-1 4.8-1 7 0 2.2-1 4.5-1 7 0v7.5c-2.5-1-4.8-1-7 0-2.2-1-4.5-1-7 0v-7.5z"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
