"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * IntersectionObserver-driven reveal (replaces the template's GSAP
 * `at_fade_anim` effect). Children fade + slide up once when scrolled
 * into view. Pass `delay` (seconds) or `variant="scale"`.
 */
export default function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  variant?: "up" | "scale";
  className?: string;
  as?: "div" | "section" | "span" | "li" | "article" | "blockquote" | "h2" | "h3" | "p";
}) {
  const ref = useRef<HTMLElement | null>(null);
  // Visibility lives in React state (not an imperative classList mutation)
  // so re-renders from parent state changes (e.g. FAQ accordion toggles)
  // cannot wipe the "is-visible" class and make content vanish.
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseClass = variant === "scale" ? "reveal-scale" : "reveal";
  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`${baseClass}${isVisible ? " is-visible" : ""} ${className}`.trim()}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
