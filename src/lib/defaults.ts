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
export const defaultArticles: Article[] = [
  {
    id: "builtin-3d-jewelry-modeling",
    slug: "3d-jewelry-modeling",
    title: {
      fa: "مدل‌سازی سه‌بعدی جواهرات چیست و چه فایل‌هایی تحویل می‌گیرید؟",
      en: "What Is 3D Jewelry Modeling, and What Files Do You Receive?",
    },
    excerpt: {
      fa: "مدل‌سازی سه‌بعدی جواهرات یعنی ساخت مدل دیجیتال دقیق قطعه پیش از ساخت؛ با مراحل کار، فایل‌های STL و 3DM و رندر آشنا شوید.",
      en: "3D jewelry modeling builds a precise digital model of a piece before it is made — the process, and the STL, 3DM and render files you receive.",
    },
    body: {
      fa: `مدل‌سازی سه‌بعدی جواهرات یعنی قطعه، پیش از آن‌که ساخته شود، به‌صورت یک مدل دیجیتال دقیق ساخته می‌شود؛ با همان ابعاد، ضخامت‌ها و جای سنگ‌هایی که در ساخت واقعی لازم است. نتیجه این کار فایلی است که می‌توان از روی آن قطعه را چاپ سه‌بعدی و ریخته‌گری کرد، یا پیش از ساخت، رندر واقعی‌نمای آن را دید و درباره‌اش تصمیم گرفت.

من [رضا احمدنیان](/fa/about) هستم، طراح جواهرات؛ از سال ۱۳۸۸ در طراحی و مدل‌سازی سه‌بعدی جواهرات کار می‌کنم و با برندهایی در ایران و خارج از ایران همکاری داشته‌ام. در این نوشته ساده و بدون اغراق توضیح می‌دهم مدل‌سازی سه‌بعدی دقیقاً چیست، چه مراحلی دارد و در پایان چه فایل‌هایی تحویل می‌گیرید.

## چرا قبل از ساخت، مدل سه‌بعدی می‌سازیم؟

در روش سنتی، قطعه مستقیم روی فلز ساخته می‌شود و هر تغییری یعنی دوباره‌کاری و هزینه. با مدل سه‌بعدی، همه‌چیز اول روی صفحه دیده و اصلاح می‌شود: تناسب حلقه، ارتفاع پایه سنگ، ضخامت دیواره‌ها و وزن تقریبی قطعه. وقتی مدل نهایی شد، فایل آماده چاپ و ریخته‌گری است و خطای ساخت به حداقل می‌رسد. برای برندها هم این یعنی یک مدل دقیق که می‌توان آن را در سایزهای مختلف تولید کرد، بدون آن‌که هر بار از صفر شروع شود.

## مراحل مدل‌سازی سه‌بعدی یک قطعه

1. **ایده و اسکچ:** کار از یک ایده، عکس مرجع یا اسکچ دستی شروع می‌شود. در همین مرحله درباره فرم کلی، سنگ‌ها و کاربرد قطعه صحبت می‌کنیم.
2. **مدل‌سازی:** مدل با نرم‌افزارهای تخصصی جواهرات ساخته می‌شود؛ من با MatrixGold و Rhino برای مدل‌های دقیق و مهندسی و با ZBrush برای فرم‌های ارگانیک و مجسمه‌ای کار می‌کنم.
3. **بررسی و اصلاح:** رندر مدل را می‌بینید و اگر تغییری لازم باشد، روی همان مدل اعمال می‌شود.
4. **آماده‌سازی برای ساخت:** مدل از نظر ضخامت، جای سنگ و قابلیت ریخته‌گری بررسی و فایل نهایی آماده می‌شود.

## چه فایل‌هایی تحویل می‌گیرید؟

بسته به نیازتان، خروجی‌ها می‌تواند این‌ها باشد:

- **STL:** فایل آماده چاپ سه‌بعدی و ریخته‌گری؛ رایج‌ترین خروجی برای ساخت.
- **3DM:** فایل قابل ویرایش Rhino/MatrixGold؛ اگر بعداً بخواهید سایز یا جزئیات مدل را تغییر دهید.
- **رندر:** تصویر واقعی‌نمای قطعه برای دیدن نتیجه پیش از ساخت یا استفاده در معرفی محصول.

زمان آماده‌سازی معمولاً بین ۴ تا ۷ روز است و به پیچیدگی قطعه بستگی دارد. اگر در مدل از طرف من خطایی باشد، اصلاحش تا رفع کامل رایگان است.

## مدل‌سازی سه‌بعدی برای چه کسانی مناسب است؟

- برندها و کارگاه‌هایی که مدل دقیق و قابل تولید می‌خواهند.
- طراحانی که اسکچ دارند و مدل آماده ساخت می‌خواهند.
- افرادی که قطعه‌ای شخصی در ذهن دارند و می‌خواهند پیش از ساخت، نتیجه را ببینند.

نمونه‌هایی از کارهایم را می‌توانید در بخش [نمونه‌کارها](/fa/works) ببینید و برای شروع یک پروژه، از بخش تماس همین سایت پیام بدهید.`,
      en: `3D jewelry modeling means a piece is first built as a precise digital model — with the exact dimensions, thicknesses and stone seats that real manufacturing requires. The result is a file that can be 3D printed and cast, or rendered photorealistically so you can see and approve the piece before anything is made.

I am [Reza Ahmadnian](/en/about), a jewelry designer working in jewelry design and 3D modeling since 2009, with collaborations with brands in Iran and abroad. In this article I explain, plainly, what 3D jewelry modeling is, how the process works, and which files you receive at the end.

## Why model in 3D before making?

In traditional bench work, a piece is made directly in metal, and every change means rework and cost. With a 3D model, everything is seen and corrected on screen first: the proportions of the ring, the height of the setting, wall thicknesses and the approximate weight. Once the model is final, the file is ready for printing and casting, and production errors drop to a minimum. For brands, it also means one precise model that can be produced in different sizes without starting from zero each time.

## The process, step by step

1. **Idea and sketch:** Work starts from an idea, a reference photo or a hand sketch. We agree on the overall form, stones and purpose of the piece.
2. **Modeling:** The model is built in specialist jewelry software. I use MatrixGold and Rhino for precise, engineered models and ZBrush for organic, sculptural forms.
3. **Review and revision:** You see renders of the model, and any changes are applied to the same model.
4. **Production preparation:** The model is checked for thickness, stone seats and castability, and the final files are prepared.

## What files do you receive?

Depending on your needs, deliverables can include:

- **STL:** print- and casting-ready file; the most common output for manufacturing.
- **3DM:** editable Rhino/MatrixGold file, if you later need to change sizes or details.
- **Renders:** photorealistic images to see the result before making, or to present the product.

Turnaround is usually 4 to 7 days depending on complexity. If the model has an error on my side, corrections are free until it is fixed.

## Who is 3D jewelry modeling for?

- Brands and workshops that need precise, production-ready models.
- Designers who have a sketch and need a manufacturing-ready model.
- Individuals with a personal piece in mind who want to see the result before it is made.

You can see examples in my [portfolio](/en/works), and to start a project, message me through the contact section of this site.`,
    },
    coverImage: "/images/journal/3d-jewelry-modeling.webp",
    coverAlt: {
      fa: "تبدیل مدل سه‌بعدی انگشتر طلا به قطعه نهایی",
      en: "3D jewelry model of a gold ring becoming the finished piece",
    },
    publishedAt: "2026-12-31",
    seoTitle: {
      fa: "مدل‌سازی سه‌بعدی جواهرات چیست؟ فایل‌ها، مراحل و کاربردها | رضا احمدنیان",
      en: "What Is 3D Jewelry Modeling? Files, Process and Uses | Reza Ahmadnian",
    },
    seoDescription: {
      fa: "مدل‌سازی سه‌بعدی جواهرات یعنی ساخت مدل دیجیتال دقیق قطعه پیش از ساخت. با مراحل کار، فایل‌های STL و 3DM و رندر، و کاربرد آن برای برندها و سفارش شخصی آشنا شوید.",
      en: "3D jewelry modeling builds a precise digital model of a piece before it is made. Learn the process, the STL, 3DM and render files you receive, and who it is for.",
    },
    keywords: [
      "مدل‌سازی سه‌بعدی جواهرات",
      "3D jewelry modeling",
      "jewelry CAD services",
      "خدمات CAD جواهرات",
      "STL",
      "3DM",
      "MatrixGold",
    ],
    faqs: [
      {
        question: {
          fa: "مدل‌سازی سه‌بعدی جواهرات چقدر طول می‌کشد؟",
          en: "How long does 3D jewelry modeling take?",
        },
        answer: {
          fa: "معمولاً ۴ تا ۷ روز، بسته به پیچیدگی قطعه.",
          en: "Usually 4 to 7 days, depending on the complexity of the piece.",
        },
      },
      {
        question: {
          fa: "فقط اسکچ دارم، می‌شود از روی آن مدل ساخت؟",
          en: "I only have a sketch. Can you model from it?",
        },
        answer: {
          fa: "بله؛ اسکچ یا حتی عکس مرجع برای شروع کافی است.",
          en: "Yes — a sketch or even a reference photo is enough to start.",
        },
      },
      {
        question: {
          fa: "فایل STL برای ریخته‌گری آماده است؟",
          en: "Is the STL file ready for casting?",
        },
        answer: {
          fa: "بله، مدل با در نظر گرفتن ضخامت و الزامات ریخته‌گری آماده می‌شود.",
          en: "Yes, the model is prepared with casting thicknesses and requirements in mind.",
        },
      },
      {
        question: {
          fa: "اگر بعد از تحویل تغییری خواستم چه می‌شود؟",
          en: "What if I want changes after delivery?",
        },
        answer: {
          fa: "اصلاح خطاهای مدل رایگان است؛ تغییرات ناشی از تغییر ایده، پیش از انجام با هم هماهنگ می‌شود.",
          en: "Corrections of model errors are free; changes that come from a change of idea are agreed together before they are made.",
        },
      },
    ],
  },
];
