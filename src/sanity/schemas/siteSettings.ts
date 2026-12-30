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
      name: "whatsappUrl",
      title: "لینک واتساپ",
      type: "url",
      description: "مثلاً https://wa.me/98912… — اگر خالی باشد نشان داده نمی‌شود.",
    }),
    defineField({
      name: "telegramUrl",
      title: "لینک تلگرام",
      type: "url",
      description: "مثلاً https://t.me/username — اگر خالی باشد نشان داده نمی‌شود.",
    }),
    defineField({
      name: "pinterestUrl",
      title: "لینک پینترست",
      type: "url",
      description: "مثلاً https://www.pinterest.com/username — اگر خالی باشد نشان داده نمی‌شود.",
    }),
    defineField({
      name: "linkedinUrl",
      title: "لینک لینکدین",
      type: "url",
      description: "مثلاً https://www.linkedin.com/in/username — اگر خالی باشد نشان داده نمی‌شود.",
    }),
    defineField({
      name: "xUrl",
      title: "لینک ایکس (توییتر)",
      type: "url",
      description: "مثلاً https://x.com/username — اگر خالی باشد نشان داده نمی‌شود.",
    }),
    defineField({
      name: "studioUrl",
      title: "لینک استودیو آرل دیزاین",
      type: "url",
      description: "باید https://aureldesign.ir باشد.",
      initialValue: "https://aureldesign.ir",
    }),
  ],
  preview: {
    select: { title: "email" },
  },
});
