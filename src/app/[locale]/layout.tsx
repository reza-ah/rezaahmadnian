import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Vazirmatn } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { siteUrl } from "@/lib/content";
import { isLocale, locales } from "@/lib/types";

import "../globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-vazir",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    other: { "p:domain_verify": "5b3fbbc7dc7b65fd0745728decd33995" },
  },
  icons: {
    icon: [{ url: "/icon.png", sizes: "512x512", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a09",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      // Tells Next the CSS smooth scrolling is intentional, so it
      // disables it during route changes; without this, navigating
      // smooth-scrolls through the new page's segments and lands at
      // the footer instead of the top.
      data-scroll-behavior="smooth"
      lang={locale}
      dir={locale === "fa" ? "rtl" : "ltr"}
      className={`${vazirmatn.variable} ${cormorant.variable} ${jost.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
