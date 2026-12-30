import { defineField, defineType } from "sanity";

/** One design service. Defaults show until entries exist here. */
export const service = defineType({
  name: "service",
  title: "خدمت طراحی",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "عنوان خدمت",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "توضیح",
      type: "localizedText",
    }),
    defineField({
      name: "order",
      title: "ترتیب نمایش",
      type: "number",
      initialValue: 99,
    }),
  ],
  preview: { select: { title: "title.fa" } },
});

/**
 * One client testimonial. The testimonials section appears on the site
 * ONLY when at least one real entry exists here — no fake defaults.
 */
export const testimonial = defineType({
  name: "testimonial",
  title: "نظر مشتری",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "متن نظر",
      type: "localizedText",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "نام مشتری",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "سمت / برند مشتری",
      type: "localizedString",
      description: "مثلاً: مدیر برند … / Brand manager, …",
    }),
    defineField({
      name: "order",
      title: "ترتیب نمایش",
      type: "number",
      initialValue: 99,
    }),
  ],
  preview: { select: { title: "author", subtitle: "quote.fa" } },
});

/** One FAQ entry. Generic defaults show until entries exist here. */
export const faq = defineType({
  name: "faq",
  title: "پرسش پرتکرار",
  type: "document",
  fields: [
    defineField({
      name: "question",
      title: "پرسش",
      type: "localizedString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "answer",
      title: "پاسخ",
      type: "localizedText",
    }),
    defineField({
      name: "order",
      title: "ترتیب نمایش",
      type: "number",
      initialValue: 99,
    }),
  ],
  preview: { select: { title: "question.fa" } },
});
