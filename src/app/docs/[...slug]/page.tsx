import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageList } from "@/components/page-list";
import { Toc } from "@/components/toc";
import {
  editUrl,
  findEntry,
  getEntries,
  getNeighbours,
  getSite,
  getTrail,
} from "@/lib/content";
import { formatDate } from "@/lib/format";
import { renderMarkdown } from "@/lib/mdx";
import { articleSchema, breadcrumbSchema, pageMeta } from "@/lib/seo";
import { extractHeadings } from "@/lib/toc";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  getEntries().map((entry) => ({ slug: entry.page.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = findEntry(slug);
  if (!entry) return {};
  const { page } = entry;
  return pageMeta({
    title: page.title,
    description: page.description,
    path: page.href,
    type: "article",
    modified: page.updated,
    image: `/og/docs/${page.slug.join("/")}`,
  });
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const entry = findEntry(slug);
  if (!entry) notFound();

  const { page, items } = entry;
  const { labels, lang } = getSite();
  const content = page.body ? await renderMarkdown(page.body, page.format) : null;
  const { previous, next } = getNeighbours(page.href);
  const edit = editUrl(page.file);
  const trail = [{ title: labels.docs, href: "/docs" }, ...getTrail(page.slug)];

  return (
    <div className="doc">
      <JsonLd
        data={[
          articleSchema({
            title: page.title,
            description: page.description,
            href: page.href,
            modified: page.updated,
            type: "TechArticle",
          }),
          breadcrumbSchema([...trail, { title: page.title, href: page.href }]),
        ]}
      />
      <article className="doc-article">
        <nav className="crumbs" aria-label="Breadcrumb">
          {trail.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.title}
            </Link>
          ))}
        </nav>
        <header>
          <h1>{page.title}</h1>
          {page.description && <p className="lead">{page.description}</p>}
        </header>
        {content && <div className="prose">{content}</div>}
        {items && items.length > 0 && (
          <section className="block">
            {content && <h2>{labels.inThisSection}</h2>}
            <PageList pages={items.map((item) => item.page)} />
          </section>
        )}
        <footer className="doc-footer">
          <p className="muted">
            {page.updated && (
              <span>
                {labels.updated} {formatDate(page.updated, lang)}
              </span>
            )}
            {edit && (
              <a href={edit} target="_blank" rel="noopener noreferrer">
                {labels.editPage}
              </a>
            )}
          </p>
          {(previous || next) && (
            <nav className="pager" aria-label="Pager">
              {previous ? (
                <Link href={previous.href} rel="prev">
                  <small>{labels.previous}</small>
                  {previous.title}
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link href={next.href} rel="next">
                  <small>{labels.next}</small>
                  {next.title}
                </Link>
              )}
            </nav>
          )}
        </footer>
      </article>
      <Toc headings={extractHeadings(page.body)} title={labels.onThisPage} />
    </div>
  );
}
