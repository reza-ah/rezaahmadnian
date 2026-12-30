import { defineField, defineType } from "sanity";

/** Singleton: the designer's profile (hero + about). Create one document. */
export const profile = defineType({
  name: "profile",
  title: "پروفایل طراح",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "نام",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "عنوان",
      type: "localizedString",
      description: "مثلاً: طراح جواهرات / Jewelry Designer",
    }),
    defineField({
      name: "heroLine",
      title: "جملهٔ اصلی صفحه (هیرو)",
      type: "localizedText",
    }),
    defineField({
      name: "heroImage",
      title: "تصویر اصلی بالای صفحهٔ اصلی (هیرو)",
      type: "localizedImage",
      description:
        "عکس یکی از کارهای خودتان را بگذارید. اگر خالی باشد، عکس اولین اثر منتخب صفحهٔ اصلی نشان داده می‌شود.",
    }),
    defineField({
      name: "portrait",
      title: "عکس پرتره (صفحهٔ درباره من)",
      type: "localizedImage",
    }),
    defineField({
      name: "about",
      title: "معرفی کوتاه (صفحهٔ اصلی)",
      type: "localizedText",
      description: "دو سه خط؛ در صفحهٔ اصلی نشان داده می‌شود.",
    }),
    defineField({
      name: "aboutLong",
      title: "درباره من کامل (صفحهٔ درباره من)",
      type: "localizedText",
      description:
        "متن کامل بیوگرافی. هر پاراگراف را با یک خط خالی از پاراگراف بعدی جدا کنید.",
    }),
    defineField({
      name: "tools",
      title: "ابزارها",
      type: "array",
      of: [{ type: "string" }],
      description: "مثلاً: MatrixGold، Rhino، ZBrush",
    }),
    defineField({
      name: "processSteps",
      title: "مراحل روند کار",
      type: "array",
      of: [{ type: "localizedText" }],
      description:
        "هر مرحله یک متن دوزبانه. اگر خالی باشد، مراحل پیش‌فرض سایت نشان داده می‌شوند.",
    }),
  ],
  preview: {
    select: { title: "name.fa", subtitle: "role.fa", media: "portrait" },
  },
});
