import { client, isSanityConfigured } from "./sanity.client";

/**
 * Fetch a published Sanity document, returning null when:
 *   • the Sanity env variables are not configured yet, or
 *   • the fetch fails (network hiccup, wrong project id, …), or
 *   • the document has not been created / published yet.
 *
 * There is intentionally NO built-in demo content: missing documents
 * render as empty sections (components hide themselves when their
 * data is empty), so the site never shows another person's content.
 * This also keeps `next build` from failing on a fresh clone.
 */
export async function sanityFetch<T>(query: string): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    // next.revalidate aligns the Next.js data cache with the page's
    // 60s ISR window, instead of inheriting Sanity CDN's longer
    // cache headers (which made published edits appear stale).
    const result = await client.fetch<T>(query, {}, { next: { revalidate: 60 } });
    return result ?? null;
  } catch (error) {
    console.warn(
      "[sanity] fetch failed — rendering empty sections. " +
        "Check NEXT_PUBLIC_SANITY_PROJECT_ID / DATASET and your dataset's published documents.",
      error instanceof Error ? error.message : error,
    );
    return null;
  }
}
