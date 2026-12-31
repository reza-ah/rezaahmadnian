import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatArticleDate } from "@/components/ArticleBody";
import PageShell from "@/components/PageShell";
import { getSiteContent } from "@/lib/content";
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
    path: "/journal",
    title: dict.journalMetaTitle,
    description: dict.journalMetaDescription,
    image: content.articles.find((article) => article.coverImage)?.coverImage,
  });
}

export default async function JournalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = dictionary[locale];
  const content = await getSiteContent();

  return (
    <PageShell locale={locale} dict={dict} content={content}>
      <section className="section page-top band-stone" aria-label={dict.journal}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="section-eyebrow">{dict.eyebrowJournal}</p>
              <h1 className="section-title">{dict.journal}</h1>
              <p className="journal-intro">{dict.journalIntro}</p>
            </div>
          </div>

          {content.articles.length === 0 ? (
            <p className="empty-note">{dict.noArticles}</p>
          ) : (
            <div className="journal-list">
              {content.articles.map((article) => (
                <article key={article.id} className="journal-card">
                  {article.coverImage && (
                    <Link
                      href={`/${locale}/journal/${article.slug}`}
                      className="journal-card-media"
                      aria-hidden="true"
                      tabIndex={-1}
                    >
                      <Image
                        src={article.coverImage}
                        alt={article.coverAlt[locale]}
                        width={1200}
                        height={800}
                        sizes="(max-width: 860px) 100vw, 50vw"
                      />
                    </Link>
                  )}
                  <div className="journal-card-text">
                    <p className="journal-date">
                      <time dateTime={article.publishedAt}>
                        {formatArticleDate(article.publishedAt, locale)}
                      </time>
                    </p>
                    <h2 className="journal-card-title">
                      <Link href={`/${locale}/journal/${article.slug}`}>
                        {article.title[locale]}
                      </Link>
                    </h2>
                    {article.excerpt[locale] && (
                      <p className="journal-excerpt">{article.excerpt[locale]}</p>
                    )}
                    <Link
                      href={`/${locale}/journal/${article.slug}`}
                      className="journal-read"
                    >
                      {dict.readArticle} {locale === "fa" ? "←" : "→"}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
