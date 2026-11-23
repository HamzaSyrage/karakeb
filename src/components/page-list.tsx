import Link from "next/link";
import type { Doc } from "@/lib/content";

export function PageList({ pages }: { pages: Doc[] }) {
  return (
    <ul className="card-grid">
      {pages.map((page) => (
        <li key={page.href}>
          <Link href={page.href} className="card">
            <strong>{page.title}</strong>
            {page.description && <span>{page.description}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
