type Variant = "hero" | "section" | "dots";

export default function VectorDecor({ variant = "section" }: { variant?: Variant }) {
  if (variant === "hero") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <svg
          className="absolute -right-16 top-24 h-64 w-64 text-night/5 animate-drift"
          viewBox="0 0 200 200"
          fill="currentColor"
        >
          <circle cx="100" cy="100" r="80" />
        </svg>
        <svg
          className="absolute -left-10 bottom-32 h-48 w-48 text-gold/10 animate-drift-reverse"
          viewBox="0 0 200 200"
          fill="currentColor"
        >
          <rect x="40" y="40" width="120" height="120" rx="24" />
        </svg>
        <svg
          className="absolute right-1/4 bottom-20 h-32 w-32 text-night/8"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M10 50 L40 20 L70 50 L40 80 Z" />
        </svg>
      </div>
    );
  }

  if (variant === "dots") {
    return (
      <svg
        className="pointer-events-none absolute right-6 top-6 h-16 w-16 text-night/10"
        viewBox="0 0 64 64"
        fill="currentColor"
        aria-hidden
      >
        <circle cx="8" cy="8" r="3" />
        <circle cx="24" cy="8" r="3" />
        <circle cx="40" cy="8" r="3" />
        <circle cx="8" cy="24" r="3" />
        <circle cx="24" cy="24" r="3" />
        <circle cx="40" cy="24" r="3" />
      </svg>
    );
  }

  return (
    <svg
      className="pointer-events-none absolute -left-4 top-1/2 h-24 w-24 -translate-y-1/2 text-night/6"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden
    >
      <path d="M50 10 L90 50 L50 90 L10 50 Z" />
    </svg>
  );
}
