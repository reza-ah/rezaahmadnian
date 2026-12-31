import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import BidiText from "@/components/BidiText";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { ServicesSection } from "@/components/Sections";
import { getSiteContent, heroImageFor } from "@/lib/content";
import { dictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { isLocale } from "@/lib/types";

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
    path: "/about",
    title: dict.aboutMetaTitle,
    description: dict.aboutMetaDescription,
    image: content.profile.portrait || undefined,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = dictionary[locale];
  const content = await getSiteContent();
  const { profile } = content;
  const paragraphs = (profile.aboutLong[locale] || profile.about[locale])
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <PageShell locale={locale} dict={dict} content={content}>
      <section className="section page-top band-stone" aria-label={dict.aboutMe}>
        <div className="wrap">
          <p className="section-eyebrow" aria-hidden="true">
            {dict.aboutMe}
          </p>
          <div className="about-mobile-head" aria-hidden="true">
            <p className="hero-role">{profile.role[locale]}</p>
            <p className="page-name">{profile.name[locale]}</p>
          </div>
          <div className="about-layout">
            <figure className="portrait">
              <Image
                src={profile.portrait || heroImageFor(content).src}
                alt={
                  profile.portrait
                    ? profile.portraitAlt[locale]
                    : heroImageFor(content).alt[locale]
                }
                fill
                priority
                sizes="(max-width: 860px) 92vw, 520px"
              />
            </figure>
            <Reveal>
              <p className="hero-role">{profile.role[locale]}</p>
              <h1 className="page-name">{profile.name[locale]}</h1>
              {paragraphs.map((paragraph, index) => (
                <p key={index} className="about-paragraph reveal">
                  <BidiText text={paragraph} />
                </p>
              ))}
              <div className="about-tools reveal">
                <span className="about-tools-label">{dict.tools}</span>
                <span className="hero-tools" dir="ltr">
                  {profile.tools.map((tool) => (
                    <span key={tool}>
                      <bdi dir="ltr">{tool}</bdi>
                    </span>
                  ))}
                </span>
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
    </PageShell>
  );
}
