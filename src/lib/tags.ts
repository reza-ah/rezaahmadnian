import type { Locale } from "./types";

/**
 * Predefined work tags — the single source of truth.
 * Used by BOTH the Sanity Studio schema (dropdown / multi-select, so tags
 * are picked, never typed) and the website labels + filters.
 *
 * To change the tag list later, edit ONLY this file, then redeploy.
 * Existing works keep their saved tag values; removing a tag here hides
 * its label/filter but does not delete data in Sanity.
 */
export interface WorkTag {
  value: string;
  title: { fa: string; en: string };
}

export const workTags: WorkTag[] = [
  { value: "ring", title: { fa: "انگشتر", en: "Ring" } },
  { value: "necklace", title: { fa: "گردنبند", en: "Necklace" } },
  { value: "bracelet", title: { fa: "دستبند", en: "Bracelet" } },
  { value: "earrings", title: { fa: "گوشواره", en: "Earrings" } },
  { value: "pendant", title: { fa: "آویز", en: "Pendant" } },
  { value: "brooch", title: { fa: "سنجاق سینه", en: "Brooch" } },
  { value: "cufflinks", title: { fa: "دکمه سردست", en: "Cufflinks" } },
  { value: "jeweled", title: { fa: "جواهر", en: "Jeweled" } },
  { value: "plain-gold", title: { fa: "طلای ساده", en: "Plain gold" } },
  { value: "mens", title: { fa: "مردانه", en: "Men's" } },
  { value: "womens", title: { fa: "زنانه", en: "Women's" } },
  { value: "bridal", title: { fa: "عروسی", en: "Bridal" } },
  { value: "custom", title: { fa: "سفارشی", en: "Custom" } },
];

const tagByValue = new Map(workTags.map((tag) => [tag.value, tag]));

export function isKnownTag(value: string): boolean {
  return tagByValue.has(value);
}

export function tagLabel(value: string, locale: Locale): string {
  return tagByValue.get(value)?.title[locale] ?? value;
}

/** Options list in the shape Sanity schema `options.list` expects. */
export const tagOptions = workTags.map((tag) => ({
  title: `${tag.title.fa} / ${tag.title.en}`,
  value: tag.value,
}));

/** Tag labels for a work, or its legacy category when it has no tags yet. */
export function workLabels(
  work: { tags: string[]; category: { fa: string; en: string } },
  locale: Locale,
): string[] {
  if (work.tags.length > 0) {
    return work.tags.map((tag) => tagLabel(tag, locale));
  }
  const category = work.category[locale];
  return category ? [category] : [];
}

/** Filter dimensions: combinations apply across groups (AND),
 * multiple picks inside one group widen it (OR). */
export const tagGroups: Array<{ key: string; values: string[] }> = [
  {
    key: "category",
    values: ["ring", "necklace", "bracelet", "earrings", "pendant", "brooch", "cufflinks"],
  },
  { key: "material", values: ["jeweled", "plain-gold"] },
  { key: "audience", values: ["mens", "womens", "bridal", "custom"] },
];

export function tagGroupOf(value: string): string {
  return tagGroups.find((group) => group.values.includes(value))?.key ?? "category";
}
