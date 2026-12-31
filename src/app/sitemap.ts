import type { MetadataRoute } from "next";

import { getSiteContent, siteUrl } from "@/lib/content";
import { locales } from "@/lib/types";

export const revalidate = 60;

// Sanity image URLs carry query parameters joined with "&", which Next.js
// writes into the sitemap XML unescaped, making the whole file invalid
// ("EntityRef: expecting ';'") and Google reject it. The base image URL
// without parameters is the same image, so strip the query string.
function cleanImageUrl(url: string): string {
  return url.split("?")[0];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getSiteContent();
  const imageByPath = new Map(
    content.works.map((work) => [
      `/works/${work.slug}`,
      [work.image, ...(work.gallery?.map((item) => item.src) ?? [])]
        .filter(Boolean)
        .map(cleanImageUrl),
    ]),
  );
  const paths = [
    "",
    "/works",
    "/about",
    ...content.works.map((work) => `/works/${work.slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority:
        path === ""
          ? locale === "fa"
            ? 1
            : 0.9
          : path === "/works"
            ? 0.9
            : 0.7,
      alternates: {
        languages: {
          fa: `${siteUrl}/fa${path}`,
          en: `${siteUrl}/en${path}`,
          "x-default": `${siteUrl}/fa${path}`,
        },
      },
      images: imageByPath.get(path),
    })),
  );
}
