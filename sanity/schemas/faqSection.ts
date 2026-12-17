import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "faqSection",
  title: "FAQ",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      initialValue: "05 — FAQ",
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      initialValue: "Questions, answered",
    }),
    defineField({
      name: "items",
      title: "Questions",
      description: "Numbered Q.01, Q.02 … automatically on the site.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          title: "Question",
          fields: [
            defineField({ name: "question", title: "Question", type: "string", validation: (r) => r.required() }),
            defineField({ name: "answer", title: "Answer", type: "text", rows: 4 }),
          ],
          preview: {
            select: { question: "question" },
            prepare: ({ question }) => ({ title: question || "Question" }),
          },
        }),
      ],
    }),
    defineField({
      name: "footnote",
      title: "Footnote",
      type: "string",
      description: "Closing line under the accordion, e.g. “Still curious? Drop me an email.”.",
    }),
  ],
  preview: {
    prepare: () => ({ title: "FAQ" }),
  },
});
