import type { Metadata } from "next";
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

export const pageMeta = ({
  title,
  description,
  path,
  type = "website",
  published,
  modified,
  tags,
  image = "/og/site",
}: MetaInput): Metadata => {
  const site = getSite();
  const text = description || site.description;
  const full = title ? `${title} | ${site.name}` : site.name;
  return {
    title,
    description: text,
    keywords: tags,
    alternates: {
      canonical: path,
      types: {
        "text/markdown": path === "/" ? "/index.md" : `${path}.md`,
        "application/rss+xml": "/feed.xml",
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

export const absolute = (href: string) => new URL(href, getSite().url).toString();

export const articleSchema = (input: {
  title: string;
  description: string;
  href: string;
  published?: string;
  modified?: string;
  author?: string;
  type?: "Article" | "TechArticle";
}) => {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "Article",
    headline: input.title,
    description: input.description,
    url: absolute(input.href),
    mainEntityOfPage: absolute(input.href),
    datePublished: input.published,
    dateModified: input.modified ?? input.published,
    inLanguage: site.lang,
    author: { "@type": input.author ? "Person" : "Organization", name: input.author ?? site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
};

export const breadcrumbSchema = (items: { title: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.title,
    item: absolute(item.href),
  })),
});

export const websiteSchema = () => {
  const site = getSite();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    description: site.description,
    url: site.url,
    inLanguage: site.lang,
  };
};
