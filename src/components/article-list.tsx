import Link from "next/link";
import { type Article, getSite } from "@/lib/content";
import { formatDate, tagSlug } from "@/lib/format";

export function ArticleList({ articles }: { articles: Article[] }) {
  const { lang, labels } = getSite();

  return (
    <ul className="article-list">
      {articles.map((article) => (
        <li key={article.slug}>
          <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
          <div>
            <Link href={article.href}>{article.title}</Link>
            {article.description && <p>{article.description}</p>}
            {article.tags.length > 0 && (
              <p className="tags">
                {article.tags.map((tag) => (
                  <Link key={tag} href={`/tags/${tagSlug(tag)}`}>
                    {tag}
                  </Link>
                ))}
              </p>
            )}
          </div>
          <span className="muted">
            {article.minutes} {labels.minRead}
          </span>
        </li>
      ))}
    </ul>
  );
}
