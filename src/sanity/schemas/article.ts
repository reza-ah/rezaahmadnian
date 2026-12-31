import { defineField, defineType } from "sanity";

/** One journal article (bilingual). */
export const article = defineType({
  name: "article",
  title: "مقالهٔ ژورنال",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "عنوان مقاله",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "آدرس صفحهٔ مقاله (Slug)",
      type: "slug",
      description:
        "آدرس صفحهٔ مقاله، مثلاً 3d-jewelry-modeling.",
      options: { source: "title.en", maxLength: 80 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "خلاصهٔ مقاله",
      type: "localizedText",
      description: "یک یا دو جمله؛ در فهرست ژورنال نشان داده می‌شود.",
    }),
    defineField({
      name: "body",
      title: "متن مقاله",
      type: "localizedArticleText",
      description:
        "هر پاراگراف با یک خط خالی جدا شود. تیتر با ## شروع شود، مورد فهرست با - یا 1. ، متن مهم بین ** ** و لینک به شکل [متن](/fa/works). عکس داخل متن: یک خط جدا به شکل ![توضیح عکس](آدرس عکس) — آدرس عکس از بخش تصاویر Sanity کپی شود.",
    }),
    defineField({
      name: "coverImage",
      title: "تصویر کاور",
      type: "localizedImage",
    }),
    defineField({
      name: "publishedAt",
      title: "تاریخ انتشار",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "seoTitle",
      title: "عنوان سئو",
      type: "localizedString",
      description: "عنوانی که در گوگل دیده می‌شود؛ خالی بماند عنوان مقاله استفاده می‌شود.",
    }),
    defineField({
      name: "seoDescription",
      title: "توضیح سئو",
      type: "localizedText",
      description: "توضیح زیر عنوان در گوگل؛ خالی بماند خلاصهٔ مقاله استفاده می‌شود.",
    }),
    defineField({
      name: "keywords",
      title: "کلمات کلیدی",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "faqs",
      title: "پرسش‌های پرتکرار مقاله",
      type: "array",
      of: [
        {
          type: "object",
          name: "articleFaq",
          title: "پرسش و پاسخ",
          fields: [
            defineField({
              name: "question",
              title: "پرسش",
              type: "localizedString",
            }),
            defineField({
              name: "answer",
              title: "پاسخ",
              type: "localizedText",
            }),
          ],
          preview: {
            select: { title: "question.fa" },
            prepare({ title }) {
              return { title: title || "پرسش بدون متن" };
            },
          },
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "تاریخ انتشار",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title.fa", media: "coverImage", date: "publishedAt" },
    prepare({ title, media, date }) {
      return {
        title: title || "بدون عنوان",
        subtitle: date ? new Date(date).toLocaleDateString("fa-IR") : "",
        media,
      };
    },
  },
});
