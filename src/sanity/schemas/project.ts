import { defineField, defineType } from "sanity";

/** One portfolio work. Order is controlled by the "order" field. */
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
      name: "line",
      title: "توضیح یک‌خطی",
      type: "localizedText",
    }),
    defineField({
      name: "category",
      title: "دسته‌بندی",
      type: "localizedString",
      description: "مثلاً: انگشتر / Ring",
    }),
    defineField({
      name: "year",
      title: "سال",
      type: "string",
    }),
    defineField({
      name: "image",
      title: "تصویر اثر",
      type: "localizedImage",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "ترتیب نمایش",
      type: "number",
      description: "عدد کوچک‌تر = بالاتر. مثلاً 1 تا 6",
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
    select: { title: "title.fa", subtitle: "category.fa", media: "image" },
  },
});
