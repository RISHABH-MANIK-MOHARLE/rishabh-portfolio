import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "general", title: "General" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({
      name: "siteName",
      title: "Site / personal name",
      type: "string",
      group: "general",
      description: "Used for the logo in the header, the footer and the browser tab title.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logoImage",
      title: "Logo image",
      type: "image",
      group: "general",
      description: "Optional — leave empty to show the site name as text.",
      options: { hotspot: true },
    }),
    defineField({
      name: "availabilityLabel",
      title: "Availability label",
      type: "string",
      group: "general",
      description: "Shown on the header CTA, e.g. “Open for work”.",
      initialValue: "Open for work",
    }),
    defineField({
      name: "email",
      title: "Email address",
      type: "string",
      group: "general",
      description: "Primary contact email used across the site.",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      group: "general",
      description: "e.g. “Nagpur, IN”.",
    }),
    defineField({
      name: "timezone",
      title: "Timezone",
      type: "string",
      group: "footer",
      description:
        "IANA timezone for the live clock in the footer, e.g. “Asia/Kolkata”, “Europe/Berlin”, “America/New_York”.",
      initialValue: "Asia/Kolkata",
    }),
    defineField({
      name: "socials",
      title: "Social links",
      description: "Used in the “Let's connect” section and the footer.",
      type: "array",
      of: [{ type: "socialLink" }],
      group: "general",
    }),
    defineField({
      name: "footerBigText",
      title: "Footer giant text",
      type: "string",
      group: "footer",
      description: "The huge word at the bottom of the site.",
      initialValue: "LET'S TALK",
    }),
    defineField({
      name: "footerNote",
      title: "Footer note",
      type: "string",
      group: "footer",
      description: "e.g. “Your Name © 2026 · Built with Next.js & Sanity”.",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
