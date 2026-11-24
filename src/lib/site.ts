import homeConfig from "@/config/home.json";
import siteConfig from "@/config/site.json";

export interface Site {
  name: string;
  tagline: string;
  description: string;
  url: string;
  lang: string;
  dir: "ltr" | "rtl";
  locale: string;
  keywords: string[];
  nav: { label: string; href: string }[];
  footer: { text: string; links: { label: string; href: string }[] };
  repo?: { url: string; branch: string };
  labels: Record<string, string>;
}

export interface Home {
  eyebrow?: string;
  title: string;
  subtitle: string;
  command?: string;
  actions: { label: string; href: string; primary?: boolean }[];
  docsHeading: string;
  articlesHeading: string;
  articlesCount: number;
}

export const getSite = () => siteConfig as Site;
export const getHome = () => homeConfig as Home;
