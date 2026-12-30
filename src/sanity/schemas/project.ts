import { defineField, defineType } from "sanity";

import { tagOptions } from "../../lib/tags";

/** One portfolio work. */
export const project = defineType({
  name: "project",
  title: "اثر (نمونه‌کار)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "عنوان اثر",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "آدرس صفحهٔ اثر (Slug)",
      type: "slug",
      description:
        "آدرس صفحهٔ اختصاصی اثر، مثلاً eagle-ring. خالی بگذارید تا از عنوان انگلیسی ساخته شود.",
      options: { source: "title.en", maxLength: 80 },
    }),
    defineField({
      name: "line",
      title: "توضیح اثر",
      type: "localizedText",
      description:
        "توضیح را خودتان بنویسید؛ اگر خالی بماند هیچ متنی روی سایت نشان داده نمی‌شود.",
    }),
    defineField({
      name: "tags",
      title: "دسته‌بندی‌ها (تگ)",
      type: "array",
      of: [{ type: "string" }],
      description:
        "از فهرست انتخاب کنید؛ یک اثر می‌تواند چند دسته داشته باشد، مثلاً انگشتر + جواهر.",
      options: { list: tagOptions, layout: "grid" },
    }),
    defineField({
      name: "category",
      title: "دسته‌بندی قدیمی (دیگر استفاده نکنید)",
      type: "localizedString",
      description:
        "فقط برای آثار قدیمی نگه داشته شده؛ به‌جای آن از «دسته‌بندی‌ها (تگ)» بالا انتخاب کنید.",
    }),
    defineField({
      name: "year",
      title: "سال",
      type: "string",
    }),
    defineField({
      name: "image",
      title: "تصویر اصلی اثر",
      type: "localizedImage",
      description: "با ابزار کراپ/هات‌اسپات می‌توانید نقطهٔ مهم عکس را مشخص کنید.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "gallery",
      title: "عکس‌های بیشتر (نماهای دیگر)",
      type: "array",
      of: [{ type: "localizedImage" }],
      description: "نماهای دیگر همین اثر؛ در صفحهٔ اثر و لایت‌باکس نشان داده می‌شوند.",
      options: { layout: "grid" },
    }),
    defineField({
      name: "featured",
      title: "نمایش در صفحهٔ اصلی",
      type: "boolean",
      description: "اگر روشن باشد، این اثر جزو آثار منتخب صفحهٔ اصلی می‌شود.",
      initialValue: false,
    }),
    defineField({
      name: "featuredOrder",
      title: "ترتیب در صفحهٔ اصلی",
      type: "number",
      description: "عدد کوچک‌تر = بالاتر در صفحهٔ اصلی. مثلاً 1 تا 6",
      initialValue: 99,
      hidden: ({ document }) => document?.featured !== true,
    }),
    defineField({
      name: "order",
      title: "ترتیب در صفحهٔ همهٔ نمونه‌کارها",
      type: "number",
      description: "عدد کوچک‌تر = بالاتر. مثلاً 1 تا 20",
      initialValue: 99,
    }),
  ],
  orderings: [
    {
      title: "ترتیب نمایش",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title.fa",
      tags: "tags",
      featured: "featured",
      media: "image",
    },
    prepare({ title, tags, featured, media }) {
      const tagText = Array.isArray(tags) ? tags.join("، ") : "";
      return {
        title: title || "بدون عنوان",
        subtitle: [featured ? "★ صفحهٔ اصلی" : "", tagText]
          .filter(Boolean)
          .join(" — "),
        media,
      };
    },
  },
});
