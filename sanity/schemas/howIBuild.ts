import { defineArrayMember, defineField, defineType } from "sanity";
import { iconField } from "./objects/shared";

export default defineType({
  name: "howIBuild",
  title: "How I Build",
  type: "document",
  groups: [
    { name: "heading", title: "Heading" },
    { name: "steps", title: "Steps" },
    { name: "ticker", title: "Tools ticker" },
  ],
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      group: "heading",
      initialValue: "02 — Method",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      group: "heading",
      initialValue: "Learn by shipping",
    }),
    defineField({
      name: "intro",
      title: "Intro",
      type: "text",
      rows: 3,
      group: "heading",
      description: "Optional paragraph next to the heading.",
    }),
    defineField({
      name: "processNote",
      title: "Process note",
      type: "string",
      group: "steps",
      description: "Small caption above the step cards, e.g. “[ Step-by-step process ]”.",
      initialValue: "[ Step-by-step process ]",
    }),
    defineField({
      name: "steps",
      title: "Steps",
      description: "Cards that stack while scrolling. The number (01, 02, …) is generated automatically.",
      type: "array",
      group: "steps",
      of: [
        defineArrayMember({
          type: "object",
          name: "step",
          title: "Step",
          fields: [
            iconField,
            defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
          ],
          preview: {
            select: { title: "title", icon: "icon" },
            prepare: ({ title, icon }) => ({ title: title || "Step", subtitle: `Icon: ${icon || "sparkle"}` }),
          },
        }),
      ],
    }),
    defineField({
      name: "tickerItems",
      title: "Tools ticker",
      description: "Tools & technologies scrolling in the dark strip below the steps, e.g. “TypeScript”, “Node.js”.",
      type: "array",
      group: "ticker",
      of: [defineArrayMember({ type: "string" })],
    }),
  ],
  preview: {
    prepare: () => ({ title: "How I Build" }),
  },
});
