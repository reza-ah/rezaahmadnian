import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import ArticleBody, { formatArticleDate } from "@/components/ArticleBody";
import PageShell from "@/components/PageShell";
import { getSiteContent } from "@/lib/content";
import { dictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { articleJsonLd } from "@/lib/seo";
import { isLocale, locales } from "@/lib/types";

export const revalidate = 60;
/** New articles published in Sanity get their page without a redeploy. */
export const dynamicParams = true;

export async function generateStaticParams() {
  const content = await getSiteContent();
  return locales.flatMap((locale) =>
    content.articles.map((article) => ({ locale, slug: article.slug })),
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
  const article = content.articles.find((item) => item.slug === slug);
  if (!article) return {};
  return pageMetadata({
    locale,
    path: `/journal/${article.slug}`,
    title:
      article.seoTitle[locale] ||
      `${article.title[locale]} | ${content.profile.name[locale]}`,
    description: article.seoDescription[locale] || article.excerpt[locale],
    image: article.coverImage || undefined,
    type: "article",
    publishedTime: article.publishedAt,
    keywords: article.keywords,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = dictionary[locale];
  const content = await getSiteContent();
  const article = content.articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <PageShell locale={locale} dict={dict} content={content}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd(locale, article, content)),
        }}
      />
      <section className="section page-top band-stone" aria-label={article.title[locale]}>
        <div className="wrap">
          <article className="article">
            <Link href={`/${locale}/journal`} className="article-back">
              {locale === "fa" ? "→" : "←"} {dict.backToJournal}
            </Link>
            <p className="section-eyebrow">{dict.eyebrowJournal}</p>
            <h1 className="article-title">{article.title[locale]}</h1>
            <p className="article-meta">
              <Link href={`/${locale}/about`} className="article-author">
                {content.profile.name[locale]}
              </Link>
              <span aria-hidden="true"> · </span>
              <time dateTime={article.publishedAt}>
                {formatArticleDate(article.publishedAt, locale)}
              </time>
            </p>
            {article.coverImage && (
              <div className="article-cover">
                <Image
                  src={article.coverImage}
                  alt={article.coverAlt[locale]}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 860px) 100vw, 760px"
                  priority
                />
              </div>
            )}

            <ArticleBody text={article.body[locale]} locale={locale} />

            {article.faqs.length > 0 && (
              <div className="article-faq">
                <h2 className="article-heading">{dict.faq}</h2>
                <div className="faq-list">
                  {article.faqs.map((faq, index) => (
                    <details key={index} className="faq-item">
                      <summary>
                        <span className="faq-question">{faq.question[locale]}</span>
                      </summary>
                      <p>{faq.answer[locale]}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <div className="hero-ctas article-ctas">
              <Link className="btn btn-gold" href={`/${locale}#contact`}>
                {dict.startProject}
              </Link>
              <Link className="btn btn-ghost" href={`/${locale}/works`}>
                {dict.viewWorks}
              </Link>
            </div>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
