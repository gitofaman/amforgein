// Shared pieces for generated images (apple icon, OG image). Plain JSX for next/og.
import { LOGO_VARIANT } from "./content";

export const LIME = "#E0EFAE";
export const SLATE = "#132127";

export function MarkSvg({ size, color = LIME, variant = LOGO_VARIANT }: { size: number; color?: string; variant?: "a" | "b" }) {
  if (variant === "b") {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={color}>
        <circle cx="32" cy="32" r="17" strokeWidth="9" />
        <path d="M1 32H8M56 32H63M32 1V8M32 56V63M25 32H39M32 25V39" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill={color}>
      <path d="M25 6H39L50.54 36H13.46Z" />
      <path d="M11.15 42H24L17.85 58H5Z" />
      <path d="M40 42H52.85L59 58H46.15Z" />
    </svg>
  );
}
