import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./icons";

/**
 * Signature pill button with sliding text-swap + double-arrow hover
 * animation, replicated from the reference template's `.at-btn`.
 */
export function AtButton({
  label,
  href,
  variant = "dark",
  className = "",
  onClick,
  type,
}: {
  label: string;
  href?: string;
  variant?: "dark" | "light" | "outline-light";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const variantClass = variant === "light" ? "btn-light" : variant === "outline-light" ? "btn-outline-light" : "";
  const inner = (
    <>
      <span className="btn-label">
        <span className="text-1">{label}</span>
        <span className="text-2" aria-hidden="true">{label}</span>
      </span>
      <i className="btn-arrows" aria-hidden="true">
        <ArrowUpRight />
        <ArrowUpRight />
      </i>
    </>
  );
  if (href) {
    return (
      <a href={href} className={`at-btn ${variantClass} ${className}`.trim()} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type ?? "button"} className={`at-btn ${variantClass} ${className}`.trim()} onClick={onClick}>
      {inner}
    </button>
  );
}

/** Expanding button group: circle + pill + circle (from `.at-btn-group`). */
export function AtButtonGroup({
  label,
  href,
  variant = "dark",
  className = "",
}: {
  label: string;
  href?: string;
  variant?: "dark" | "light" | "outline-light";
  className?: string;
}) {
  const circleVariant = variant === "light" ? "btn-light" : variant === "outline-light" ? "btn-outline-light" : "";
  return (
    <div className={`at-btn-group ${className}`.trim()}>
      <a href={href} aria-hidden="true" tabIndex={-1} className={`at-btn-circle ${circleVariant}`.trim()}>
        <ArrowRight />
      </a>
      <AtButton label={label} href={href} variant={variant} />
      <a href={href} aria-hidden="true" tabIndex={-1} className={`at-btn-circle ${circleVariant}`.trim()}>
        <ArrowRight />
      </a>
    </div>
  );
}

/** Small uppercase section eyebrow with the tiny arrow. */
export function SectionLabel({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <span className={`section-label${onDark ? " on-dark" : ""}`}>
      {children}
      <ArrowUpRight />
    </span>
  );
}
