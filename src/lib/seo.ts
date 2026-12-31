import { siteUrl } from "./content";
import type { Article, Locale, SiteContent } from "./types";

/** Structured data graph: Person + WebSite + ProfessionalService + FAQPage. */
export function siteJsonLd(locale: Locale, content: SiteContent) {
  const { profile, settings, services, faqs } = content;
  const personId = `${siteUrl}/#person`;
  const sameAs = [
    settings.instagramUrl,
    settings.pinterestUrl,
    settings.linkedinUrl,
    settings.xUrl,
  ].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name[locale],
        alternateName: locale === "fa" ? profile.name.en : profile.name.fa,
        jobTitle:
          locale === "fa"
            ? "طراح جواهرات و مدل‌ساز سه‌بعدی"
            : "Jewelry Designer and 3D Jewelry Modeler",
        description: profile.aboutLong[locale] || profile.about[locale],
        url: `${siteUrl}/${locale}`,
        email: settings.email,
        image: profile.portrait || undefined,
        sameAs,
        knowsAbout: [
          "Jewelry design",
          "3D jewelry modeling",
          "Jewelry CAD",
          "Custom ring design",
          "طراحی جواهرات",
          "مدل‌سازی سه‌بعدی جواهرات",
          ...profile.tools,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Reza Ahmadnian",
        alternateName: "رضا احمدنیان",
        inLanguage: ["fa-IR", "en"],
        author: { "@id": personId },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name:
          locale === "fa"
            ? "خدمات طراحی و مدل‌سازی سه‌بعدی جواهرات رضا احمدنیان"
            : "Reza Ahmadnian Jewelry Design and 3D Modeling Services",
        url: `${siteUrl}/${locale}`,
        email: settings.email,
        founder: { "@id": personId },
        provider: { "@id": personId },
        areaServed: "Worldwide",
        serviceType: [
          locale === "fa" ? "طراحی جواهرات" : "Jewelry design",
          locale === "fa" ? "مدل‌سازی سه‌بعدی جواهرات" : "3D jewelry modeling",
          locale === "fa" ? "مشاوره طراحی جواهرات" : "Jewelry design consultation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: locale === "fa" ? "خدمات" : "Services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title[locale],
              description: service.description[locale],
              provider: { "@id": personId },
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/${locale}/#faq`,
        inLanguage: locale === "fa" ? "fa-IR" : "en",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question[locale],
          acceptedAnswer: { "@type": "Answer", text: faq.answer[locale] },
        })),
      },
    ],
  };
}

/** Structured data for one journal article: Article + FAQPage. */
export function articleJsonLd(locale: Locale, article: Article, content: SiteContent) {
  const url = `${siteUrl}/${locale}/journal/${article.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: article.title[locale],
      description: article.seoDescription[locale] || article.excerpt[locale],
      inLanguage: locale === "fa" ? "fa-IR" : "en",
      datePublished: article.publishedAt,
      mainEntityOfPage: url,
      image: article.coverImage || undefined,
      keywords: article.keywords.join(", ") || undefined,
      author: {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: content.profile.name[locale],
        url: `${siteUrl}/${locale}/about`,
      },
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ];
  if (article.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: locale === "fa" ? "fa-IR" : "en",
      mainEntity: article.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question[locale],
        acceptedAnswer: { "@type": "Answer", text: faq.answer[locale] },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
