import imageUrlBuilder from "@sanity/image-url";
import type { SanityClient } from "@sanity/client";

/**
 * Minimal shape of a Sanity image value we rely on.
 * `any` is intentional here — Sanity image documents vary across
 * API versions and we only ever read these three keys.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SanityImageLike = Record<string, any> & {
  asset?: { _ref?: string; _id?: string };
};

let builder: ReturnType<typeof imageUrlBuilder> | null = null;

export function getImageBuilder(client: SanityClient) {
  if (!builder) {
    builder = imageUrlBuilder({ projectId: client.config().projectId!, dataset: client.config().dataset! });
  }
  return builder;
}

export function imageSrc(
  image: SanityImageLike | null | undefined,
  builder: ReturnType<typeof imageUrlBuilder>,
  width = 1200,
): string | null {
  if (!image?.asset?._ref && !image?.asset?._id) return null;
  try {
    return builder.image(image).width(width).auto("format").url();
  } catch {
    return null;
  }
}
