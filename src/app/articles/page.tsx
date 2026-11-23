import type { Metadata } from "next";
import { ArticleList } from "@/components/article-list";
import { getArticles, getSite } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const generateMetadata = (): Metadata => {
  const { labels } = getSite();
  return pageMeta({ title: labels.articles, description: labels.articlesDescription, path: "/articles" });
};

export default function ArticlesPage() {
  const { labels } = getSite();

  return (
    <div className="container narrow">
      <header className="page-header">
        <h1>{labels.articles}</h1>
        <p className="lead">{labels.articlesDescription}</p>
      </header>
      <ArticleList articles={getArticles()} />
    </div>
  );
}
