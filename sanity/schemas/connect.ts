import { defineField, defineType } from "sanity";

export default defineType({
  name: "connect",
  title: "Let's Connect",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      initialValue: "06 — Contact",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "Let's talk.",
    }),
    defineField({
      name: "intro",
      title: "Intro",
      type: "text",
      rows: 3,
      description: "One or two sentences inviting people to reach out.",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      description: "Shown big with a copy button. Leave empty to reuse the email from Site Settings.",
    }),
    defineField({
      name: "cta",
      title: "Button",
      type: "cta",
      description: "Optional secondary button, e.g. “Book a call”.",
    }),
    defineField({
      name: "statusLine",
      title: "Status line",
      type: "string",
      description: "e.g. “Currently — building something new”.",
    }),
    defineField({
      name: "showSocials",
      title: "Show social links",
      type: "boolean",
      description: "Shows the social links from Site Settings as cards.",
      initialValue: true,
    }),
    defineField({
      name: "backgroundImage",
      title: "Background image",
      type: "image",
      description: "Optional — leave empty for the default dark grid.",
      options: { hotspot: true },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Let's Connect" }),
  },
});
