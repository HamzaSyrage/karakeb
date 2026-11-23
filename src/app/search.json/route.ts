import { getArticles, getEntries, getSite, plainText } from "@/lib/content";
import { extractHeadings } from "@/lib/toc";

export const dynamic = "force-static";

export function GET() {
  const { labels } = getSite();

  const docs = getEntries()
    .filter((entry) => entry.page.file)
    .map(({ page }) => ({
      title: page.title,
      href: page.href,
      group: labels.docs,
      description: page.description,
      headings: extractHeadings(page.body).map((heading) => heading.text).join(" "),
      text: plainText(page.body).slice(0, 2500),
    }));

  const articles = getArticles().map((article) => ({
    title: article.title,
    href: article.href,
    group: labels.articles,
    description: article.description,
    headings: extractHeadings(article.body).map((heading) => heading.text).join(" "),
    text: plainText(article.body).slice(0, 2500),
  }));

  return Response.json([...docs, ...articles]);
}
