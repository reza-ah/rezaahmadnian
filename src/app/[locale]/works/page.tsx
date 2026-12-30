import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PageShell from "@/components/PageShell";
import WorksExplorer from "@/components/WorksExplorer";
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
    path: "/works",
    title: dict.worksMetaTitle,
    description: dict.worksMetaDescription,
    image: content.works[0]?.image,
  });
}

export default async function WorksPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tag?: string }>;
}) {
  const { locale } = await params;
  const { tag } = await searchParams;
  if (!isLocale(locale)) notFound();
  const dict = dictionary[locale];
  const content = await getSiteContent();

  return (
    <PageShell locale={locale} dict={dict} content={content}>
      <section className="section page-top band-stone" aria-label={dict.allWorks}>
        <div className="wrap">
          <WorksExplorer
            locale={locale}
            works={content.works}
            dict={dict}
            initialTags={(tag ?? "").split(",").filter(Boolean)}
          />
        </div>
      </section>
    </PageShell>
  );
}
