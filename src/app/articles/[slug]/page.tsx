import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { editUrl, getArticle, getArticles, getSite } from "@/lib/content";
import { formatDate, tagSlug } from "@/lib/format";
import { renderMarkdown } from "@/lib/mdx";
import { articleSchema, breadcrumbSchema, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  getArticles().map((article) => ({ slug: article.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMeta({
    title: article.title,
    description: article.description,
    path: article.href,
    type: "article",
    published: article.date,
    modified: article.updated,
    tags: article.tags,
    image: `/og/articles/${article.slug}`,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const { labels, lang } = getSite();
  const content = await renderMarkdown(article.body, article.format);
  const edit = editUrl(article.file);

  return (
    <div className="container narrow">
      <JsonLd
        data={[
          articleSchema({
            title: article.title,
            description: article.description,
            href: article.href,
            published: article.date,
            modified: article.updated,
            author: article.author,
          }),
          breadcrumbSchema([
            { title: labels.articles, href: "/articles" },
            { title: article.title, href: article.href },
          ]),
        ]}
      />
      <article>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/articles">{labels.articles}</Link>
        </nav>
        <header className="page-header">
          <h1>{article.title}</h1>
          {article.description && <p className="lead">{article.description}</p>}
          <p className="muted meta">
            <time dateTime={article.date}>{formatDate(article.date, lang)}</time>
            {article.author && <span>{article.author}</span>}
            <span>
              {article.minutes} {labels.minRead}
            </span>
          </p>
        </header>
        <div className="prose">{content}</div>
        <footer className="doc-footer">
          {article.tags.length > 0 && (
            <p className="tags">
              {article.tags.map((tag) => (
                <Link key={tag} href={`/tags/${tagSlug(tag)}`}>
                  {tag}
                </Link>
              ))}
            </p>
          )}
          {edit && (
            <p className="muted">
              <a href={edit} target="_blank" rel="noopener noreferrer">
                {labels.editPage}
              </a>
            </p>
          )}
        </footer>
      </article>
    </div>
  );
}
