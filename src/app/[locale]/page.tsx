import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageList } from "@/components/page-list";
import { PostList } from "@/components/post-list";
import { getLatest, getTree } from "@/lib/content";
import { isLocale, localeHref } from "@/lib/locale";
import { pageMeta } from "@/lib/seo";
import { getHome, getSite } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const site = getSite(locale);
  return {
    ...pageMeta(locale, {
      path: `/${locale}`,
      description: site.description,
      image: `/og/${locale}/index`,
    }),
    title: { absolute: `${site.name} | ${site.tagline}` },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const home = getHome(locale);
  const sections = getTree(locale)
    .filter((entry) => entry.items?.length)
    .map((entry) => entry.page);
  const latest = getLatest(locale, home.articlesCount);

  return (
    <div className="container">
      <section className="hero">
        {home.eyebrow && <p className="eyebrow">{home.eyebrow}</p>}
        <h1>{home.title}</h1>
        <p className="lead">{home.subtitle}</p>
        {home.command && (
          <p className="command">
            <span aria-hidden>$</span> {home.command}
          </p>
        )}
        <div className="actions">
          {home.actions.map((action) => (
            <Link
              key={action.href}
              href={localeHref(locale, action.href)}
              className={action.primary ? "button primary" : "button"}
            >
              {action.label}
            </Link>
          ))}
        </div>
      </section>

      {sections.length > 0 && (
        <section className="block">
          <h2>{home.docsHeading}</h2>
          <PageList pages={sections} />
        </section>
      )}

      {latest.length > 0 && (
        <section className="block">
          <h2>{home.articlesHeading}</h2>
          <PostList pages={latest} locale={locale} />
        </section>
      )}
    </div>
  );
}
