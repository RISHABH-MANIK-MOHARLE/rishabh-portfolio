import about from "./about";
import certificates from "./certificates";
import connect from "./connect";
import faqSection from "./faqSection";
import hero from "./hero";
import howIBuild from "./howIBuild";
import projectsSection from "./projectsSection";
import { ctaType, socialLinkType } from "./objects/shared";
import siteSettings from "./siteSettings";
import skillsSection from "./skillsSection";

export const schemaTypes = [
  // singletons — one document per section
  siteSettings,
  hero,
  certificates,
  projectsSection,
  howIBuild,
  about,
  skillsSection,
  faqSection,
  connect,
  // shared objects
  socialLinkType,
  ctaType,
];
