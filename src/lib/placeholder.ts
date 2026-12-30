import { defaultProcess } from "./defaults";
import type { Profile, SiteSettings, Work } from "./types";

/**
 * Built-in placeholder content.
 * The site renders with this ONLY until Sanity env vars are set and real
 * content is published in the Studio. Real Sanity works never inherit
 * any of this text — an empty description stays empty.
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
  aboutLong: {
    fa: "من رضا احمدنیان هستم؛ طراح جواهرات و مدل‌ساز سه‌بعدی. کارم تبدیل ایده به مدل دقیق و آمادهٔ تولید است؛ از انگشترهای طلای ساده تا قطعه‌های جواهر و فرم‌های مجسمه‌وار.\n\nدر MatrixGold و Rhino مدل‌های فنی و دقیق می‌سازم و در ZBrush فرم‌های ارگانیک و جزئیات ریز را مجسمه‌سازی می‌کنم. با برندها، جواهرسازها و مشتری‌های شخصی در ایران و خارج از ایران کار می‌کنم.",
    en: "I am Reza Ahmadnian, a jewelry designer and 3D modeler. My work is turning ideas into precise, production-ready models — from plain gold rings to jeweled pieces and sculptural forms.\n\nI build technical models in MatrixGold and Rhino, and sculpt organic forms and fine detail in ZBrush, working with brands, jewelers and private clients in Iran and abroad.",
  },
  tools: ["MatrixGold", "Rhino", "ZBrush"],
  processSteps: defaultProcess,
  heroImage: "",
  heroImageAlt: {
    fa: "طراحی سه‌بعدی جواهرات",
    en: "3D jewelry design",
  },
  portrait: "",
  portraitAlt: { fa: "رضا احمدنیان", en: "Reza Ahmadnian" },
};

/** Last-resort hero graphic when no real image is available at all. */
export const placeholderHeroImage = "/images/hero.svg";

function placeholderWork(
  partial: Pick<Work, "id" | "title" | "line" | "tags" | "image" | "imageAlt">,
  index: number,
): Work {
  return {
    ...partial,
    slug: partial.id,
    category: { fa: "", en: "" },
    gallery: [{ src: partial.image, alt: partial.imageAlt }],
    featured: index < 4,
    featuredOrder: index + 1,
    order: index + 1,
  };
}

export const placeholderWorks: Work[] = [
  placeholderWork(
    {
      id: "crown-motif",
      title: { fa: "نقش تاج", en: "Crown Motif" },
      line: {
        fa: "انگشتری با فرم تاج؛ تقارن کلاسیک، پرداخت مدرن.",
        en: "A crown-form ring — classical symmetry, modern finish.",
      },
      tags: ["ring", "mens"],
      image: "/images/works/work-01.svg",
      imageAlt: { fa: "انگشتر طلایی نقش تاج", en: "Gold crown-motif ring" },
    },
    0,
  ),
  placeholderWork(
    {
      id: "red-heart",
      title: { fa: "قلب سرخ", en: "Red Heart" },
      line: {
        fa: "نگین سرخ در قاب طلایی؛ تمرکز روی رنگ و نور.",
        en: "A red stone in a gold frame — a study in color and light.",
      },
      tags: ["pendant", "jeweled", "womens"],
      image: "/images/works/work-02.svg",
      imageAlt: { fa: "آویز طلایی با نگین سرخ", en: "Gold pendant with a red stone" },
    },
    1,
  ),
  placeholderWork(
    {
      id: "face-form",
      title: { fa: "فرم چهره", en: "Face Form" },
      line: {
        fa: "مجسمه‌سازی دیجیتال چهره در ZBrush، آمادهٔ تولید.",
        en: "A face sculpted digitally in ZBrush, ready for production.",
      },
      tags: ["pendant", "custom"],
      image: "/images/works/work-03.svg",
      imageAlt: { fa: "فرم چهره، مدل‌سازی سه‌بعدی", en: "Face form, 3D modeling" },
    },
    2,
  ),
  placeholderWork(
    {
      id: "radiant-geometry",
      title: { fa: "هندسهٔ درخشان", en: "Radiant Geometry" },
      line: {
        fa: "هندسهٔ دقیق و سطوح برش‌خورده که نور را می‌شکنند.",
        en: "Precise geometry and faceted planes that break the light.",
      },
      tags: ["earrings", "plain-gold", "womens"],
      image: "/images/works/work-04.svg",
      imageAlt: { fa: "گوشوارهٔ طلایی هندسی", en: "Geometric gold earrings" },
    },
    3,
  ),
  placeholderWork(
    {
      id: "eagle-motif",
      title: { fa: "نقش عقاب", en: "Eagle Motif" },
      line: {
        fa: "فرم ارگانیک عقاب، مدل‌سازی‌شده با جزئیات پرها.",
        en: "An organic eagle form, modeled feather by feather.",
      },
      tags: ["brooch", "mens"],
      image: "/images/works/work-05.svg",
      imageAlt: { fa: "سنجاق سینهٔ طلایی نقش عقاب", en: "Gold eagle-motif brooch" },
    },
    4,
  ),
  placeholderWork(
    {
      id: "quiet-line",
      title: { fa: "خط آرام", en: "Quiet Line" },
      line: {
        fa: "دستبندی مینیمال؛ یک خط پیوسته، بدون هیچ اضافه‌ای.",
        en: "A minimal bracelet — one continuous line, nothing more.",
      },
      tags: ["bracelet", "plain-gold"],
      image: "/images/works/work-06.svg",
      imageAlt: { fa: "دستبند طلایی مینیمال", en: "Minimal gold bracelet" },
    },
    5,
  ),
];

export const placeholderSettings: SiteSettings = {
  // Real values live in Sanity Studio (Site settings).
  email: "reza.ahmadnian@gmail.com",
  instagramUrl: "https://www.instagram.com/reza.ahmadnian",
  studioUrl: "https://aureldesign.ir",
  whatsappUrl: "",
  telegramUrl: "",
  pinterestUrl: "",
  linkedinUrl: "",
  xUrl: "",
};
