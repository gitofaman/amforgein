// Two logo options for Mandeep sir to choose from.
// A = "parting line": the letter A cut like two forging-die halves.
// B = "centre mark": a forged ring with drawing centre-lines.

export function MarkA({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" aria-hidden="true">
      <path d="M25 6H39L50.54 36H13.46Z" />
      <path d="M11.15 42H24L17.85 58H5Z" />
      <path d="M40 42H52.85L59 58H46.15Z" />
    </svg>
  );
}

export function MarkB({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="32" cy="32" r="17" strokeWidth="9" />
      <path d="M1 32H8M56 32H63M32 1V8M32 56V63M25 32H39M32 25V39" strokeWidth="3" />
    </svg>
  );
}

export function Lockup({ variant, className = "" }: { variant: "a" | "b"; className?: string }) {
  if (variant === "b") {
    return (
      <span className={`lockup lockup--b ${className}`}>
        <MarkB className="lockup__mark" />
        <span className="lockup__name">Amforge</span>
        <span className="lockup__rule" aria-hidden="true" />
        <span className="lockup__sub">INDIA</span>
      </span>
    );
  }
  return (
    <span className={`lockup lockup--a ${className}`}>
      <MarkA className="lockup__mark" />
      <span className="lockup__text">
        <span className="lockup__name">AMFORGE</span>
        <span className="lockup__sub">INDIA</span>
      </span>
    </span>
  );
}
