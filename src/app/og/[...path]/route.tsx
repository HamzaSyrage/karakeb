import { findEntry, getArticle, getArticles, getEntries, getSite } from "@/lib/content";
import { renderOg } from "@/lib/og";

type Context = { params: Promise<{ path: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () => [
  { path: ["site"] },
  ...getEntries().map((entry) => ({ path: ["docs", ...entry.page.slug] })),
  ...getArticles().map((article) => ({ path: ["articles", article.slug] })),
];

export async function GET(_: Request, { params }: Context) {
  const { path } = await params;
  const [kind, ...rest] = path;
  const site = getSite();
  const brand = site.url.replace(/^https?:\/\//, "");

  if (kind === "docs") {
    const entry = findEntry(rest);
    if (entry) return renderOg({ title: entry.page.title, kicker: site.labels.docs, brand });
  }

  if (kind === "articles") {
    const article = getArticle(rest[0]);
    if (article) return renderOg({ title: article.title, kicker: site.labels.articles, brand });
  }

  return renderOg({ title: site.tagline, kicker: `> ${site.name.toLowerCase()}`, brand });
}
