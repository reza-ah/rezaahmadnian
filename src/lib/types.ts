export type Locale = "fa" | "en";

export const locales: Locale[] = ["fa", "en"];
export const defaultLocale: Locale = "fa";

export function isLocale(value: string): value is Locale {
  return value === "fa" || value === "en";
}

export interface LocalizedString {
  fa: string;
  en: string;
}

export interface Work {
  id: string;
  title: LocalizedString;
  line: LocalizedString;
  category: LocalizedString;
  year?: string;
  image: string;
  imageAlt: LocalizedString;
}

export interface Profile {
  name: LocalizedString;
  role: LocalizedString;
  heroLine: LocalizedString;
  about: LocalizedString;
  tools: string[];
  heroImage: string;
  heroImageAlt: LocalizedString;
}

export interface SiteSettings {
  email: string;
  instagramUrl: string;
  studioUrl: string;
}

export interface SiteContent {
  profile: Profile;
  works: Work[];
  settings: SiteSettings;
  /** True when content came from Sanity, false for built-in placeholders. */
  fromSanity: boolean;
}
