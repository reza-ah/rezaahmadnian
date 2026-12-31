import type { Article, Faq, LocalizedString, Service } from "./types";

/**
 * Starting content for services / process / FAQ.
 * These show until the owner edits them in Sanity Studio
 * («خدمت طراحی», «پرسش پرتکرار», profile «مراحل روند کار»).
 * Testimonials have NO defaults on purpose: the section only
 * appears when real entries exist in Sanity.
 */

export const defaultServices: Service[] = [
  {
    id: "cad-design",
    title: { fa: "طراحی و مدل‌سازی سه‌بعدی", en: "3D design & CAD modeling" },
    description: {
      fa: "تبدیل ایده، عکس یا اسکچ شما به مدل سه‌بعدی دقیق و آمادهٔ تولید در MatrixGold و Rhino؛ با ابعاد، ضخامت و جزئیات فنی درست.",
      en: "Your idea, photo or sketch turned into a precise, production-ready 3D model in MatrixGold and Rhino — correct dimensions, thickness and technical detail.",
    },
  },
  {
    id: "sculpting",
    title: { fa: "مجسمه‌سازی دیجیتال", en: "Digital sculpting" },
    description: {
      fa: "فرم‌های ارگانیک و نقش‌های برجسته در ZBrush؛ از چهره و حیوان تا بافت و جزئیات ریز روی قطعه.",
      en: "Organic forms and relief work sculpted in ZBrush — faces, animals, textures and fine surface detail.",
    },
  },
  {
    id: "jeweled",
    title: { fa: "طراحی جواهر و سنگ‌گذاری", en: "Jeweled pieces & stone setting" },
    description: {
      fa: "طراحی قطعه‌های جواهر با جای سنگ دقیق و آمادهٔ مخراج‌کاری؛ چیدمان سنگ و پایه‌ها بر اساس اندازهٔ واقعی سنگ شما.",
      en: "Jeweled pieces designed with precise stone seats, ready for setting — layout and prongs based on your actual stone sizes.",
    },
  },
  {
    id: "deliverables",
    title: { fa: "تحویل و خروجی", en: "Deliverables" },
    description: {
      fa: "خروجی نهایی به انتخاب شما: فایل STL آمادهٔ پرینت و ریخته‌گری، فایل 3DM و رندرهای باکیفیت برای ارائه به مشتری. زمان تحویل معمولاً ۴ تا ۷ روز، بسته به پیچیدگی کار.",
      en: "Final files as you need them: print- and casting-ready STL, the 3DM source file, and high-quality renders for client presentation. Typical turnaround is 4–7 days depending on complexity.",
    },
  },
];

export const defaultProcess: LocalizedString[] = [
  {
    fa: "ارسال ایده: عکس، اسکچ یا توضیح قطعه را می‌فرستید و دربارهٔ ابعاد و جزئیات صحبت می‌کنیم.",
    en: "Brief: you send a photo, sketch or description, and we agree on dimensions and details.",
  },
  {
    fa: "مدل‌سازی: مدل سه‌بعدی ساخته می‌شود و رندر آن را برای تأیید می‌بینید.",
    en: "Modeling: the 3D model is built and you review renders for approval.",
  },
  {
    fa: "اصلاح: تغییرات لازم اعمال می‌شود تا فرم نهایی دقیقاً همان شود که می‌خواهید.",
    en: "Revisions: adjustments are made until the form is exactly what you want.",
  },
  {
    fa: "تحویل: فایل نهایی آمادهٔ تولید، شامل STL و 3DM، همراه با رندر تحویل داده می‌شود.",
    en: "Delivery: final production-ready files (STL / 3DM / renders) are handed over.",
  },
];

export const defaultFaqs: Faq[] = [
  {
    id: "what-do-you-need",
    question: {
      fa: "برای شروع طراحی چه چیزی لازم است؟",
      en: "What do you need to start a design?",
    },
    answer: {
      fa: "یک عکس، اسکچ یا حتی توضیح متنی از قطعه کافی است. اگر اندازهٔ سنگ، سایز انگشتر یا ابعاد خاصی مدنظرتان است، همان اول بگویید تا مدل دقیق ساخته شود.",
      en: "A photo, a sketch, or even a written description is enough. If you have stone sizes, a ring size or specific dimensions in mind, share them upfront so the model is built precisely.",
    },
  },
  {
    id: "turnaround",
    question: { fa: "طراحی چقدر طول می‌کشد؟", en: "How long does a design take?" },
    answer: {
      fa: "معمولاً ۴ تا ۷ روز کاری، بسته به پیچیدگی قطعه. زمان دقیق قبل از شروع کار اعلام می‌شود.",
      en: "Usually 4–7 working days depending on complexity. The exact timeline is confirmed before work begins.",
    },
  },
  {
    id: "deliverables",
    question: { fa: "در پایان چه فایل‌هایی تحویل می‌گیرم؟", en: "What files do I receive?" },
    answer: {
      fa: "به انتخاب شما: فایل STL آمادهٔ پرینت سه‌بعدی و ریخته‌گری، فایل 3DM و رندرهای باکیفیت از قطعه.",
      en: "As you prefer: a print- and casting-ready STL file, the 3DM source, and high-quality renders of the piece.",
    },
  },
  {
    id: "revisions",
    question: { fa: "اگر مدل نیاز به اصلاح داشته باشد چه؟", en: "What if the model needs changes?" },
    answer: {
      fa: "اصلاح خطاهای مدل‌سازی تا رسیدن به مدل درست رایگان است. تغییرات ناشی از تغییر ایده یا توضیح ناقص، قبل از انجام با شما هماهنگ می‌شود.",
      en: "Fixes for modeling errors are free until the model is right. Changes that come from a changed brief are discussed and agreed with you first.",
    },
  },
  {
    id: "making",
    question: {
      fa: "ساخت قطعه هم انجام می‌دهید؟",
      en: "Do you also manufacture the piece?",
    },
    answer: {
      fa: "این سایت فقط خدمات طراحی و مدل‌سازی سه‌بعدی است و ساخت قطعه در آن ارائه نمی‌شود.",
      en: "This site offers design and 3D modeling services only; manufacturing is not offered here.",
    },
  },
];

/**
 * Built-in journal articles. They are live immediately, before anything
 * is entered in Sanity. An article published in Sanity with the same
 * slug replaces the built-in one; other Sanity articles are added.
 * Body format (same in Sanity): blank line = new paragraph,
 * "## " = heading, "- " = bullet, "1. " = numbered item,
 * **bold**, and [text](/fa/works) links (locale is rewritten).
 */
/**
 * Journal articles come from Sanity only («مقالهٔ ژورنال» in Studio).
 * No built-in articles: publishing or editing an article never
 * requires a code change.
 */
export const defaultArticles: Article[] = [];
