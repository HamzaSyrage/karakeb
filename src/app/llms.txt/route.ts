import { getArticles, getEntries, getSite } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const site = getSite();
  const line = (title: string, href: string, description: string) =>
    `- [${title}](${site.url}${href})${description ? `: ${description}` : ""}`;

  const docs = getEntries()
    .filter((entry) => entry.page.file)
    .map(({ page }) => line(page.title, page.href, page.description));
  const articles = getArticles().map((article) =>
    line(article.title, article.href, article.description),
  );

  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    `## ${site.labels.docs}`,
    docs.join("\n"),
    `## ${site.labels.articles}`,
    articles.join("\n"),
  ].join("\n\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
