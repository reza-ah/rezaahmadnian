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

export function urlForImage(source: SanityImageSource): string | null {
  const sanityClient = getSanityClient();
  if (!sanityClient || !source) return null;
  try {
    return imageUrlBuilder(sanityClient)
      .image(source)
      .width(1600)
      .auto("format")
      .url();
  } catch {
    return null;
  }
}
