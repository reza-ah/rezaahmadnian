import {
  defaultArticles,
  defaultFaqs,
  defaultProcess,
  defaultServices,
} from "./defaults";
import {
  placeholderHeroImage,
  placeholderProfile,
  placeholderSettings,
  placeholderWorks,
} from "./placeholder";
import { getSanityClient, urlForImage } from "./sanity";
import { isKnownTag, tagLabel } from "./tags";
import type {
  Article,
  Faq,
  LocalizedString,
  Profile,
  Service,
  SiteContent,
  SiteSettings,
  Testimonial,
  Work,
  WorkImage,
} from "./types";

/**
 * Content layer.
 * When Sanity is configured, real content is read from Sanity.
 * Profile/settings fields fall back to sensible defaults so a
 * half-filled Studio never breaks the page — but WORKS never inherit
 * placeholder text: an empty description/category stays empty.
 * Placeholder works appear only when Sanity is unconfigured, empty,
 * or unreachable.
 */

const CONTENT_QUERY = /* groq */ `{
  "profile": *[_type == "profile"][0]{
    name, role, heroLine, about, aboutLong, tools, processSteps,
    "heroImage": heroImage{..., "lqip": asset->metadata.lqip, "dimensions": asset->metadata.dimensions},
    portrait
  },
  "works": *[_type == "project"] | order(order asc, _createdAt asc){
    _id, title, "slug": slug.current, line, tags, category, year,
    "image": image{..., "lqip": asset->metadata.lqip, "dimensions": asset->metadata.dimensions},
    "gallery": gallery[]{..., "lqip": asset->metadata.lqip, "dimensions": asset->metadata.dimensions},
    featured, featuredOrder, order
  },
  "settings": *[_type == "siteSettings"][0]{
    email, instagramUrl, whatsappUrl, telegramUrl, pinterestUrl, linkedinUrl, xUrl
  },
  "services": *[_type == "service"] | order(order asc, _createdAt asc){
    _id, title, description
  },
  "testimonials": *[_type == "testimonial"] | order(order asc, _createdAt asc){
    _id, quote, author, role
  },
  "faqs": *[_type == "faq"] | order(order asc, _createdAt asc){
    _id, question, answer
  },
  "articles": *[_type == "article" && defined(slug.current)] | order(publishedAt desc, _createdAt desc){
    _id, title, "slug": slug.current, excerpt, body,
    "coverImage": coverImage{..., "lqip": asset->metadata.lqip, "dimensions": asset->metadata.dimensions},
    publishedAt, seoTitle, seoDescription, keywords,
    "faqs": faqs[]{question, answer}
  }
}`;

interface SanityLocalized {
  fa?: string;
  en?: string;
}

interface SanityImage {
  asset?: unknown;
  alt?: SanityLocalized;
  lqip?: string;
  dimensions?: { width?: number; height?: number };
}

interface SanityContentResult {
  profile?: {
    name?: SanityLocalized;
    role?: SanityLocalized;
    heroLine?: SanityLocalized;
    about?: SanityLocalized;
    aboutLong?: SanityLocalized;
    tools?: string[];
    processSteps?: SanityLocalized[];
    heroImage?: SanityImage;
    portrait?: SanityImage;
  } | null;
  works?: Array<{
    _id: string;
    title?: SanityLocalized;
    slug?: string;
    line?: SanityLocalized;
    tags?: string[];
    category?: SanityLocalized;
    year?: string;
    image?: SanityImage;
    gallery?: SanityImage[];
    featured?: boolean;
    featuredOrder?: number;
    order?: number;
  }> | null;
  settings?: {
    email?: string;
    instagramUrl?: string;
    whatsappUrl?: string;
    telegramUrl?: string;
    pinterestUrl?: string;
    linkedinUrl?: string;
    xUrl?: string;
  } | null;
  services?: Array<{
    _id: string;
    title?: SanityLocalized;
    description?: SanityLocalized;
  }> | null;
  testimonials?: Array<{
    _id: string;
    quote?: SanityLocalized;
    author?: string;
    role?: SanityLocalized;
  }> | null;
  faqs?: Array<{
    _id: string;
    question?: SanityLocalized;
    answer?: SanityLocalized;
  }> | null;
  articles?: Array<{
    _id: string;
    title?: SanityLocalized;
    slug?: string;
    excerpt?: SanityLocalized;
    body?: SanityLocalized;
    coverImage?: SanityImage;
    publishedAt?: string;
    seoTitle?: SanityLocalized;
    seoDescription?: SanityLocalized;
    keywords?: string[];
    faqs?: Array<{ question?: SanityLocalized; answer?: SanityLocalized }>;
  }> | null;
}

/** Merge over a fallback (profile/settings only — never works). */
function mergeLocalized(
  fallback: LocalizedString,
  value?: SanityLocalized | null,
): LocalizedString {
  if (!value) return fallback;
  return {
    fa: value.fa?.trim() || fallback.fa,
    en: value.en?.trim() || fallback.en,
  };
}

/** Exactly what the user wrote; empty stays empty. */
function plainLocalized(value?: SanityLocalized | null): LocalizedString {
  return {
    fa: value?.fa?.trim() ?? "",
    en: value?.en?.trim() ?? "",
  };
}

/** Title-like fields: fall back to the other language, never to fake copy. */
function titleLocalized(value?: SanityLocalized | null): LocalizedString {
  const fa = value?.fa?.trim() ?? "";
  const en = value?.en?.trim() ?? "";
  return { fa: fa || en, en: en || fa };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapImage(
  image: SanityImage | undefined,
  fallbackAlt: LocalizedString,
): WorkImage | null {
  if (!image?.asset) return null;
  const src = urlForImage(image as never, { width: 1800, ignoreCrop: true });
  if (!src) return null;
  const alt = plainLocalized(image.alt);
  // Filename-like alt text (e.g. "Eagle-Ring") is not human alt text.
  const human = (value: string, fallback: string) =>
    !value || /^[A-Za-z0-9]+([-_][A-Za-z0-9]+)+$/.test(value) || /\.(png|jpe?g|webp|avif)$/i.test(value)
      ? fallback
      : value;
  return {
    src,
    alt: { fa: human(alt.fa, fallbackAlt.fa), en: human(alt.en, fallbackAlt.en) },
    blurDataURL:
      typeof image.lqip === "string" && image.lqip.startsWith("data:image")
        ? image.lqip
        : undefined,
    width: image.dimensions?.width,
    height: image.dimensions?.height,
  };
}

function mapProfile(raw: SanityContentResult["profile"]): Profile {
  if (!raw) return placeholderProfile;
  const heroImage = raw.heroImage?.asset
    ? urlForImage(raw.heroImage as never, { width: 2200, ignoreCrop: true })
    : null;
  const portrait = raw.portrait?.asset
    ? urlForImage(raw.portrait as never, { width: 1200, height: 1500 })
    : null;
  const processSteps = (raw.processSteps ?? [])
    .map((step) => plainLocalized(step))
    .filter((step) => step.fa || step.en);
  return {
    name: mergeLocalized(placeholderProfile.name, raw.name),
    role: mergeLocalized(placeholderProfile.role, raw.role),
    heroLine: mergeLocalized(placeholderProfile.heroLine, raw.heroLine),
    about: mergeLocalized(placeholderProfile.about, raw.about),
    aboutLong: mergeLocalized(placeholderProfile.aboutLong, raw.aboutLong),
    tools:
      raw.tools && raw.tools.length > 0 ? raw.tools : placeholderProfile.tools,
    processSteps: processSteps.length > 0 ? processSteps : defaultProcess,
    heroImage: heroImage ?? "",
    heroImageWidth: raw.heroImage?.dimensions?.width,
    heroImageHeight: raw.heroImage?.dimensions?.height,
    heroImageBlur:
      typeof raw.heroImage?.lqip === "string" &&
      raw.heroImage.lqip.startsWith("data:image")
        ? raw.heroImage.lqip
        : undefined,
    heroImageAlt: mergeLocalized(
      placeholderProfile.heroImageAlt,
      raw.heroImage?.alt,
    ),
    portrait: portrait ?? "",
    portraitAlt: mergeLocalized(
      placeholderProfile.portraitAlt,
      raw.portrait?.alt,
    ),
  };
}

function mapWorks(raw: SanityContentResult["works"]): Work[] {
  if (!raw || raw.length === 0) return placeholderWorks;
  const usedSlugs = new Set<string>();
  return raw.map((work, index) => {
    const title = titleLocalized(work.title);
    let slug =
      slugify(work.slug ?? "") || slugify(title.en) || slugify(work._id);
    if (!slug) slug = `work-${index + 1}`;
    if (usedSlugs.has(slug)) slug = `${slug}-${index + 1}`;
    usedSlugs.add(slug);

    const tags = (work.tags ?? []).filter(isKnownTag);
    // Descriptive alt: title plus its categories, e.g.
    // «انگشتر شیر — انگشتر، مردانه، طلای ساده».
    const descriptiveAlt: LocalizedString = {
      fa: [title.fa, tags.map((tag) => tagLabel(tag, "fa")).join("، ")]
        .filter(Boolean)
        .join(" — "),
      en: [title.en, tags.map((tag) => tagLabel(tag, "en")).join(", ")]
        .filter(Boolean)
        .join(" — "),
    };
    const gallery: WorkImage[] = [];
    const main = mapImage(work.image, descriptiveAlt);
    if (main) {
      // A custom alt that is only the title gets the descriptive version.
      if (main.alt.fa === title.fa) main.alt.fa = descriptiveAlt.fa;
      if (main.alt.en === title.en) main.alt.en = descriptiveAlt.en;
      gallery.push(main);
    }
    for (const extra of work.gallery ?? []) {
      const mapped = mapImage(extra, descriptiveAlt);
      if (mapped && !gallery.some((g) => g.src === mapped.src)) {
        gallery.push(mapped);
      }
    }
    if (gallery.length === 0) {
      gallery.push({ src: placeholderHeroImage, alt: descriptiveAlt });
    }
    // Descriptive alt per view: title + categories + view number.
    gallery.forEach((image, viewIndex) => {
      if (gallery.length > 1) {
        image.alt = {
          fa: `${image.alt.fa} — نمای ${viewIndex + 1} از ${gallery.length}`,
          en: `${image.alt.en} — view ${viewIndex + 1} of ${gallery.length}`,
        };
      }
    });

    return {
      id: work._id,
      slug,
      title,
      line: plainLocalized(work.line),
      tags,
      category: plainLocalized(work.category),
      year: work.year?.trim() || undefined,
      image: gallery[0].src,
      imageAlt: gallery[0].alt,
      gallery,
      featured: work.featured === true,
      featuredOrder: work.featuredOrder ?? 99,
      order: work.order ?? index + 1,
    };
  });
}

function mapSettings(raw: SanityContentResult["settings"]): SiteSettings {
  if (!raw) return placeholderSettings;
  return {
    email: raw.email?.trim() || placeholderSettings.email,
    instagramUrl: raw.instagramUrl?.trim() || placeholderSettings.instagramUrl,
    whatsappUrl: raw.whatsappUrl?.trim() ?? "",
    telegramUrl: raw.telegramUrl?.trim() ?? "",
    pinterestUrl: raw.pinterestUrl?.trim() ?? "",
    linkedinUrl: raw.linkedinUrl?.trim() ?? "",
    xUrl: raw.xUrl?.trim() ?? "",
  };
}

function mapServices(raw: SanityContentResult["services"]): Service[] {
  const services = (raw ?? [])
    .map((service) => ({
      id: service._id,
      title: titleLocalized(service.title),
      description: plainLocalized(service.description),
    }))
    .filter((service) => service.title.fa || service.title.en);
  return services.length > 0 ? services : defaultServices;
}

function mapTestimonials(
  raw: SanityContentResult["testimonials"],
): Testimonial[] {
  // No defaults: only real entries from Sanity are ever shown.
  return (raw ?? [])
    .map((item) => ({
      id: item._id,
      quote: plainLocalized(item.quote),
      author: item.author?.trim() ?? "",
      role: plainLocalized(item.role),
    }))
    .filter((item) => (item.quote.fa || item.quote.en) && item.author);
}

function mapFaqs(raw: SanityContentResult["faqs"]): Faq[] {
  const faqs = (raw ?? [])
    .map((item) => ({
      id: item._id,
      question: (() => {
        const q = titleLocalized(item.question);
        // English never has a space before "?".
        return { fa: q.fa, en: q.en.replace(/\s+\?/g, "?") };
      })(),
      answer: plainLocalized(item.answer),
    }))
    .filter((item) => item.question.fa || item.question.en);
  return faqs.length > 0 ? faqs : defaultFaqs;
}

function mapArticles(raw: SanityContentResult["articles"]): Article[] {
  const fromSanity: Article[] = (raw ?? [])
    .map((item) => {
      const title = titleLocalized(item.title);
      const slug = slugify(item.slug ?? "") || slugify(title.en);
      const cover = mapImage(item.coverImage, title);
      return {
        id: item._id,
        slug,
        title,
        excerpt: plainLocalized(item.excerpt),
        body: plainLocalized(item.body),
        coverImage: cover?.src ?? "",
        coverAlt: cover?.alt ?? title,
        publishedAt: item.publishedAt?.trim() || new Date().toISOString(),
        seoTitle: titleLocalized(item.seoTitle),
        seoDescription: plainLocalized(item.seoDescription),
        keywords: (item.keywords ?? []).map((k) => k.trim()).filter(Boolean),
        faqs: (item.faqs ?? [])
          .map((faq) => ({
            question: titleLocalized(faq.question),
            answer: plainLocalized(faq.answer),
          }))
          .filter((faq) => faq.question.fa || faq.question.en),
      };
    })
    .filter((article) => article.slug && (article.title.fa || article.title.en));
  // Built-in articles stay live until a Sanity article with the same
  // slug replaces them; other Sanity articles extend the journal.
  const sanitySlugs = new Set(fromSanity.map((article) => article.slug));
  return [
    ...fromSanity,
    ...defaultArticles.filter((article) => !sanitySlugs.has(article.slug)),
  ].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function placeholderContent(): SiteContent {
  return {
    profile: placeholderProfile,
    works: placeholderWorks,
    settings: placeholderSettings,
    services: defaultServices,
    testimonials: [],
    faqs: defaultFaqs,
    articles: defaultArticles,
    fromSanity: false,
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  const client = getSanityClient();
  if (!client) return placeholderContent();

  try {
    const result = await client.fetch<SanityContentResult>(CONTENT_QUERY);
    return {
      profile: mapProfile(result?.profile),
      works: mapWorks(result?.works),
      settings: mapSettings(result?.settings),
      services: mapServices(result?.services),
      testimonials: mapTestimonials(result?.testimonials),
      faqs: mapFaqs(result?.faqs),
      articles: mapArticles(result?.articles),
      fromSanity: true,
    };
  } catch {
    // Sanity unreachable or misconfigured: never break the page.
    return placeholderContent();
  }
}

/**
 * Homepage selection: works the user marked «نمایش در صفحهٔ اصلی»,
 * in featuredOrder. Until any work is marked, the first works show
 * so the homepage is never empty.
 */
export function featuredWorks(works: Work[], limit = 6): Work[] {
  const featured = works
    .filter((work) => work.featured)
    .sort((a, b) => a.featuredOrder - b.featuredOrder || a.order - b.order);
  // Fill the homepage grid completely (featured first, then the rest)
  // so no lone card sits beside empty space; keep an even count for
  // the two-column grid when enough works exist.
  const rest = works.filter((work) => !featured.includes(work));
  const selected = [...featured, ...rest].slice(0, limit);
  if (selected.length > 2 && selected.length % 2 === 1 && works.length > selected.length) {
    selected.push(works.find((work) => !selected.includes(work)) as Work);
  }
  return selected;
}

/**
 * Hero image priority: the user's uploaded hero image, then the first
 * featured work's image (their own work), then the placeholder graphic.
 */
export function heroImageFor(content: SiteContent): {
  src: string;
  alt: LocalizedString;
  width?: number;
  height?: number;
  blurDataURL?: string;
} {
  if (content.profile.heroImage) {
    return {
      src: content.profile.heroImage,
      alt: content.profile.heroImageAlt,
      width: content.profile.heroImageWidth,
      height: content.profile.heroImageHeight,
      blurDataURL: content.profile.heroImageBlur,
    };
  }
  const first = featuredWorks(content.works, 1)[0];
  if (first && content.fromSanity) {
    const main = first.gallery[0];
    return {
      src: first.image,
      alt: first.imageAlt,
      width: main?.width,
      height: main?.height,
      blurDataURL: main?.blurDataURL,
    };
  }
  return { src: placeholderHeroImage, alt: content.profile.heroImageAlt };
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.rezaahmadnian.ir"
).replace(/\/$/, "");
