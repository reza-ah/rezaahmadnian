import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BackToWorks from "@/components/BackToWorks";
import PageShell from "@/components/PageShell";
import WorkGallery from "@/components/WorkGallery";
import { getSiteContent } from "@/lib/content";
import { workLabels } from "@/lib/tags";
import { dictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { isLocale, locales } from "@/lib/types";

export const revalidate = 60;
/** New works published in Sanity get their page without a redeploy. */
export const dynamicParams = true;

export async function generateStaticParams() {
  const content = await getSiteContent();
  return locales.flatMap((locale) =>
    content.works.map((work) => ({ locale, slug: work.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const content = await getSiteContent();
  const work = content.works.find((item) => item.slug === slug);
  if (!work) return {};
  const dict = dictionary[locale];
  return pageMetadata({
    locale,
    path: `/works/${work.slug}`,
    title: `${work.title[locale]} | ${content.profile.name[locale]}`,
    description: work.line[locale] || dict.worksMetaDescription,
    image: work.image,
  });
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = dictionary[locale];
  const content = await getSiteContent();
  const index = content.works.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();
  const work = content.works[index];
  const previous =
    content.works[(index - 1 + content.works.length) % content.works.length];
  const next = content.works[(index + 1) % content.works.length];
  const labels = workLabels(work, locale);

  return (
    <PageShell locale={locale} dict={dict} content={content}>
      <section className="section page-top band-stone" aria-label={work.title[locale]}>
        <div className="wrap">
          <BackToWorks locale={locale} label={dict.backToWorks} />

          <div className="detail-layout">
            <WorkGallery key={work.slug} locale={locale} dict={dict} work={work} />

            <div className="detail-info">
              <p className="detail-meta">
                {[...labels, work.year].filter(Boolean).join(" · ")}
              </p>
              <h1 className="detail-title">{work.title[locale]}</h1>
              {work.line[locale] && (
                <p className="detail-line">{work.line[locale]}</p>
              )}
              <div className="hero-ctas">
                <Link className="btn btn-gold" href={`/${locale}#contact`}>
                  {dict.startProject}
                </Link>
                <Link className="btn btn-ghost" href={`/${locale}/works`}>
                  {dict.allWorks}
                </Link>
              </div>
            </div>
          </div>

          {content.works.length > 2 && previous.id !== next.id && (
            <nav className="detail-pager" aria-label={dict.works}>
              <Link href={`/${locale}/works/${previous.slug}`}>
                <span className="pager-label">{locale === "fa" ? "→" : "←"} {dict.previousWork}</span>
                <span className="pager-title">{previous.title[locale]}</span>
              </Link>
              <Link href={`/${locale}/works/${next.slug}`}>
                <span className="pager-label">{dict.nextWork} {locale === "fa" ? "←" : "→"}</span>
                <span className="pager-title">{next.title[locale]}</span>
              </Link>
            </nav>
          )}
        </div>
      </section>
    </PageShell>
  );
}
