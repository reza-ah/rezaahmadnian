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
      name: "about",
      title: "درباره من (دو خط)",
      type: "localizedText",
    }),
    defineField({
      name: "tools",
      title: "ابزارها",
      type: "array",
      of: [{ type: "string" }],
      description: "مثلاً: MatrixGold، Rhino، ZBrush",
    }),
    defineField({
      name: "heroImage",
      title: "تصویر اصلی (هیرو)",
      type: "localizedImage",
    }),
  ],
  preview: {
    select: { title: "name.fa", subtitle: "role.fa" },
  },
});
