/** A "P" whose bowl is a detection box with a target locked inside it. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
      <path d="M5 26V3.5h18v14H5" fill="none" stroke="currentColor" strokeWidth="4" />
      <rect x="11" y="7.5" width="6" height="6" className="fill-emerald-lit" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-6 w-6" />
      <span className="text-[1.3rem] leading-none font-[680] tracking-[-0.03em] [font-stretch:112%]">PurezaWala</span>
    </span>
  );
}
