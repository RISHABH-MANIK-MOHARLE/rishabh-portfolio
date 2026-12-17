import type { Metadata } from "next";
import About from "@/components/About";
import Certificates from "@/components/Certificates";
import Connect from "@/components/Connect";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowIBuild from "@/components/HowIBuild";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import type {
  AboutData,
  CertificatesData,
  ConnectData,
  FaqSectionData,
  HeroData,
  HowIBuildData,
  ProjectsSectionData,
  SiteSettings,
  SkillsSectionData,
} from "@/lib/types";
import {
  aboutQuery,
  certificatesQuery,
  connectQuery,
  faqQuery,
  heroQuery,
  howIBuildQuery,
  projectsQuery,
  siteSettingsQuery,
  skillsQuery,
} from "@/lib/queries";
import { sanityFetch } from "@/lib/sanity.fetch";

// Revalidate published content every 60 seconds (ISR).
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const [settings, hero] = await Promise.all([
    sanityFetch<SiteSettings>(siteSettingsQuery),
    sanityFetch<HeroData>(heroQuery),
  ]);
  const title = settings?.siteName
    ? `${settings.siteName} — ${settings.availabilityLabel || "Portfolio"}`
    : "Portfolio";
  const description =
    hero?.intro || hero?.roleLine || "Personal portfolio built with Next.js and Sanity.";
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "");

  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
    title,
    description,
    alternates: siteUrl ? { canonical: siteUrl } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      ...(siteUrl ? { url: siteUrl } : {}),
    },
  };
}

export default async function HomePage() {
  // Missing/unpublished documents become empty objects; each section
  // component hides itself when its content is empty.
  const [
    settingsData,
    heroData,
    certificatesData,
    projectsData,
    howIBuildData,
    aboutData,
    skillsData,
    faqData,
    connectData,
  ] = await Promise.all([
    sanityFetch<SiteSettings>(siteSettingsQuery),
    sanityFetch<HeroData>(heroQuery),
    sanityFetch<CertificatesData>(certificatesQuery),
    sanityFetch<ProjectsSectionData>(projectsQuery),
    sanityFetch<HowIBuildData>(howIBuildQuery),
    sanityFetch<AboutData>(aboutQuery),
    sanityFetch<SkillsSectionData>(skillsQuery),
    sanityFetch<FaqSectionData>(faqQuery),
    sanityFetch<ConnectData>(connectQuery),
  ]);

  const settings: SiteSettings = settingsData ?? {};
  const hero: HeroData = heroData ?? {};
  const certificates: CertificatesData = certificatesData ?? {};
  const projects: ProjectsSectionData = projectsData ?? {};
  const howIBuild: HowIBuildData = howIBuildData ?? {};
  const about: AboutData = aboutData ?? {};
  const skills: SkillsSectionData = skillsData ?? {};
  const faq: FaqSectionData = faqData ?? {};
  const connect: ConnectData = connectData ?? {};

  const siteName = settings.siteName || "Portfolio";
  const socials = settings.socials || [];

  return (
    <>
      <Header
        siteName={siteName}
        logoImage={settings?.logoImage}
        availabilityLabel={settings?.availabilityLabel}
        email={settings?.email}
        socials={socials}
      />
      <main>
        <Hero data={hero} />
        <Certificates data={certificates} />
        <Projects data={projects} />
        <HowIBuild data={howIBuild} />
        <About data={about} />
        <Skills data={skills} />
        <Faq data={faq} />
        <Connect data={connect} fallbackEmail={settings?.email} socials={socials} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
