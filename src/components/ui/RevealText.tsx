"use client";

import { useEffect, useRef } from "react";

/**
 * Word-by-word masked heading reveal (replaces the template's GSAP
 * `reveal-text` effect). Splits plain text into masked word spans that
 * slide up with a stagger when the heading enters the viewport.
 */
export default function RevealText({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = children.split(/\s+/).filter(Boolean);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      className={`reveal-words ${className}`.trim()}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="word">
          <span style={{ ["--i" as never]: i } as never}>
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
