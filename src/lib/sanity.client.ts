import { createClient, groq } from "next-sanity";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

/**
 * True when a real Sanity project id has been provided. When this is
 * false the site skips fetching entirely and renders empty sections
 * (components hide themselves when they have no content), so the
 * site still builds — even before Sanity is wired up.
 */
export const isSanityConfigured =
  Boolean(projectId) && projectId !== "your-sanity-project-id" && /^[a-z0-9-]+$/i.test(projectId);

export const client = createClient({
  projectId: projectId || "placeholder",
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
  resultSourceMap: false,
  // Server-side fetches (RSC) are not subject to CORS; only the
  // embedded Studio (browser) needs CORS origins in sanity.io/manage.
});

export { groq };
