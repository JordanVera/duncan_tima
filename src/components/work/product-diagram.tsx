export function ProductDiagram({ className }: { className?: string }) {
  return (
    <div
      className={className}
      aria-hidden
    >
      <svg viewBox="0 0 640 400" className="h-full w-full" fill="none">
        <rect width="640" height="400" rx="28" fill="#B0AEFF" />
        <rect x="78" y="168" width="132" height="64" rx="16" stroke="#14151B" strokeWidth="8" />
        <rect x="430" y="78" width="132" height="64" rx="16" fill="#14151B" />
        <rect x="430" y="258" width="132" height="64" rx="16" stroke="#14151B" strokeWidth="8" />
        <path d="M210 200h86" stroke="#14151B" strokeWidth="8" strokeLinecap="round" />
        <path d="M344 200h86" stroke="#14151B" strokeWidth="8" strokeLinecap="round" />
        <path d="M344 200c48 0 48-90 86-90" stroke="#14151B" strokeWidth="8" strokeLinecap="round" />
        <path d="M344 200c48 0 48 90 86 90" stroke="#14151B" strokeWidth="8" strokeLinecap="round" />
        <rect x="292" y="168" width="64" height="64" rx="8" transform="rotate(45 324 200)" fill="#E2DBFF" stroke="#14151B" strokeWidth="8" />
      </svg>
    </div>
  );
}
