import { REPO_URL, SITE_URL } from "@/config/const";
import type { Locale } from "@/lib/locale";
import type { Site } from "@/lib/site";

const siteConfig: Record<Locale, Site> = {
  en: {
    name: "Karakeb",
    tagline: "Community docs for Linux people",
    description:
      "Guides, references and articles about Linux, the shell and programming, written and maintained by the Karakeb community.",
    url: SITE_URL,
    lang: "en",
    dir: "ltr",
    locale: "en_US",
    keywords: [
      "linux",
      "bash",
      "shell",
      "programming",
      "documentation",
      "open source",
    ],
    nav: [
      { label: "Docs", href: "/docs" },
      { label: "Articles", href: "/articles" },
      { label: "About", href: "/about" },
    ],
    footer: {
      text: "Written by the community, for everyone.",
      links: [
        { label: "GitHub", href: REPO_URL },
        { label: "RSS", href: "/en/feed.xml" },
      ],
    },
    repo: {
      url: REPO_URL,
      branch: "main",
    },
    labels: {
      search: "Search",
      searchPlaceholder: "Search docs and articles",
      noResults: "Nothing found. Try different words.",
      menu: "Menu",
      mainNav: "Main",
      onThisPage: "On this page",
      inThisSection: "In this section",
      editPage: "Edit this page",
      updated: "Updated",
      previous: "Previous",
      next: "Next",
      minRead: "min read",
      notFoundTitle: "This page does not exist",
      notFoundText: "The link may be old, or the page was moved.",
      backHome: "Back to home",
      pages: "Pages",
      language: "Language",
      languageName: "English",
      otherLanguage: "العربية",
    },
  },
  ar: {
    name: "كراكيب",
    tagline: "توثيق مجتمعي لمستخدمي لينكس",
    description:
      "أدلة ومراجع ومقالات عن لينكس والطرفية والبرمجة، يكتبها ويصونها مجتمع كراكيب.",
    url: SITE_URL,
    lang: "ar",
    dir: "rtl",
    locale: "ar_SY",
    keywords: [
      "لينكس",
      "باش",
      "الطرفية",
      "البرمجة",
      "توثيق",
      "مصادر مفتوحة",
    ],
    nav: [
      { label: "الوثائق", href: "/docs" },
      { label: "المقالات", href: "/articles" },
      { label: "حول", href: "/about" },
    ],
    footer: {
      text: "كتبه المجتمع، للجميع.",
      links: [
        { label: "GitHub", href: REPO_URL },
        { label: "RSS", href: "/ar/feed.xml" },
      ],
    },
    repo: {
      url: REPO_URL,
      branch: "main",
    },
    labels: {
      search: "بحث",
      searchPlaceholder: "ابحث في الوثائق والمقالات",
      noResults: "لا يوجد شيء. جرّب كلمات أخرى.",
      menu: "القائمة",
      mainNav: "التنقل الرئيسي",
      onThisPage: "في هذه الصفحة",
      inThisSection: "في هذا القسم",
      editPage: "عدّل هذه الصفحة",
      updated: "حُدّثت",
      previous: "السابق",
      next: "التالي",
      minRead: "دقيقة قراءة",
      notFoundTitle: "هذه الصفحة غير موجودة",
      notFoundText: "قد يكون الرابط قديماً أو نُقلت الصفحة.",
      backHome: "العودة إلى الرئيسية",
      pages: "صفحات",
      language: "اللغة",
      languageName: "العربية",
      otherLanguage: "English",
    },
  },
};

export default siteConfig;
