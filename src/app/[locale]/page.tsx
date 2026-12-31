import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import BidiText from "@/components/BidiText";
import Hero from "@/components/Hero";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import {
  FaqSection,
  SectionHead,
  ServicesSection,
  TestimonialsSection,
} from "@/components/Sections";
import WorksGrid from "@/components/WorksGrid";
import {
  featuredWorks,
  getSiteContent,
  heroImageFor,
  siteUrl,
} from "@/lib/content";
import { dictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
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
  const content = await getSiteContent();
  return pageMetadata({
    locale,
    path: "",
    title: dict.metaTitle,
    description: dict.metaDescription,
    image: heroImageFor(content).src,
  });
}

function personJsonLd(
  locale: Locale,
  content: Awaited<ReturnType<typeof getSiteContent>>,
) {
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
    sameAs: [
      settings.instagramUrl,
      settings.pinterestUrl,
      settings.linkedinUrl,
      settings.xUrl,
    ].filter(Boolean),
    knowsAbout: ["Jewelry design", "Jewelry CAD modeling", ...profile.tools],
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
  const { profile } = content;
  const selected = featuredWorks(content.works);

  return (
    <PageShell locale={locale} dict={dict} content={content}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd(locale, content)),
        }}
      />
      <Hero
        locale={locale}
        profile={profile}
        dict={dict}
        image={heroImageFor(content)}
      />

      <section className="section band-dark" id="works" aria-label={dict.selectedWorks}>
        <div className="wrap">
          <SectionHead
            title={dict.selectedWorks}
            eyebrow={dict.eyebrowSelected}
            count={selected.length}
            countLabel={dict.worksCount}
            locale={locale}
          />
          <WorksGrid locale={locale} works={selected} dict={dict} />
          <div className="section-more">
            <Link className="btn btn-ghost" href={`/${locale}/works`}>
              {dict.allWorks} <span className="arrow-up" aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section about band-sand" aria-label={dict.about}>
        <div className="wrap">
          <SectionHead title={dict.about} eyebrow={dict.eyebrowAbout} />
          <div className="about-strip">
            <figure className="portrait reveal">
              <Image
                src={profile.portrait || heroImageFor(content).src}
                alt={
                  profile.portrait
                    ? profile.portraitAlt[locale]
                    : heroImageFor(content).alt[locale]
                }
                fill
                sizes="(max-width: 900px) 92vw, 480px"
              />
            </figure>
            <Reveal>
              <p className="about-text reveal"><BidiText text={profile.about[locale]} /></p>
              <div className="about-more reveal">
                <Link className="btn btn-ghost" href={`/${locale}/about`}>
                  {dict.moreAbout} <span className="arrow-up" aria-hidden="true">↗</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ServicesSection
        locale={locale}
        dict={dict}
        services={content.services}
        processSteps={profile.processSteps}
      />
      <TestimonialsSection
        locale={locale}
        dict={dict}
        testimonials={content.testimonials}
      />
      <FaqSection locale={locale} dict={dict} faqs={content.faqs} />
    </PageShell>
  );
}
