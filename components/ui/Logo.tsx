/**
 * Horizon mark: two arcs rising over a horizon line, with one point of light
 * (the lead) arriving at its end. Uses currentColor so it works on white and navy.
 */
export function LogoMark({ size = 30, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 44 44" width={size} height={size} fill="none" className={className} aria-hidden="true">
      <path d="M6 28a16 16 0 0 1 32 0" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M13.5 28a8.5 8.5 0 0 1 17 0" stroke="#2457F5" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M2 28h33" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="40.5" cy="28" r="2.8" fill="#22B8D9" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-wm">Horizon</span>
    </span>
  );
}
