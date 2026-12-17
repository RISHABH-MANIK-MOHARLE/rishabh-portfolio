import { defineArrayMember, defineField, defineType } from "sanity";
import { iconField } from "./objects/shared";

export default defineType({
  name: "skillsSection",
  title: "Skills",
  type: "document",
  groups: [
    { name: "heading", title: "Heading" },
    { name: "categories", title: "Categories" },
  ],
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      group: "heading",
      initialValue: "04 — What I work with",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      group: "heading",
      initialValue: "What I work with",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
      group: "heading",
    }),
    defineField({
      name: "specNote",
      title: "Spec note",
      type: "string",
      group: "heading",
      description: "Small note in the corner of the section, e.g. “Spec sheet · rev. 2026.12”.",
      initialValue: "Spec sheet · rev. 2026.12",
    }),
    defineField({
      name: "categories",
      title: "Skill categories",
      type: "array",
      group: "categories",
      of: [
        defineArrayMember({
          type: "object",
          name: "skillCategory",
          title: "Category",
          fields: [
            iconField,
            defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }),
            defineField({
              name: "skills",
              title: "Skills",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
              description: "List of tools / technologies in this category.",
            }),
          ],
          preview: {
            select: { title: "title", skills: "skills" },
            prepare: ({ title, skills }) => ({
              title: title || "Category",
              subtitle: (skills || []).slice(0, 5).join(" · "),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Skills" }),
  },
});
