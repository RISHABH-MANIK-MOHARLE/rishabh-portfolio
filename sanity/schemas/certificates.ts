import { defineArrayMember, defineField, defineType } from "sanity";

export default defineType({
  name: "certificates",
  title: "Certificates",
  type: "document",
  fields: [
    defineField({
      name: "sectionLabel",
      title: "Section label",
      type: "string",
      description: "Small label above the strip, e.g. “Certificates / Proof of work”.",
      initialValue: "Certificates — proof of work",
    }),
    defineField({
      name: "items",
      title: "Certificates",
      description: "Add as many as you like — they scroll in an endless strip on the site.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "certificateItem",
          title: "Certificate",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (r) => r.required(),
              description: "e.g. “AWS Solutions Architect — Associate”.",
            }),
            defineField({
              name: "issuer",
              title: "Issuer",
              type: "string",
              description: "e.g. “Amazon Web Services”.",
            }),
            defineField({
              name: "year",
              title: "Year",
              type: "string",
              description: "e.g. “2025”.",
            }),
            defineField({
              name: "credentialUrl",
              title: "Credential URL",
              type: "url",
              description: "Optional link to the verified credential.",
            }),
          ],
          preview: {
            select: { title: "title", issuer: "issuer", year: "year" },
            prepare: ({ title, issuer, year }) => ({
              title: title || "Certificate",
              subtitle: [issuer, year].filter(Boolean).join(" · "),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Certificates" }),
  },
});
