import { defineField, defineType } from "sanity";

/** Singleton: contact links shown in the footer. Create one document. */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "تنظیمات سایت و تماس",
  type: "document",
  fields: [
    defineField({
      name: "email",
      title: "ایمیل تماس",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "instagramUrl",
      title: "لینک اینستاگرام",
      type: "url",
    }),
    defineField({
      name: "studioUrl",
      title: "لینک استودیو آرل دیزاین",
      type: "url",
      initialValue: "https://aureldesign.ir",
    }),
  ],
  preview: {
    select: { title: "email" },
  },
});
