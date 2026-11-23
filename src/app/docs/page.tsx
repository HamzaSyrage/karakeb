import type { Metadata } from "next";
import { PageList } from "@/components/page-list";
import { getSite, getTree } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const generateMetadata = (): Metadata => {
  const { labels } = getSite();
  return pageMeta({ title: labels.docs, description: labels.docsDescription, path: "/docs" });
};

export default function DocsIndex() {
  const { labels } = getSite();

  return (
    <article className="doc-article">
      <header>
        <h1>{labels.docs}</h1>
        <p className="lead">{labels.docsDescription}</p>
      </header>
      <PageList pages={getTree().map((entry) => entry.page)} />
    </article>
  );
}
