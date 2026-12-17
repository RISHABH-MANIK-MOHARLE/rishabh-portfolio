import { defineField, defineType } from "sanity";

/**
 * Icon keys available to pick from in the Studio.
 * The front-end maps every key to an inline SVG (see src/components/ui/icons.tsx).
 */
export const iconOptions = [
  { title: "Sparkle", value: "sparkle" },
  { title: "Bolt", value: "bolt" },
  { title: "Target", value: "target" },
  { title: "Code", value: "code" },
  { title: "Rocket", value: "rocket" },
  { title: "Chart", value: "chart" },
  { title: "Cube", value: "cube" },
  { title: "Layers", value: "layers" },
  { title: "Terminal", value: "terminal" },
  { title: "Globe", value: "globe" },
  { title: "Database", value: "database" },
  { title: "Palette", value: "palette" },
  { title: "Mobile", value: "mobile" },
  { title: "Wand", value: "wand" },
  { title: "Brain", value: "brain" },
  { title: "Shield", value: "shield" },
];

export const iconField = defineField({
  name: "icon",
  title: "Icon",
  type: "string",
  options: {
    list: iconOptions,
    layout: "radio",
  },
  initialValue: "sparkle",
  description: "Pick the icon shown next to this item on the site.",
});

export const socialOptions = [
  { title: "GitHub", value: "github" },
  { title: "LinkedIn", value: "linkedin" },
  { title: "X / Twitter", value: "twitter" },
  { title: "Instagram", value: "instagram" },
  { title: "YouTube", value: "youtube" },
  { title: "Dribbble", value: "dribbble" },
  { title: "Behance", value: "behance" },
  { title: "Medium", value: "medium" },
  { title: "Website (link icon)", value: "website" },
  { title: "Email (link icon)", value: "email" },
];

export const socialLinkType = defineType({
  name: "socialLink",
  title: "Social link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: { list: socialOptions },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "Full URL including https:// (or mailto: for email)",
      validation: (rule) =>
        rule.required().uri({
          allowRelative: false,
          scheme: ["http", "https", "mailto"],
        }),
    }),
    defineField({
      name: "label",
      title: "Custom label",
      type: "string",
      description: "Optional — leave empty to use the platform name.",
    }),
  ],
  preview: {
    select: { platform: "platform", url: "url", label: "label" },
    prepare({ platform, url, label }) {
      const option = socialOptions.find((o) => o.value === platform);
      return {
        title: label || option?.title || platform || "Social link",
        subtitle: url,
      };
    },
  },
});

export const ctaType = defineType({
  name: "cta",
  title: "Call to action",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({
      name: "url",
      title: "URL",
      type: "string",
      description: "External URL (https://…), an email (mailto:…) or an anchor on this page (#projects…).",
    }),
  ],
  preview: {
    select: { label: "label", url: "url" },
    prepare({ label, url }) {
      return { title: label || "CTA", subtitle: url };
    },
  },
});
