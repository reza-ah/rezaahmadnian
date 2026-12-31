import type { MetadataRoute } from "next";

import { getSiteContent, siteUrl } from "@/lib/content";
import { locales } from "@/lib/types";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await getSiteContent();
  const imageByPath = new Map(
    content.works.map((work) => [
      `/works/${work.slug}`,
      [work.image, ...(work.gallery?.map((item) => item.src) ?? [])].filter(
        Boolean,
      ),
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
