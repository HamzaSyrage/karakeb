import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { PageList } from "@/components/page-list";
import { PostList } from "@/components/post-list";
import { Toc } from "@/components/toc";
import { editUrl, findEntry, getEntries, getNeighbours, getTrail } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { isLocale } from "@/lib/locale";
import { renderMarkdown } from "@/lib/mdx";
import { articleSchema, breadcrumbSchema, pageMeta } from "@/lib/seo";
import { getSite } from "@/lib/site";
import { extractHeadings } from "@/lib/toc";

type Props = { params: Promise<{ locale: string; slug: string[] }> };

export const dynamicParams = false;

export const generateStaticParams = ({ params }: { params: { locale: string } }) => {
  if (!isLocale(params.locale)) return [];
  return getEntries(params.locale).map((entry) => ({ slug: entry.page.slug }));
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const entry = findEntry(locale, slug);
  if (!entry) return {};
  const { page } = entry;
  return pageMeta(locale, {
    title: page.title,
    description: page.description,
    path: page.href,
    type: page.date ? "article" : "website",
    published: page.date,
    modified: page.updated,
    tags: page.tags,
    image: `/og/${locale}/${page.slug.join("/")}`,
  });
}

export default async function ContentPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const entry = findEntry(locale, slug);
  if (!entry) notFound();

  const { page, items } = entry;
  const { labels, lang } = getSite(locale);
  const content = page.body ? await renderMarkdown(page.body, page.format, locale) : null;
  const { previous, next } = getNeighbours(locale, page.slug);
  const edit = editUrl(locale, page.file);
  const trail = getTrail(locale, page.slug);
  const children = items?.map((item) => item.page) ?? [];
  const dated = children.some((child) => child.date);

  return (
    <div className="doc">
      <JsonLd
        data={[
          articleSchema(locale, {
            title: page.title,
            description: page.description,
            href: page.href,
            published: page.date,
            modified: page.updated,
            author: page.author,
            type: page.date ? "Article" : "TechArticle",
          }),
          ...(trail.length ? [breadcrumbSchema(locale, [...trail, page])] : []),
        ]}
      />
      <article className="doc-article">
        {trail.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {trail.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.title}
              </Link>
            ))}
          </nav>
        )}
        <header>
          <h1>{page.title}</h1>
          {page.description && <p className="lead">{page.description}</p>}
          {page.file && (
            <p className="muted meta">
              {page.date && <time dateTime={page.date}>{formatDate(page.date, lang)}</time>}
              {page.author && <span>{page.author}</span>}
              <span>
                {page.minutes} {labels.minRead}
              </span>
            </p>
          )}
        </header>
        {content && <div className="prose">{content}</div>}
        {children.length > 0 && (
          <section className="block">
            {content && <h2>{labels.inThisSection}</h2>}
            {dated ? <PostList pages={children} locale={locale} /> : <PageList pages={children} />}
          </section>
        )}
        {page.file && (
          <footer className="doc-footer">
            {page.tags.length > 0 && (
              <p className="tags">
                {page.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </p>
            )}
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
        )}
      </article>
      <Toc headings={extractHeadings(page.body)} title={labels.onThisPage} />
    </div>
  );
}
