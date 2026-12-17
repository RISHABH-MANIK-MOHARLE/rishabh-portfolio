"use client";

import { useEffect, useState } from "react";
import type { SanityImageLike, SocialLink } from "@/lib/types";
import CmsImage from "./ui/CmsImage";
import { SocialIcon, ArrowUpRight } from "./ui/icons";

const NAV = [
  { num: "01", label: "Work", href: "#projects" },
  { num: "02", label: "Method", href: "#how-i-build" },
  { num: "03", label: "About", href: "#about" },
  { num: "04", label: "Skills", href: "#skills" },
  { num: "05", label: "FAQ", href: "#faq" },
  { num: "06", label: "Contact", href: "#contact" },
];

export default function Header({
  siteName,
  logoImage,
  availabilityLabel,
  email,
  socials = [],
}: {
  siteName?: string;
  logoImage?: SanityImageLike | null;
  availabilityLabel?: string;
  email?: string;
  socials?: SocialLink[];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const name = siteName || "Portfolio";

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <a href="#top" className="site-header__logo" aria-label={`${name} — home`}>
            {logoImage?.asset ? (
              <CmsImage image={logoImage} alt={`${name} logo`} width={160} />
            ) : (
              name
            )}
          </a>

          <nav className="site-nav" aria-label="Primary">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span className="num">{item.num}</span>
                    <span className="swap">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            {availabilityLabel ? (
              <a href="#contact" className="at-btn">
                <span className="btn-label">
                  <span className="text-1">{availabilityLabel}</span>
                  <span className="text-2" aria-hidden="true">{availabilityLabel}</span>
                </span>
                <i className="btn-arrows" aria-hidden="true">
                  <ArrowUpRight />
                  <ArrowUpRight />
                </i>
              </a>
            ) : null}
          </div>
        </div>
      </header>

      {/* floating MENU pill — appears once the page is scrolled */}
      <button
        type="button"
        className={`floating-menu-btn${scrolled ? " is-visible" : ""}`}
        onClick={() => setMenuOpen(true)}
        aria-label="Open menu"
      >
        MENU
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 5h6v6H4zM14 5h6v6h-6zM4 13h6v6H4zM14 13h6v6h-6z" />
        </svg>
      </button>

      {/* full-screen overlay menu */}
      <div className={`menu-overlay${menuOpen ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="menu-overlay__top">
          <span className="site-header__logo">{name}</span>
          <button type="button" className="menu-overlay__close" onClick={() => setMenuOpen(false)}>
            CLOSE
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>

        <nav className="menu-overlay__nav" aria-label="Menu">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span className="num">{item.num}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="menu-overlay__footer">
          {email ? (
            <a href={`mailto:${email}`}>{email}</a>
          ) : null}
          <ul className="d-flex" style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            {socials.map((social, i) => (
              <li key={social._key ?? i}>
                <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.label || social.platform}>
                  <SocialIcon platform={social.platform} size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
