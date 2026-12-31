import type { Locale } from "./types";

export interface Dictionary {
  home: string;
  works: string;
  allWorks: string;
  about: string;
  aboutMe: string;
  contact: string;
  startProject: string;
  viewWorks: string;
  selectedWorks: string;
  close: string;
  previous: string;
  next: string;
  previousWork: string;
  nextWork: string;
  viewWork: string;
  viewDetails: string;
  all: string;
  filterBy: string;
  noWorks: string;
  services: string;
  process: string;
  testimonials: string;
  faq: string;
  tools: string;
  moreAbout: string;
  backToWorks: string;
  menu: string;
  formName: string;
  formEmail: string;
  formType: string;
  formMessage: string;
  formSend: string;
  formHint: string;
  formSending: string;
  formSuccess: string;
  formError: string;
  formTypes: string[];
  whatsapp: string;
  telegram: string;
  emailLabel: string;
  instagram: string;
  pinterest: string;
  linkedin: string;
  xLabel: string;
  socialLinks: string;
  rights: string;
  designOnly: string;
  metaTitle: string;
  metaDescription: string;
  worksMetaTitle: string;
  worksMetaDescription: string;
  aboutMetaTitle: string;
  aboutMetaDescription: string;
  eyebrowSelected: string;
  eyebrowWorks: string;
  eyebrowAbout: string;
  eyebrowServices: string;
  eyebrowTestimonials: string;
  eyebrowFaq: string;
  worksCount: string;
  filterCategory: string;
  filterMaterial: string;
  filterAudience: string;
  clearFilters: string;
  formNamePlaceholder: string;
  formEmailPlaceholder: string;
  formMessagePlaceholder: string;
  requiredMark: string;
  results: string;
  formPhone: string;
  formPhonePlaceholder: string;
  formTypePlaceholder: string;
  optional: string;
  zoom: string;
  zoomIn: string;
  zoomOut: string;
  views: string;
  categoryLabel: string;
  yearLabel: string;
  contactIntro: string;
  journal: string;
  eyebrowJournal: string;
  journalIntro: string;
  readArticle: string;
  backToJournal: string;
  journalMetaTitle: string;
  journalMetaDescription: string;
  noArticles: string;
}

export const dictionary: Record<Locale, Dictionary> = {
  fa: {
    home: "خانه",
    works: "نمونه‌کارها",
    allWorks: "همه نمونه‌کارها",
    about: "درباره",
    aboutMe: "درباره من",
    contact: "تماس",
    startProject: "شروع یک پروژه",
    viewWorks: "دیدن نمونه‌کارها",
    selectedWorks: "آثار منتخب",
    close: "بستن",
    previous: "قبلی",
    next: "بعدی",
    previousWork: "اثر قبلی",
    nextWork: "اثر بعدی",
    viewWork: "مشاهدهٔ اثر",
    viewDetails: "جزئیات اثر",
    all: "همه",
    filterBy: "فیلتر بر اساس دسته‌بندی",
    noWorks: "در این دسته‌بندی اثری نیست.",
    services: "خدمات طراحی",
    process: "روند کار",
    testimonials: "نظر مشتری‌ها",
    faq: "پرسش‌های پرتکرار",
    tools: "ابزارها",
    moreAbout: "بیشتر درباره من",
    backToWorks: "بازگشت به نمونه‌کارها",
    menu: "منو",
    formName: "نام شما",
    formEmail: "ایمیل شما",
    formType: "نوع پروژه",
    formMessage: "دربارهٔ پروژه‌تان بنویسید",
    formSend: "ارسال پیام",
    formHint: "پیام شما همین‌جا ثبت می‌شود و مستقیم به دستم می‌رسد.",
    formSending: "در حال ارسال…",
    formSuccess: "پیام شما ثبت شد. به‌زودی پاسخ می‌دهم.",
    formError: "ارسال ناموفق بود. لطفاً دوباره تلاش کنید یا از واتساپ پیام بدهید.",
    formTypes: ["طراحی", "مدل‌سازی", "مشاوره"],
    whatsapp: "واتساپ",
    telegram: "تلگرام",
    emailLabel: "ایمیل",
    instagram: "اینستاگرام",
    pinterest: "پینترست",
    linkedin: "لینکدین",
    xLabel: "ایکس (توییتر)",
    socialLinks: "شبکه‌های اجتماعی و راه‌های تماس",
    rights: "تمامی حقوق آثار محفوظ است.",
    designOnly: "طراحی و مدل‌سازی سه‌بعدی جواهرات",
    metaTitle: "رضا احمدنیان | طراح جواهرات و مدل‌سازی سه‌بعدی",
    metaDescription:
      "رضا احمدنیان، طراح جواهرات از سال ۱۳۸۸؛ طراحی انگشتر سفارشی، مدل‌سازی سه‌بعدی جواهرات و خدمات CAD با MatrixGold، Rhino و ZBrush برای برندها و پروژه‌های شخصی.",
    worksMetaTitle: "نمونه‌کارهای طراحی جواهرات | رضا احمدنیان",
    worksMetaDescription:
      "نمونه‌کارهای رضا احمدنیان در طراحی و مدل‌سازی سه‌بعدی جواهرات؛ طراحی انگشتر سفارشی، گردنبند، آویز و قطعه‌های جواهر آمادهٔ تولید.",
    aboutMetaTitle: "درباره رضا احمدنیان | طراح جواهرات",
    aboutMetaDescription:
      "رضا احمدنیان، طراح جواهرات، مدل‌ساز سه‌بعدی و طلاساز از سال ۱۳۸۸؛ همکاری با برندهایی در ایران و خارج از ایران و ارائهٔ خدمات طراحی، مدل‌سازی و مشاوره.",
    eyebrowSelected: "نمونه‌کارها",
    eyebrowWorks: "پورتفولیو",
    eyebrowAbout: "طراح جواهرات",
    eyebrowServices: "چه کاری انجام می‌دهم",
    eyebrowTestimonials: "بازخورد مشتری‌ها",
    eyebrowFaq: "پاسخ پرسش‌ها",
    worksCount: "اثر",
    filterCategory: "نوع قطعه",
    filterMaterial: "جنس و سنگ",
    filterAudience: "مخاطب",
    clearFilters: "حذف فیلترها",
    formNamePlaceholder: "مثلاً سارا محمدی",
    formEmailPlaceholder: "you@example.com",
    formMessagePlaceholder: "ایده، ابعاد تقریبی و زمان‌بندی پروژه را بنویسید…",
    requiredMark: "پر کردن این فیلد لازم است",
    results: "نتایج نمونه‌کارها",
    formPhone: "شماره تماس",
    formPhonePlaceholder: "+98 912 000 0000",
    formTypePlaceholder: "نوع پروژه را انتخاب کنید",
    optional: "اختیاری",
    zoom: "بزرگ‌نمایی",
    zoomIn: "بزرگ‌نمایی تصویر",
    zoomOut: "کوچک‌نمایی تصویر",
    views: "نما",
    categoryLabel: "دسته‌بندی",
    yearLabel: "سال",
    contactIntro: "برای پروژهٔ طراحی یا مدل‌سازی سه‌بعدی، ایمیل یا واتساپ سریع‌ترین راه است.",
    journal: "ژورنال",
    eyebrowJournal: "نوشته‌ها",
    journalIntro: "نوشته‌هایی دربارهٔ طراحی و مدل‌سازی سه‌بعدی جواهرات؛ ساده و کاربردی، از تجربهٔ کار.",
    readArticle: "خواندن مقاله",
    backToJournal: "بازگشت به ژورنال",
    journalMetaTitle: "ژورنال طراحی و مدل‌سازی سه‌بعدی جواهرات | رضا احمدنیان",
    journalMetaDescription:
      "نوشته‌های رضا احمدنیان دربارهٔ طراحی جواهرات، مدل‌سازی سه‌بعدی و خدمات CAD جواهرات؛ مراحل کار، فایل‌های STL و 3DM و نکته‌های کاربردی برای برندها و سفارش شخصی.",
    noArticles: "هنوز مقاله‌ای منتشر نشده است.",
  },
  en: {
    home: "Home",
    works: "Works",
    allWorks: "All works",
    about: "About",
    aboutMe: "About me",
    contact: "Contact",
    startProject: "Start a project",
    viewWorks: "View works",
    selectedWorks: "Selected works",
    close: "Close",
    previous: "Previous",
    next: "Next",
    previousWork: "Previous work",
    nextWork: "Next work",
    viewWork: "View work",
    viewDetails: "View details",
    all: "All",
    filterBy: "Filter by category",
    noWorks: "No works in this category yet.",
    services: "Design services",
    process: "Process",
    testimonials: "Kind words",
    faq: "Frequently asked questions",
    tools: "Tools",
    moreAbout: "More about me",
    backToWorks: "Back to all works",
    menu: "Menu",
    formName: "Your name",
    formEmail: "Your email",
    formType: "Project type",
    formMessage: "Tell me about your project",
    formSend: "Send message",
    formHint: "Your message is submitted right here and reaches me directly.",
    formSending: "Sending…",
    formSuccess: "Your message has been received. I will reply soon.",
    formError: "Sending failed. Please try again, or message me on WhatsApp.",
    formTypes: ["Design", "3D Modeling", "Consultation"],
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    emailLabel: "Email",
    instagram: "Instagram",
    pinterest: "Pinterest",
    linkedin: "LinkedIn",
    xLabel: "X (Twitter)",
    socialLinks: "Social media and contact links",
    rights: "All rights reserved.",
    designOnly: "Jewelry design & 3D modeling",
    metaTitle: "Reza Ahmadnian | Jewelry Designer & 3D Jewelry Modeling",
    metaDescription:
      "Reza Ahmadnian is a jewelry designer working since 2009, offering custom ring design, 3D jewelry modeling and jewelry CAD services in MatrixGold, Rhino and ZBrush.",
    worksMetaTitle: "Jewelry Design Portfolio | Reza Ahmadnian",
    worksMetaDescription:
      "Jewelry design portfolio by Reza Ahmadnian: custom ring design, necklaces, pendants and production-ready 3D jewelry CAD models.",
    aboutMetaTitle: "About Reza Ahmadnian | Jewelry Designer",
    aboutMetaDescription:
      "About Reza Ahmadnian, jewelry designer, 3D modeler and goldsmith since 2009, collaborating with brands in Iran and abroad; design, modeling and consultation services.",
    eyebrowSelected: "Portfolio",
    eyebrowWorks: "Portfolio",
    eyebrowAbout: "Jewelry designer",
    eyebrowServices: "What I do",
    eyebrowTestimonials: "Client feedback",
    eyebrowFaq: "Answers",
    worksCount: "works",
    filterCategory: "Piece type",
    filterMaterial: "Material & stones",
    filterAudience: "Audience",
    clearFilters: "Clear filters",
    formNamePlaceholder: "e.g. Sarah Smith",
    formEmailPlaceholder: "you@example.com",
    formMessagePlaceholder: "Your idea, approximate dimensions and timeline…",
    requiredMark: "required",
    results: "Filtered works",
    formPhone: "Phone",
    formPhonePlaceholder: "+98 …",
    formTypePlaceholder: "Choose a project type",
    optional: "optional",
    zoom: "Zoom",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    views: "views",
    categoryLabel: "Category",
    yearLabel: "Year",
    contactIntro: "For a design or 3D modeling project, email or WhatsApp is the fastest way to reach me.",
    journal: "Journal",
    eyebrowJournal: "Journal",
    journalIntro: "Notes on jewelry design and 3D jewelry modeling — plain, practical, from the work itself.",
    readArticle: "Read article",
    backToJournal: "Back to journal",
    journalMetaTitle: "Jewelry Design & 3D Modeling Journal | Reza Ahmadnian",
    journalMetaDescription:
      "Articles by Reza Ahmadnian on jewelry design, 3D jewelry modeling and jewelry CAD services: process, STL and 3DM deliverables, and practical notes for brands and custom projects.",
    noArticles: "No articles published yet.",
  },
};
