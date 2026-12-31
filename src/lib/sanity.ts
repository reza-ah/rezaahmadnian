import { createClient, type SanityClient } from "@sanity/client";
import imageUrlBuilder, {
  type SanityImageSource,
} from "@sanity/image-url";

export const sanityProjectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "";
export const sanityDataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "production";
export const sanityApiVersion = "2026-01-01";

export const isSanityConfigured = sanityProjectId.length > 0;

let client: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured) return null;
  if (!client) {
    client = createClient({
      projectId: sanityProjectId,
      dataset: sanityDataset,
      apiVersion: sanityApiVersion,
      // Fresh reads (no API CDN cache) so newly published content
      // is picked up on the next ISR regeneration; traffic is low.
      useCdn: false,
      perspective: "published",
    });
  }
  return client;
}

/**
 * Build a Sanity image URL. When width+height are given, the crop and
 * hotspot set in the Studio are honored (fit=crop around the hotspot).
 */
export function urlForImage(
  source: SanityImageSource,
  size?: { width: number; height?: number; ignoreCrop?: boolean },
): string | null {
  const sanityClient = getSanityClient();
  if (!sanityClient || !source) return null;
  try {
    let builder = imageUrlBuilder(sanityClient)
      .image(source)
      .width(size?.width ?? 1600)
      .auto("format");
    // Works/hero: never let a Studio crop cut the piece itself.
    if (size?.ignoreCrop) builder = builder.ignoreImageParams();
    if (size?.height) {
      builder = builder.height(size.height).fit("crop");
    }
    return builder.url();
  } catch {
    return null;
  }
}
