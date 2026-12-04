export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--cyan)" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="10" fill="url(#cg)" />
      <path d="M27 13.5a9 9 0 1 0 0 13" fill="none" stroke="var(--primary-foreground)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="28" cy="20" r="2.6" fill="var(--accent)" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <BrandMark />
      <span className="leading-none">
        <span className="block font-display text-lg font-bold tracking-wider">CRIDA</span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Esports & Events</span>
      </span>
    </span>
  );
}
