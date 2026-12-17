import type { PortableTextBlock } from "./portable";
import type { SanityImageLike } from "./image";

export type { SanityImageLike, PortableTextBlock };

export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
  _key?: string;
}

export interface Cta {
  label?: string;
  url?: string;
}

export interface HeroHeadingLine {
  text: string;
  highlight?: boolean;
  _key?: string;
}

export interface HeroStat {
  value?: number;
  suffix?: string;
  label?: string;
}

export interface HeroData {
  badgeText?: string;
  name?: string;
  roleLine?: string;
  headingLines?: HeroHeadingLine[];
  intro?: string;
  image?: SanityImageLike;
  imageCaption?: string;
  stat?: HeroStat;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  tags?: string[];
}

export interface CertificateItem {
  title: string;
  issuer?: string;
  year?: string;
  credentialUrl?: string;
  _key?: string;
}

export interface CertificatesData {
  sectionLabel?: string;
  items?: CertificateItem[];
}

export interface ProjectItem {
  title: string;
  headline?: string;
  description?: string;
  image?: SanityImageLike;
  alt?: string;
  tags?: string[];
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
  _key?: string;
}

export interface ProjectsSectionData {
  label?: string;
  heading?: string;
  description?: string;
  projects?: ProjectItem[];
}

export interface MethodStep {
  icon?: string;
  title: string;
  description?: string;
  _key?: string;
}

export interface HowIBuildData {
  label?: string;
  heading?: string;
  intro?: string;
  processNote?: string;
  steps?: MethodStep[];
  tickerItems?: string[];
}

export interface AboutStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label?: string;
  _key?: string;
}

export interface AboutData {
  label?: string;
  heading?: string;
  image?: SanityImageLike;
  imageCaption?: string;
  secondaryImage?: SanityImageLike;
  bio?: PortableTextBlock[];
  highlights?: string[];
  cta?: Cta;
  quoteText?: string;
  quoteAuthor?: string;
  quoteAuthorRole?: string;
  quoteAuthorImage?: SanityImageLike;
  stats?: AboutStat[];
}

export interface SkillCategory {
  icon?: string;
  title: string;
  skills?: string[];
  _key?: string;
}

export interface SkillsSectionData {
  label?: string;
  heading?: string;
  description?: string;
  specNote?: string;
  categories?: SkillCategory[];
}

export interface FaqItem {
  question: string;
  answer?: string;
  _key?: string;
}

export interface FaqSectionData {
  label?: string;
  heading?: string;
  items?: FaqItem[];
  footnote?: string;
}

export interface ConnectData {
  label?: string;
  heading?: string;
  intro?: string;
  email?: string;
  cta?: Cta;
  statusLine?: string;
  showSocials?: boolean;
  backgroundImage?: SanityImageLike;
}

export interface SiteSettings {
  siteName?: string;
  logoImage?: SanityImageLike;
  availabilityLabel?: string;
  email?: string;
  location?: string;
  timezone?: string;
  socials?: SocialLink[];
  footerBigText?: string;
  footerNote?: string;
}
