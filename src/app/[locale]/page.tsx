import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import TopBar from "@/components/TopBar";
import WorksGrid from "@/components/WorksGrid";
import { getSiteContent, siteUrl } from "@/lib/content";
import { dictionary } from "@/lib/dictionary";
import { isLocale, type Locale } from "@/lib/types";

/** Refresh Sanity content at most once a minute (ISR), so newly
 * published works appear quickly without a redeploy. */
export const revalidate = 60;
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = dictionary[locale];

  return {
    title: dict.metaTitle,
    description: dict.metaDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fa: "/fa",
        en: "/en",
        "x-default": "/fa",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: locale === "fa" ? ["en_US"] : ["fa_IR"],
      url: `${siteUrl}/${locale}`,
      siteName: "Reza Ahmadnian",
      title: dict.metaTitle,
      description: dict.metaDescription,
      images: [
        {
          url: "/images/og.png",
          width: 1200,
          height: 630,
          alt: dict.metaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.metaTitle,
      description: dict.metaDescription,
      images: ["/images/og.png"],
    },
    robots: { index: true, follow: true },
  };
}

function personJsonLd(locale: Locale, content: Awaited<ReturnType<typeof getSiteContent>>) {
  const { profile, settings } = content;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name[locale],
    alternateName: locale === "fa" ? profile.name.en : profile.name.fa,
    jobTitle: profile.role[locale],
    description: profile.about[locale],
    url: `${siteUrl}/${locale}`,
    email: settings.email,
    sameAs: [settings.instagramUrl, settings.studioUrl],
    knowsAbout: [
      "Jewelry design",
      "Jewelry CAD modeling",
      ...profile.tools,
    ],
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = dictionary[locale];
  const content = await getSiteContent();
  const { profile, works, settings } = content;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd(locale, content)),
        }}
      />
      <TopBar locale={locale} name={profile.name[locale]} />
      <main>
        <Hero locale={locale} profile={profile} dict={dict} />

        <section className="section" id="works" aria-label={dict.selectedWorks}>
          <div className="wrap">
            <div className="section-head">
              <h2 className="section-title">{dict.selectedWorks}</h2>
              <span className="section-count">
                {String(works.length).padStart(2, "0")}
              </span>
            </div>
            <WorksGrid locale={locale} works={works} dict={dict} />
          </div>
        </section>

        <section className="section about" id="about" aria-label={dict.about}>
          <div className="wrap">
            <div className="section-head">
              <h2 className="section-title">{dict.about}</h2>
            </div>
            <p className="about-text">{profile.about[locale]}</p>
          </div>
        </section>
      </main>
      <Footer
        locale={locale}
        profile={profile}
        settings={settings}
        dict={dict}
      />
    </>
  );
}
