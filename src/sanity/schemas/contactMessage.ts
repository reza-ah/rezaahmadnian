import { defineField, defineType } from "sanity";

/**
 * Messages submitted through the website contact form.
 * Created automatically by POST /api/contact; read them here in the
 * Studio and mark each one read/replied as you handle it.
 */
export const contactMessage = defineType({
  name: "contactMessage",
  title: "پیام‌های تماس",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "نام",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "email",
      title: "ایمیل",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "phone",
      title: "تلفن",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "projectType",
      title: "نوع پروژه",
      type: "string",
      readOnly: true,
      options: {
        list: [
          { title: "طراحی", value: "طراحی" },
          { title: "مدل‌سازی", value: "مدل‌سازی" },
          { title: "مشاوره", value: "مشاوره" },
          { title: "Design", value: "Design" },
          { title: "3D Modeling", value: "3D Modeling" },
          { title: "Consultation", value: "Consultation" },
        ],
      },
    }),
    defineField({
      name: "message",
      title: "متن پیام",
      type: "text",
      rows: 6,
      readOnly: true,
    }),
    defineField({
      name: "locale",
      title: "زبان سایت",
      type: "string",
      readOnly: true,
      options: {
        list: [
          { title: "فارسی", value: "fa" },
          { title: "English", value: "en" },
        ],
      },
    }),
    defineField({
      name: "status",
      title: "وضعیت",
      type: "string",
      initialValue: "new",
      options: {
        list: [
          { title: "جدید", value: "new" },
          { title: "خوانده شد", value: "read" },
          { title: "پاسخ داده شد", value: "replied" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "createdAt",
      title: "زمان ثبت",
      type: "datetime",
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: "جدیدترین اول",
      name: "createdAtDesc",
      by: [{ field: "createdAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      projectType: "projectType",
      email: "email",
      status: "status",
      message: "message",
    },
    prepare({ title, projectType, email, status, message }) {
      const statusLabel =
        status === "replied"
          ? "پاسخ داده شد"
          : status === "read"
            ? "خوانده شد"
            : "جدید";
      return {
        title: `${status === "new" ? "● " : ""}${title ?? "بدون نام"}`,
        subtitle: [projectType, email, statusLabel]
          .filter(Boolean)
          .join(" · "),
        description: message,
      };
    },
  },
});
