"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemas";

// Every portfolio section maps to exactly ONE document ("singleton").
// The front-end queries them with `*[_type == "<type>"][0]`, so users
// can never create duplicates from the Studio.
export const SINGLETONS: { type: string; title: string }[] = [
  { type: "siteSettings", title: "Site Settings" },
  { type: "hero", title: "Hero" },
  { type: "certificates", title: "Certificates" },
  { type: "projectsSection", title: "Projects" },
  { type: "howIBuild", title: "How I Build" },
  { type: "about", title: "About" },
  { type: "skillsSection", title: "Skills" },
  { type: "faqSection", title: "FAQ" },
  { type: "connect", title: "Let's Connect" },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const structure = (S: any) =>
  S.list()
    .title("Content")
    .items(
      SINGLETONS.map((singleton) =>
        S.listItem()
          .title(singleton.title)
          .id(singleton.type)
          .child(
            S.document()
              .schemaType(singleton.type)
              .documentId(singleton.type)
              .views([S.view.form()]),
          ),
      ),
    );

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "orisa-portfolio",
  title: "Portfolio Studio",
  basePath: "/studio",
  projectId: projectId && projectId !== "your-sanity-project-id" ? projectId : "placeholder",
  dataset,
  plugins: [structureTool({ structure })],
  schema: { types: schemaTypes },
});
