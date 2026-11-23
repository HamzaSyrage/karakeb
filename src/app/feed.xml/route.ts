import { getArticles, getSite } from "@/lib/content";

export const dynamic = "force-static";

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function GET() {
  const site = getSite();
  const items = getArticles()
    .map(
      (article) => `    <item>
      <title>${escape(article.title)}</title>
      <link>${site.url}${article.href}</link>
      <guid>${site.url}${article.href}</guid>
      <pubDate>${new Date(article.date).toUTCString()}</pubDate>
      <description>${escape(article.description)}</description>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${site.url}</link>
    <description>${escape(site.description)}</description>
    <language>${site.lang}</language>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
