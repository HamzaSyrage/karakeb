import type { Metadata } from "next";
import Link from "next/link";
import { PostList } from "@/components/post-list";
import { PageList } from "@/components/page-list";
import { getLatest, getTree } from "@/lib/content";
import { getHome, getSite } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const generateMetadata = (): Metadata => {
  const site = getSite();
  return {
    ...pageMeta({ path: "/", description: site.description }),
    title: { absolute: `${site.name} | ${site.tagline}` },
  };
};

export default function HomePage() {
  const home = getHome();
  const sections = getTree()
    .filter((entry) => entry.items?.length)
    .map((entry) => entry.page);
  const latest = getLatest(home.articlesCount);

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
              href={action.href}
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
          <PostList pages={latest} />
        </section>
      )}
    </div>
  );
}
