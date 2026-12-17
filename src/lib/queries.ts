import { groq } from "./sanity.client";

// Each portfolio section is a singleton document, fetched with [0].

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName,
    "logoImage": logoImage,
    availabilityLabel,
    email,
    location,
    timezone,
    socials[] { platform, url, label },
    footerBigText,
    footerNote,
  }
`;

export const heroQuery = groq`
  *[_type == "hero"][0] {
    badgeText,
    name,
    roleLine,
    headingLines[] { text, highlight },
    intro,
    image { ..., "alt": alt },
    imageCaption,
    stat { value, suffix, label },
    primaryCta { label, url },
    secondaryCta { label, url },
    tags,
  }
`;

export const certificatesQuery = groq`
  *[_type == "certificates"][0] {
    sectionLabel,
    items[] { title, issuer, year, credentialUrl },
  }
`;

export const projectsQuery = groq`
  *[_type == "projectsSection"][0] {
    label,
    heading,
    description,
    projects[] {
      title,
      headline,
      description,
      image { ..., "alt": alt },
      tags,
      liveUrl,
      sourceUrl,
      featured,
    },
  }
`;

export const howIBuildQuery = groq`
  *[_type == "howIBuild"][0] {
    label,
    heading,
    intro,
    processNote,
    steps[] { icon, title, description },
    tickerItems,
  }
`;

export const aboutQuery = groq`
  *[_type == "about"][0] {
    label,
    heading,
    image { ..., "alt": alt },
    imageCaption,
    secondaryImage { ..., "alt": alt },
    bio,
    highlights,
    cta { label, url },
    quoteText,
    quoteAuthor,
    quoteAuthorRole,
    quoteAuthorImage,
    stats[] { value, prefix, suffix, label },
  }
`;

export const skillsQuery = groq`
  *[_type == "skillsSection"][0] {
    label,
    heading,
    description,
    specNote,
    categories[] { icon, title, skills },
  }
`;

export const faqQuery = groq`
  *[_type == "faqSection"][0] {
    label,
    heading,
    items[] { question, answer },
    footnote,
  }
`;

export const connectQuery = groq`
  *[_type == "connect"][0] {
    label,
    heading,
    intro,
    email,
    cta { label, url },
    statusLine,
    showSocials,
    backgroundImage,
  }
`;
