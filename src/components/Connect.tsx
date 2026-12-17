"use client";

import { useState } from "react";
import type { ConnectData, SocialLink } from "@/lib/types";
import { AtButton, SectionLabel } from "./ui/Button";
import CmsImage from "./ui/CmsImage";
import Reveal from "./ui/Reveal";
import RevealText from "./ui/RevealText";
import { SocialIcon, ArrowUpRight } from "./ui/icons";

/** "Let's connect" — dark CTA with big email + copy-to-clipboard button and social cards. */
export default function Connect({
  data,
  fallbackEmail,
  socials = [],
}: {
  data: ConnectData;
  fallbackEmail?: string;
  socials?: SocialLink[];
}) {
  const email = data.email || fallbackEmail;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // clipboard API unavailable (e.g. insecure context) — ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section bg-dark-900 connect" id="contact">
      {data.backgroundImage?.asset ? (
        <div className="connect__bg" aria-hidden="true">
          <CmsImage image={data.backgroundImage} alt="" width={1920} />
        </div>
      ) : null}

      <div className="container">
        <div className="connect__row">
          <div>
            {data.label ? <SectionLabel onDark>{data.label}</SectionLabel> : null}
            {data.heading ? (
              <RevealText as="h2" className="connect__heading">
                {data.heading}
              </RevealText>
            ) : null}
            {data.intro ? <p className="connect__intro">{data.intro}</p> : null}

            {email ? (
              <Reveal>
                <div className="connect__email-row">
                  <a href={`mailto:${email}`} className="connect__email">
                    {email}
                  </a>
                  <button type="button" className="at-btn-circle" onClick={copyEmail} aria-label="Copy email address">
                    {copied ? (
                      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true">
                        <path d="M2.5 9.5 6.5 13.5 14.5 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" aria-hidden="true">
                        <rect x="5.2" y="5.2" width="9" height="9" rx="1.6" stroke="currentColor" strokeWidth="1.7" />
                        <path d="M11.8 3.4H4a1.6 1.6 0 0 0-1.6 1.6v7.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                    )}
                  </button>
                  <span style={{ fontSize: 13, color: copied ? "#46d17a" : "var(--neutral-500)" }}>
                    {copied ? "Copied ✓" : "Click to copy"}
                  </span>
                </div>
              </Reveal>
            ) : null}

            {data.cta?.label && data.cta.url ? (
              <Reveal delay={0.1}>
                <div style={{ marginBottom: 22 }}>
                  <AtButton label={data.cta.label} href={data.cta.url} />
                </div>
              </Reveal>
            ) : null}

            {data.statusLine ? (
              <Reveal delay={0.15}>
                <span className="connect__status">
                  <span className="dot" aria-hidden="true" />
                  {data.statusLine}
                </span>
              </Reveal>
            ) : null}
          </div>

          {data.showSocials !== false && socials.length ? (
            <Reveal delay={0.2}>
              <ul className="connect__socials">
                {socials.map((social, i) => (
                  <li key={social._key ?? i}>
                    <a href={social.url} target="_blank" rel="noreferrer">
                      <span className="name">
                        <SocialIcon platform={social.platform} size={18} />
                        {social.label || social.platform}
                      </span>
                      <span className="arrow" aria-hidden="true">
                        <ArrowUpRight />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
