import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleList } from "@/components/article-list";
import { getArticles, getSite, getTags } from "@/lib/content";
import { tagSlug } from "@/lib/format";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ tag: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => getTags().map((tag) => ({ tag: tagSlug(tag) }));

const resolve = (slug: string) => getTags().find((tag) => tagSlug(tag) === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const name = resolve(tag);
  if (!name) return {};
  return pageMeta({
    title: `${getSite().labels.tagged} ${name}`,
    path: `/tags/${tag}`,
  });
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const name = resolve(tag);
  if (!name) notFound();

  const articles = getArticles().filter((article) => article.tags.includes(name));

  return (
    <div className="container narrow">
      <header className="page-header">
        <h1>
          {getSite().labels.tagged} {name}
        </h1>
      </header>
      <ArticleList articles={articles} />
    </div>
  );
}
