import type { ReactNode } from "react";

/**
 * Pure-CSS endless marquee (replaces `react-fast-marquee` from the
 * reference template). Content is duplicated once and the track loops
 * with `translateX(-50%)`, pausing on hover.
 */
export default function Marquee({
  children,
  duration = 36,
  reverse = false,
  className = "",
}: {
  children: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div className={`marquee ${reverse ? "reverse" : ""} ${className}`.trim()}>
      <div
        className="marquee-track"
        style={{ ["--marquee-duration" as string]: `${duration}s` } as React.CSSProperties}
      >
        <div className="marquee-content" aria-hidden="false">
          {children}
        </div>
        <div className="marquee-content" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
