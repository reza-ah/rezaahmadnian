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
    metaTitle: "رضا احمدنیان | طراح جواهرات",
    metaDescription:
      "پورتفولیوی رضا احمدنیان، طراح جواهرات؛ طراحی و مدل‌سازی سه‌بعدی با MatrixGold، Rhino و ZBrush برای برندها و پروژه‌های شخصی.",
    worksMetaTitle: "نمونه‌کارها | رضا احمدنیان",
    worksMetaDescription:
      "همه نمونه‌کارهای طراحی و مدل‌سازی سه‌بعدی جواهرات رضا احمدنیان؛ انگشتر، گردنبند، دستبند و جواهر.",
    aboutMetaTitle: "درباره من | رضا احمدنیان",
    aboutMetaDescription:
      "دربارهٔ رضا احمدنیان، طراح جواهرات و مدل‌ساز سه‌بعدی با MatrixGold، Rhino و ZBrush.",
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
    metaTitle: "Reza Ahmadnian | Jewelry Designer",
    metaDescription:
      "Portfolio of Reza Ahmadnian, jewelry designer — jewelry design and 3D CAD modeling in MatrixGold, Rhino and ZBrush for brands and private commissions.",
    worksMetaTitle: "Works | Reza Ahmadnian",
    worksMetaDescription:
      "All jewelry design and 3D CAD works by Reza Ahmadnian — rings, necklaces, bracelets and jeweled pieces.",
    aboutMetaTitle: "About me | Reza Ahmadnian",
    aboutMetaDescription:
      "About Reza Ahmadnian, jewelry designer and 3D modeler working in MatrixGold, Rhino and ZBrush.",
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
  },
};
