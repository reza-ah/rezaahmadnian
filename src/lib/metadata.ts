import type { Metadata } from "next";

import { siteUrl } from "./content";
import type { Locale } from "./types";

/**
 * Per-page metadata with canonical + hreflang alternates.
 * `path` is the locale-less path, e.g. "" (home), "/works", "/works/eagle-ring".
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
  publishedTime,
  keywords,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
}): Metadata {
  const ogImage = image || "/images/og.png";
  return {
    title,
    description,
    keywords:
      keywords && keywords.length > 0
        ? keywords
        : locale === "fa"
        ? ["رضا احمدنیان","طراح جواهرات","مدل‌سازی سه‌بعدی جواهرات","طراحی انگشتر سفارشی","خدمات CAD جواهرات"]
        : ["Reza Ahmadnian","jewelry designer","3D jewelry modeling","custom ring design","jewelry CAD services"],
    authors: [{ name: "Reza Ahmadnian", url: siteUrl }],
    creator: "Reza Ahmadnian",
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        fa: `/fa${path}`,
        en: `/en${path}`,
        "x-default": `/fa${path}`,
      },
    },
    openGraph: {
      type,
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: locale === "fa" ? ["en_US"] : ["fa_IR"],
      url: `${siteUrl}/${locale}${path}`,
      siteName: "Reza Ahmadnian",
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      ...(type === "article"
        ? { publishedTime, authors: ["Reza Ahmadnian"] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}
