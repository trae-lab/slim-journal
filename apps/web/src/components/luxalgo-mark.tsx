// SLIM JOURNAL monochrome mark. Theme-aware through currentColor.
export function LuxAlgoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" role="img" fill="none" className={className}>
      <title>SLIM JOURNAL</title>
      <rect x="1" y="1" width="38" height="38" rx="9" fill="currentColor" />
      <path
        d="M11 12h18M11 20h18M11 28h12"
        stroke="var(--background)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
