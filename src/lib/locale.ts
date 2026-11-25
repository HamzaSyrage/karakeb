export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

const isAsset = (href: string) =>
  href.startsWith("/images/") ||
  href.startsWith("/downloads/") ||
  href.startsWith("/og/") ||
  href.startsWith("/_next/") ||
  href === "/icon.svg" ||
  href === "/favicon.ico";

export const localeHref = (locale: Locale, href: string) => {
  if (!href || !href.startsWith("/") || href.startsWith("//")) return href;
  if (href === `/${locale}` || href.startsWith(`/${locale}/`)) return href;
  if (isAsset(href)) return href;
  return `/${locale}${href === "/" ? "" : href}`;
};

export const switchLocaleHref = (pathname: string, locale: Locale) => {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length && isLocale(parts[0])) {
    parts[0] = locale;
  } else {
    parts.unshift(locale);
  }
  return `/${parts.join("/")}`;
};
