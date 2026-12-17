import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "projectsSection",
  title: "Projects",
  type: "document",
  groups: [
    { name: "heading", title: "Heading" },
    { name: "projects", title: "Projects" },
  ],
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      group: "heading",
      description: "Small label above the section heading, e.g. “01 — Selected work”.",
      initialValue: "01 — Selected work",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      group: "heading",
      initialValue: "Things I've built",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
      group: "heading",
      description: "Optional sub-line under the heading.",
    }),
    defineField({
      name: "projects",
      title: "Projects",
      type: "array",
      group: "projects",
      of: [
        defineArrayMember({
          type: "object",
          name: "project",
          title: "Project",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "headline",
              title: "Headline",
              type: "string",
              description: "The result line shown on the image on hover, e.g. “3× qualified leads in 4 months”.",
            }),
            defineField({ name: "description", title: "Description", type: "text", rows: 3 }),
            defineField({
              name: "image",
              title: "Cover image",
              type: "image",
              options: { hotspot: true },
              fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
            }),
            defineField({
              name: "tags",
              title: "Tags",
              description: "Shown as a pill on the image, e.g. “AI”, “Web”.",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({ name: "liveUrl", title: "Live URL", type: "url" }),
            defineField({ name: "sourceUrl", title: "Source / repo URL", type: "url" }),
            defineField({
              name: "featured",
              title: "Featured",
              type: "boolean",
              description: "Adds a “Featured” badge to the card.",
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: "title", headline: "headline", media: "image" },
            prepare: ({ title, headline, media }) => ({
              title: title || "Project",
              subtitle: headline,
              media,
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Projects" }),
  },
});
