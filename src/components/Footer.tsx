"use client";

import { useEffect, useState } from "react";
import type { SiteSettings } from "@/lib/types";
import Reveal from "./ui/Reveal";

const FOOTER_NAV = [
  { label: "Work", href: "#projects" },
  { label: "Method", href: "#how-i-build" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/** Live clock in the footer, rendered in the site's timezone. */
function LocalClock({ timezone }: { timezone?: string }) {
  const [time, setTime] = useState<string>("--:--:--");

  useEffect(() => {
    const format = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: timezone || undefined,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        // invalid timezone string — fall back to local time
        setTime(
          new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(
            new Date(),
          ),
        );
      }
    };
    format();
    const id = setInterval(format, 1000);
    return () => clearInterval(id);
  }, [timezone]);

  return (
    <span className="site-footer__clock">
      {time} {timezone ? `· ${timezone.split("/").pop()?.replace("_", " ")}` : ""}
    </span>
  );
}

export default function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();
  const name = settings.siteName || "Portfolio";
  const note = settings.footerNote || `${name} © ${year}`;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <Reveal variant="scale">
              <a href="#top" className="site-footer__name">
                {name}
              </a>
            </Reveal>
          </div>

          <div>
            <h4 className="site-footer__heading">Get in touch</h4>
            <ul className="site-footer__contact">
              {settings.email ? (
                <li>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
              ) : null}
              {settings.location ? (
                <li>
                  <span style={{ color: "var(--neutral-300)" }}>{settings.location}</span>
                </li>
              ) : null}
              {settings.availabilityLabel ? (
                <li>
                  <span style={{ color: "var(--theme-primary)" }}>● {settings.availabilityLabel}</span>
                </li>
              ) : null}
            </ul>
          </div>

          <div>
            <h4 className="site-footer__heading">Quick links</h4>
            <nav className="site-footer__links" aria-label="Footer">
              {FOOTER_NAV.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>{note}</span>
          <nav className="nav-links" aria-label="Footer secondary">
            {FOOTER_NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <LocalClock timezone={settings.timezone} />
        </div>

        {settings.footerBigText ? (
          <Reveal variant="scale" className="site-footer__big">
            {settings.footerBigText}
          </Reveal>
        ) : null}
      </div>
    </footer>
  );
}
