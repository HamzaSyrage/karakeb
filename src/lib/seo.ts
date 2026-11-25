import type { Metadata } from "next";
import { type Locale, localeHref, locales, switchLocaleHref } from "@/lib/locale";
import { getSite } from "@/lib/site";

interface MetaInput {
  title?: string;
  description?: string;
  path: string;
  type?: "website" | "article";
  published?: string;
  modified?: string;
  tags?: string[];
  image?: string;
}

const markdownPath = (locale: Locale, path: string) =>
  `/${locale}${path === "/" ? "/index" : path}.md`;

export const pageMeta = (
  locale: Locale,
  {
    title,
    description,
    path,
    type = "website",
    published,
    modified,
    tags,
    image = "/og/site",
  }: MetaInput,
): Metadata => {
  const site = getSite(locale);
  const text = description || site.description;
  const full = title ? `${title} | ${site.name}` : site.name;
  const languages = Object.fromEntries(
    locales.map((code) => [getSite(code).lang, switchLocaleHref(path, code)]),
  );

  return {
    title,
    description: text,
    keywords: tags,
    alternates: {
      canonical: path,
      languages: { ...languages, "x-default": switchLocaleHref(path, "en") },
      types: {
        "text/markdown": markdownPath(locale, path),
        "application/rss+xml": `/${locale}/feed.xml`,
      },
    },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: full,
      description: text,
      images: [{ url: image, width: 1200, height: 630, alt: full }],
      ...(type === "article" && {
        publishedTime: published,
        modifiedTime: modified ?? published,
        tags,
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description: text,
      images: [image],
    },
  };
};

export const absolute = (href: string, base = getSite("en").url) =>
  new URL(href, base).toString();

export const articleSchema = (
  locale: Locale,
  input: {
    title: string;
    description: string;
    href: string;
    published?: string;
    modified?: string;
    author?: string;
    type?: "Article" | "TechArticle";
  },
) => {
  const site = getSite(locale);
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "Article",
    headline: input.title,
    description: input.description,
    url: absolute(input.href, site.url),
    mainEntityOfPage: absolute(input.href, site.url),
    datePublished: input.published,
    dateModified: input.modified ?? input.published,
    inLanguage: site.lang,
    author: { "@type": input.author ? "Person" : "Organization", name: input.author ?? site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
};

export const breadcrumbSchema = (
  locale: Locale,
  items: { title: string; href: string }[],
) => {
  const { url } = getSite(locale);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      item: absolute(item.href, url),
    })),
  };
};

export const websiteSchema = (locale: Locale) => {
  const site = getSite(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    description: site.description,
    url: localeHref(locale, "/"),
    inLanguage: site.lang,
  };
};
