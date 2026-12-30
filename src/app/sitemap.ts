import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/content";
import { locales } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: locale === "fa" ? 1 : 0.9,
    alternates: {
      languages: {
        fa: `${siteUrl}/fa`,
        en: `${siteUrl}/en`,
      },
    },
  }));
}
