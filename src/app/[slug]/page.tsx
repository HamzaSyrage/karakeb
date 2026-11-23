import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { editUrl, getPage, getPages, getSite } from "@/lib/content";
import { renderMarkdown } from "@/lib/mdx";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => getPages().map((page) => ({ slug: page.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) return {};
  return pageMeta({ title: page.title, description: page.description, path: page.href });
}

export default async function StaticPage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  const content = await renderMarkdown(page.body, page.format);
  const edit = editUrl(page.file);

  return (
    <div className="container narrow">
      <article>
        <header className="page-header">
          <h1>{page.title}</h1>
          {page.description && <p className="lead">{page.description}</p>}
        </header>
        <div className="prose">{content}</div>
        {edit && (
          <footer className="doc-footer">
            <p className="muted">
              <a href={edit} target="_blank" rel="noopener noreferrer">
                {getSite().labels.editPage}
              </a>
            </p>
          </footer>
        )}
      </article>
    </div>
  );
}
