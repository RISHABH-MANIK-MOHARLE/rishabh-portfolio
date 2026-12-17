import { imageSrc, getImageBuilder, type SanityImageLike } from "@/lib/image";
import { client } from "@/lib/sanity.client";

const builder = getImageBuilder(client);

/**
 * Renders a Sanity image. When the field is empty, renders nothing —
 * there is no bundled placeholder/demo artwork, so a missing image
 * never shows unrelated sample imagery.
 */
export default function CmsImage({
  image,
  alt = "",
  width = 1200,
  className = "",
  loading = "lazy",
}: {
  image?: SanityImageLike | null;
  alt?: string;
  width?: number;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const src = imageSrc(image, builder, width);
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} className={className} loading={loading} width={undefined} height={undefined} />
  );
}
