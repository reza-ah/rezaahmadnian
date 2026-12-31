import { defineField, defineType } from "sanity";

/** A short string in Persian and English. */
export const localizedString = defineType({
  name: "localizedString",
  title: "متن دوزبانه",
  type: "object",
  fields: [
    defineField({ name: "fa", title: "فارسی", type: "string" }),
    defineField({ name: "en", title: "English", type: "string" }),
  ],
});

/** A longer text in Persian and English. */
export const localizedText = defineType({
  name: "localizedText",
  title: "متن بلند دوزبانه",
  type: "object",
  fields: [
    defineField({ name: "fa", title: "فارسی", type: "text", rows: 3 }),
    defineField({ name: "en", title: "English", type: "text", rows: 3 }),
  ],
});

/** An image with bilingual alt text. */
export const localizedImage = defineType({
  name: "localizedImage",
  title: "تصویر",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "توضیح تصویر (Alt)",
      type: "localizedString",
    }),
  ],
});

/** A full article body in Persian and English (markdown-lite text). */
export const localizedArticleText = defineType({
  name: "localizedArticleText",
  title: "متن مقالهٔ دوزبانه",
  type: "object",
  fields: [
    defineField({ name: "fa", title: "فارسی", type: "text", rows: 24 }),
    defineField({ name: "en", title: "English", type: "text", rows: 24 }),
  ],
});
