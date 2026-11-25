import Link from "next/link";
import type { Doc } from "@/lib/content";
import { formatDate } from "@/lib/format";
import type { Locale } from "@/lib/locale";
import { getSite } from "@/lib/site";

export function PostList({ pages, locale }: { pages: Doc[]; locale: Locale }) {
  const { lang, labels } = getSite(locale);

  return (
    <ul className="post-list">
      {pages.map((page) => (
        <li key={page.href}>
          <time dateTime={page.date}>{page.date ? formatDate(page.date, lang) : ""}</time>
          <div>
            <Link href={page.href}>{page.title}</Link>
            {page.description && <p>{page.description}</p>}
            {page.tags.length > 0 && (
              <p className="tags">
                {page.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </p>
            )}
          </div>
          <span className="muted">
            {page.minutes} {labels.minRead}
          </span>
        </li>
      ))}
    </ul>
  );
}
