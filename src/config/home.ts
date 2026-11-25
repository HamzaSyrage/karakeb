import type { Locale } from "@/lib/locale";
import type { Home } from "@/lib/site";

const homeConfig: Record<Locale, Home> = {
  en: {
    eyebrow: "Karakeb",
    title: "Learn Linux by reading what people actually use.",
    subtitle:
      "Short, honest docs on the shell, scripting and programming languages. Anyone can add a page by dropping a file in a folder.",
    command: "man karakeb",
    actions: [
      { label: "Read the docs", href: "/docs", primary: true },
      { label: "Write a page", href: "/docs/contributing" },
    ],
    docsHeading: "Browse the docs",
    articlesHeading: "Latest articles",
    articlesCount: 3,
  },
  ar: {
    eyebrow: "كراكيب",
    title: "تعلّم لينكس من تجارب الناس الحقيقية.",
    subtitle:
      "وثائق قصيرة وصادقة عن الطرفية والسكربتات ولغات البرمجة. أي شخص يستطيع إضافة صفحة بإسقاط ملف في مجلد.",
    command: "man karakeb",
    actions: [
      { label: "اقرأ الوثائق", href: "/docs", primary: true },
      { label: "اكتب صفحة", href: "/docs/contributing" },
    ],
    docsHeading: "تصفّح الوثائق",
    articlesHeading: "أحدث المقالات",
    articlesCount: 3,
  },
};

export default homeConfig;
