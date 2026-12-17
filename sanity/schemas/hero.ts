import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "hero",
  title: "Hero",
  type: "document",
  groups: [
    { name: "content", title: "Content" },
    { name: "image", title: "Image & Stat" },
    { name: "actions", title: "Buttons & Tags" },
  ],
  fields: [
    defineField({
      name: "badgeText",
      title: "Badge",
      type: "string",
      group: "content",
      description: "Small label above the name, e.g. “Full-stack Developer”.",
    }),
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "roleLine",
      title: "Role line",
      type: "string",
      group: "content",
      description: "One-liner under the big heading, e.g. “Full-stack Developer · AI Enthusiast · Builder”.",
    }),
    defineField({
      name: "headingLines",
      title: "Heading lines",
      description: "The big heading. Each entry is one line — tick “Highlight” to paint a line in the accent color.",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "object",
          name: "headingLine",
          title: "Line",
          fields: [
            defineField({ name: "text", title: "Text", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "highlight",
              title: "Highlight in accent color",
              type: "boolean",
              initialValue: false,
            }),
          ],
          preview: {
            select: { text: "text", highlight: "highlight" },
            prepare({ text, highlight }) {
              return { title: text, subtitle: highlight ? "Highlighted" : undefined };
            },
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "intro",
      title: "Intro paragraph",
      type: "text",
      group: "content",
      rows: 3,
      description: "Two or three sentences about who you are and what you do.",
    }),
    defineField({
      name: "image",
      title: "Your photo",
      type: "image",
      group: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt text", type: "string" }),
      ],
    }),
    defineField({
      name: "imageCaption",
      title: "Image caption",
      type: "string",
      group: "image",
      description: "Small caption under the photo, e.g. “Fig. 01 — That's me”.",
    }),
    defineField({
      name: "stat",
      title: "Stat on photo card",
      type: "object",
      group: "image",
      fields: [
        defineField({ name: "value", title: "Value", type: "number", validation: (r) => r.min(0) }),
        defineField({ name: "suffix", title: "Suffix", type: "string", description: "e.g. “+” or “K+”" }),
        defineField({ name: "label", title: "Label", type: "string", description: "e.g. “Happy clients”" }),
      ],
    }),
    defineField({
      name: "primaryCta",
      title: "Primary button",
      type: "cta",
      group: "actions",
      initialValue: { label: "View projects", url: "#projects" },
    }),
    defineField({
      name: "secondaryCta",
      title: "Secondary link",
      type: "cta",
      group: "actions",
      description: "Text link next to the primary button.",
      initialValue: { label: "About me", url: "#about" },
    }),
    defineField({
      name: "tags",
      title: "Tags row",
      type: "array",
      group: "actions",
      of: [defineArrayMember({ type: "string" })],
      description: "Shown in brackets at the bottom of the hero, e.g. “Conversion-focused”.",
    }),
  ],
  preview: {
    select: { name: "name" },
    prepare: ({ name }) => ({ title: "Hero", subtitle: name }),
  },
});
