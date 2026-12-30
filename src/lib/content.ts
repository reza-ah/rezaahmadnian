import {
  placeholderProfile,
  placeholderSettings,
  placeholderWorks,
} from "./placeholder";
import { getSanityClient, urlForImage } from "./sanity";
import type {
  LocalizedString,
  Profile,
  SiteContent,
  SiteSettings,
  Work,
} from "./types";

/**
 * Content layer.
 * When Sanity env vars are set, content is read from Sanity and merged
 * over the placeholders field-by-field, so a half-filled Studio never
 * breaks the page. When Sanity is not configured (or unreachable),
 * the built-in placeholder content is used.
 */

const CONTENT_QUERY = /* groq */ `{
  "profile": *[_type == "profile"][0]{
    name, role, heroLine, about, tools, heroImage
  },
  "works": *[_type == "project"] | order(order asc, _createdAt asc){
    _id, title, line, category, year, image
  },
  "settings": *[_type == "siteSettings"][0]{
    email, instagramUrl, studioUrl
  }
}`;

interface SanityLocalized {
  fa?: string;
  en?: string;
}

interface SanityContentResult {
  profile?: {
    name?: SanityLocalized;
    role?: SanityLocalized;
    heroLine?: SanityLocalized;
    about?: SanityLocalized;
    tools?: string[];
    heroImage?: { asset?: unknown; alt?: SanityLocalized };
  } | null;
  works?: Array<{
    _id: string;
    title?: SanityLocalized;
    line?: SanityLocalized;
    category?: SanityLocalized;
    year?: string;
    image?: { asset?: unknown; alt?: SanityLocalized };
  }> | null;
  settings?: {
    email?: string;
    instagramUrl?: string;
    studioUrl?: string;
  } | null;
}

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

function mapProfile(raw: SanityContentResult["profile"]): Profile {
  if (!raw) return placeholderProfile;
  const heroImage = raw.heroImage
    ? urlForImage(raw.heroImage as never)
    : null;
  return {
    name: mergeLocalized(placeholderProfile.name, raw.name),
    role: mergeLocalized(placeholderProfile.role, raw.role),
    heroLine: mergeLocalized(placeholderProfile.heroLine, raw.heroLine),
    about: mergeLocalized(placeholderProfile.about, raw.about),
    tools:
      raw.tools && raw.tools.length > 0 ? raw.tools : placeholderProfile.tools,
    heroImage: heroImage || placeholderProfile.heroImage,
    heroImageAlt: mergeLocalized(
      placeholderProfile.heroImageAlt,
      raw.heroImage?.alt,
    ),
  };
}

function mapWorks(raw: SanityContentResult["works"]): Work[] {
  if (!raw || raw.length === 0) return placeholderWorks;
  return raw.map((work, index) => {
    const fallback = placeholderWorks[index % placeholderWorks.length];
    const image = work.image ? urlForImage(work.image as never) : null;
    return {
      id: work._id,
      title: mergeLocalized(fallback.title, work.title),
      line: mergeLocalized(fallback.line, work.line),
      category: mergeLocalized(fallback.category, work.category),
      year: work.year,
      image: image || fallback.image,
      imageAlt: mergeLocalized(fallback.imageAlt, work.image?.alt),
    };
  });
}

function mapSettings(raw: SanityContentResult["settings"]): SiteSettings {
  if (!raw) return placeholderSettings;
  return {
    email: raw.email?.trim() || placeholderSettings.email,
    instagramUrl: raw.instagramUrl?.trim() || placeholderSettings.instagramUrl,
    studioUrl: raw.studioUrl?.trim() || placeholderSettings.studioUrl,
  };
}

export async function getSiteContent(): Promise<SiteContent> {
  const client = getSanityClient();
  if (!client) {
    return {
      profile: placeholderProfile,
      works: placeholderWorks,
      settings: placeholderSettings,
      fromSanity: false,
    };
  }

  try {
    const result = await client.fetch<SanityContentResult>(CONTENT_QUERY);
    return {
      profile: mapProfile(result?.profile),
      works: mapWorks(result?.works),
      settings: mapSettings(result?.settings),
      fromSanity: true,
    };
  } catch {
    // Sanity unreachable or misconfigured: never break the page.
    return {
      profile: placeholderProfile,
      works: placeholderWorks,
      settings: placeholderSettings,
      fromSanity: false,
    };
  }
}

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://rezaahmadnian.ir"
).replace(/\/$/, "");
