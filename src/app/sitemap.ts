import type { MetadataRoute } from "next";

import { getSiteContent, siteUrl } from "@/lib/content";
import { locales } from "@/lib/types";

export const revalidate = 60;

/**
 * Next.js writes image URLs into the sitemap XML unescaped, so a
 * Sanity image URL containing "&" makes the whole sitemap invalid
 * XML (Google: parsing error). Strip query strings from image URLs.
 */
function cleanImageUrl(url: string): string {
  return url.split("?")[0];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getSiteContent();
  const imageByPath = new Map<string, string[]>([
    ...content.works.map(
      (work) =>
        [
          `/works/${work.slug}`,
          [work.image, ...(work.gallery?.map((item) => item.src) ?? [])]
            .filter(Boolean)
            .map(cleanImageUrl),
        ] as [string, string[]],
    ),
    ...content.articles
      .filter((article) => article.coverImage)
      .map(
        (article) =>
          [
            `/journal/${article.slug}`,
            [cleanImageUrl(article.coverImage)],
          ] as [string, string[]],
      ),
  ]);
  const articleDateByPath = new Map(
    content.articles.map((article) => [
      `/journal/${article.slug}`,
      new Date(article.publishedAt),
    ]),
  );
  const paths = [
    "",
    "/works",
    "/journal",
    "/about",
    ...content.works.map((work) => `/works/${work.slug}`),
    ...content.articles.map((article) => `/journal/${article.slug}`),
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified: articleDateByPath.get(path) ?? new Date(),
      changeFrequency: "monthly" as const,
      priority:
        path === ""
          ? locale === "fa"
            ? 1
            : 0.9
          : path === "/works" || path === "/journal"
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
