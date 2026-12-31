import { siteUrl } from "./content";
import type { Locale, SiteContent } from "./types";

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
