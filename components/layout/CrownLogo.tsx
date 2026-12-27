export function CrownLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="crown-gradient" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--color-gold-light)" />
          <stop offset="50%" stopColor="var(--color-gold)" />
          <stop offset="100%" stopColor="var(--color-gold-dark)" />
        </linearGradient>
      </defs>
      <path d="M8 45L4 19L19 30L32 11L45 30L60 19L56 45H8Z" fill="url(#crown-gradient)" />
      <rect x="8" y="48" width="48" height="5" rx="2.5" fill="url(#crown-gradient)" />
      <circle cx="32" cy="33" r="3.5" fill="var(--color-jaipur)" />
      <circle cx="17" cy="37" r="2.2" fill="var(--color-jaipur)" />
      <circle cx="47" cy="37" r="2.2" fill="var(--color-jaipur)" />
    </svg>
  );
}
