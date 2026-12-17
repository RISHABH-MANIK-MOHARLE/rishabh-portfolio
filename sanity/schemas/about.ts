import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "about",
  title: "About",
  type: "document",
  groups: [
    { name: "heading", title: "Heading" },
    { name: "bio", title: "Bio & Highlights" },
    { name: "quote", title: "Quote" },
    { name: "stats", title: "Stats" },
  ],
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      group: "heading",
      initialValue: "03 — About",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      group: "heading",
      initialValue: "About",
    }),
    defineField({
      name: "image",
      title: "Main image",
      type: "image",
      group: "heading",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "imageCaption",
      title: "Image caption",
      type: "string",
      group: "heading",
      description: "e.g. “Fig. 02 — At work”.",
    }),
    defineField({
      name: "secondaryImage",
      title: "Secondary image",
      type: "image",
      group: "heading",
      description: "Optional smaller image next to the main one.",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
    }),
    defineField({
      name: "bio",
      title: "Bio",
      type: "array",
      group: "bio",
      of: [defineArrayMember({ type: "block" })],
      description: "A few paragraphs about you. Bold and italic are supported.",
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      description: "Short bullet points shown next to the bio.",
      type: "array",
      group: "bio",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "cta",
      title: "Button",
      type: "cta",
      group: "bio",
      description: "e.g. “Download résumé” linking to a PDF.",
    }),
    defineField({
      name: "quoteText",
      title: "Quote text",
      type: "text",
      rows: 3,
      group: "quote",
      description: "Optional recommendation, shown in a card at the bottom.",
    }),
    defineField({ name: "quoteAuthor", title: "Quote author", type: "string", group: "quote" }),
    defineField({ name: "quoteAuthorRole", title: "Author role", type: "string", group: "quote" }),
    defineField({
      name: "quoteAuthorImage",
      title: "Author photo",
      type: "image",
      group: "quote",
      options: { hotspot: true },
    }),
    defineField({
      name: "stats",
      title: "Stats strip",
      description:
        "Optional big numbers scrolling in a dark strip below the About section. Leave empty to hide the strip.",
      type: "array",
      group: "stats",
      of: [
        defineArrayMember({
          type: "object",
          name: "statItem",
          title: "Stat",
          fields: [
            defineField({ name: "value", title: "Value", type: "number", validation: (r) => r.required().min(0) }),
            defineField({ name: "prefix", title: "Prefix", type: "string", description: "e.g. “$”" }),
            defineField({ name: "suffix", title: "Suffix", type: "string", description: "e.g. “+” or “K”" }),
            defineField({ name: "label", title: "Label", type: "string" }),
          ],
          preview: {
            select: { value: "value", prefix: "prefix", suffix: "suffix", label: "label" },
            prepare: ({ value, prefix, suffix, label }) => ({
              title: `${prefix || ""}${value ?? 0}${suffix || ""}`,
              subtitle: label,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "About" }),
  },
});
