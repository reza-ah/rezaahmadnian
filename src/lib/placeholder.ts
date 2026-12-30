import type { Profile, SiteSettings, Work } from "./types";

/**
 * Built-in placeholder content.
 * The site renders with this until Sanity env vars are set and real
 * content is published in the Studio. Replace everything from Sanity —
 * no code change needed.
 */

export const placeholderProfile: Profile = {
  name: { fa: "رضا احمدنیان", en: "Reza Ahmadnian" },
  role: { fa: "طراح جواهرات", en: "Jewelry Designer" },
  heroLine: {
    fa: "فرم‌هایی که از یک خط آغاز می‌شوند و در نور، کامل می‌شوند.",
    en: "Forms that begin as a single line, and are completed in light.",
  },
  about: {
    fa: "من رضا احمدنیان هستم؛ طراح جواهرات. ایده‌ها را در MatrixGold، Rhino و ZBrush به مدل‌های سه‌بعدی دقیق تبدیل می‌کنم؛ برای برندها، جواهرسازها و قطعه‌های شخصی.",
    en: "I am Reza Ahmadnian, a jewelry designer. I turn ideas into precise 3D models in MatrixGold, Rhino and ZBrush — for brands, jewelers and private pieces.",
  },
  tools: ["MatrixGold", "Rhino", "ZBrush"],
  heroImage: "/images/hero.svg",
  heroImageAlt: {
    fa: "انگشتر طلایی با نگین، طراحی سه‌بعدی",
    en: "Gold ring with a gemstone, 3D jewelry design",
  },
};

export const placeholderWorks: Work[] = [
  {
    id: "crown-motif",
    title: { fa: "نقش تاج", en: "Crown Motif" },
    line: {
      fa: "انگشتری با فرم تاج؛ تقارن کلاسیک، پرداخت مدرن.",
      en: "A crown-form ring — classical symmetry, modern finish.",
    },
    category: { fa: "انگشتر", en: "Ring" },
    image: "/images/works/work-01.svg",
    imageAlt: { fa: "انگشتر طلایی نقش تاج", en: "Gold crown-motif ring" },
  },
  {
    id: "red-heart",
    title: { fa: "قلب سرخ", en: "Red Heart" },
    line: {
      fa: "نگین سرخ در قاب طلایی؛ تمرکز روی رنگ و نور.",
      en: "A red stone in a gold frame — a study in color and light.",
    },
    category: { fa: "آویز", en: "Pendant" },
    image: "/images/works/work-02.svg",
    imageAlt: { fa: "آویز طلایی با نگین سرخ", en: "Gold pendant with a red stone" },
  },
  {
    id: "face-form",
    title: { fa: "فرم چهره", en: "Face Form" },
    line: {
      fa: "مجسمه‌سازی دیجیتال چهره در ZBrush، آمادهٔ تولید.",
      en: "A face sculpted digitally in ZBrush, ready for production.",
    },
    category: { fa: "مجسمه‌سازی دیجیتال", en: "Digital sculpting" },
    image: "/images/works/work-03.svg",
    imageAlt: { fa: "فرم چهره، مدل‌سازی سه‌بعدی", en: "Face form, 3D modeling" },
  },
  {
    id: "radiant-geometry",
    title: { fa: "هندسهٔ درخشان", en: "Radiant Geometry" },
    line: {
      fa: "هندسهٔ دقیق و سطوح برش‌خورده که نور را می‌شکنند.",
      en: "Precise geometry and faceted planes that break the light.",
    },
    category: { fa: "گوشواره", en: "Earrings" },
    image: "/images/works/work-04.svg",
    imageAlt: { fa: "گوشوارهٔ طلایی هندسی", en: "Geometric gold earrings" },
  },
  {
    id: "eagle-motif",
    title: { fa: "نقش عقاب", en: "Eagle Motif" },
    line: {
      fa: "فرم ارگانیک عقاب، مدل‌سازی‌شده با جزئیات پرها.",
      en: "An organic eagle form, modeled feather by feather.",
    },
    category: { fa: "سنجاق سینه", en: "Brooch" },
    image: "/images/works/work-05.svg",
    imageAlt: { fa: "سنجاق سینهٔ طلایی نقش عقاب", en: "Gold eagle-motif brooch" },
  },
  {
    id: "quiet-line",
    title: { fa: "خط آرام", en: "Quiet Line" },
    line: {
      fa: "دستبندی مینیمال؛ یک خط پیوسته، بدون هیچ اضافه‌ای.",
      en: "A minimal bracelet — one continuous line, nothing more.",
    },
    category: { fa: "دستبند", en: "Bracelet" },
    image: "/images/works/work-06.svg",
    imageAlt: { fa: "دستبند طلایی مینیمال", en: "Minimal gold bracelet" },
  },
];

export const placeholderSettings: SiteSettings = {
  // TODO(owner): set the real contact email / Instagram in Sanity Studio
  // (Site settings), or edit these placeholders.
  email: "hello@rezaahmadnian.ir",
  instagramUrl: "https://www.instagram.com/aureldesignstudio",
  studioUrl: "https://aureldesign.ir",
};
