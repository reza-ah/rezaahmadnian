export type Locale = "fa" | "en";

export const locales: Locale[] = ["fa", "en"];
export const defaultLocale: Locale = "fa";

/** Cookie that remembers the visitor's language choice. */
export const localeCookie = "reza-locale";

export function isLocale(value: string): value is Locale {
  return value === "fa" || value === "en";
}

export interface LocalizedString {
  fa: string;
  en: string;
}

export interface WorkImage {
  src: string;
  alt: LocalizedString;
  /** Sanity LQIP data URI for blur-up placeholders, when available. */
  blurDataURL?: string;
  width?: number;
  height?: number;
}

export interface Work {
  id: string;
  /** URL slug for the shareable detail page. */
  slug: string;
  title: LocalizedString;
  /** User-written description; empty string when not written yet. */
  line: LocalizedString;
  /** Predefined tag values (see src/lib/tags.ts). */
  tags: string[];
  /** Legacy free-text category, only a fallback label when tags is empty. */
  category: LocalizedString;
  year?: string;
  /** Main image (first gallery image). */
  image: string;
  imageAlt: LocalizedString;
  /** All views: main image first, then gallery images. */
  gallery: WorkImage[];
  featured: boolean;
  featuredOrder: number;
  order: number;
}

export interface Profile {
  name: LocalizedString;
  role: LocalizedString;
  heroLine: LocalizedString;
  /** Short intro shown on the homepage. */
  about: LocalizedString;
  /** Fuller biography for the About page. */
  aboutLong: LocalizedString;
  tools: string[];
  /** Process steps shown on About / services; editable in Sanity. */
  processSteps: LocalizedString[];
  /** Hero image URL; empty when the user has not uploaded one yet. */
  heroImage: string;
  heroImageAlt: LocalizedString;
  heroImageWidth?: number;
  heroImageHeight?: number;
  heroImageBlur?: string;
  /** Portrait photo for the About page; empty when not uploaded. */
  portrait: string;
  portraitAlt: LocalizedString;
}

export interface SiteSettings {
  email: string;
  instagramUrl: string;
  whatsappUrl: string;
  telegramUrl: string;
  pinterestUrl: string;
  linkedinUrl: string;
  xUrl: string;
}

export interface Service {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
}

export interface Testimonial {
  id: string;
  quote: LocalizedString;
  author: string;
  role: LocalizedString;
}

export interface Faq {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
}

export interface ArticleFaq {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface Article {
  id: string;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  /** Markdown-lite body: ## headings, - / 1. lists, **bold**, [text](/fa/works) links. */
  body: LocalizedString;
  coverImage: string;
  coverAlt: LocalizedString;
  /** ISO date string. */
  publishedAt: string;
  seoTitle: LocalizedString;
  seoDescription: LocalizedString;
  keywords: string[];
  faqs: ArticleFaq[];
}

export interface SiteContent {
  profile: Profile;
  works: Work[];
  settings: SiteSettings;
  services: Service[];
  testimonials: Testimonial[];
  faqs: Faq[];
  articles: Article[];
  /** True when content came from Sanity, false for built-in placeholders. */
  fromSanity: boolean;
}
