import type { Locale } from "./types";

export interface Dictionary {
  works: string;
  about: string;
  contact: string;
  startProject: string;
  scroll: string;
  selectedWorks: string;
  close: string;
  previous: string;
  next: string;
  viewWork: string;
  studio: string;
  rights: string;
  designOnly: string;
  metaTitle: string;
  metaDescription: string;
}

export const dictionary: Record<Locale, Dictionary> = {
  fa: {
    works: "آثار",
    about: "درباره",
    contact: "تماس",
    startProject: "شروع یک پروژه",
    scroll: "اسکرول",
    selectedWorks: "آثار منتخب",
    close: "بستن",
    previous: "قبلی",
    next: "بعدی",
    viewWork: "مشاهدهٔ اثر",
    studio: "استودیو آرل دیزاین",
    rights: "تمامی حقوق آثار محفوظ است.",
    designOnly: "طراحی و مدل‌سازی سه‌بعدی جواهرات",
    metaTitle: "رضا احمدنیان | طراح جواهرات",
    metaDescription:
      "پورتفولیوی رضا احمدنیان، طراح جواهرات؛ طراحی و مدل‌سازی سه‌بعدی با MatrixGold، Rhino و ZBrush برای برندها و پروژه‌های شخصی.",
  },
  en: {
    works: "Works",
    about: "About",
    contact: "Contact",
    startProject: "Start a project",
    scroll: "Scroll",
    selectedWorks: "Selected works",
    close: "Close",
    previous: "Previous",
    next: "Next",
    viewWork: "View work",
    studio: "Aurel Design Studio",
    rights: "All works reserved.",
    designOnly: "Jewelry design & 3D modeling",
    metaTitle: "Reza Ahmadnian | Jewelry Designer",
    metaDescription:
      "Portfolio of Reza Ahmadnian, jewelry designer — jewelry design and 3D CAD modeling in MatrixGold, Rhino and ZBrush for brands and private commissions.",
  },
};
