"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isLocale } from "@/lib/locale";
import { getSite } from "@/lib/site";

export function NotFoundContent() {
  const pathname = usePathname();
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  const locale = isLocale(first) ? first : "en";
  const { labels } = getSite(locale);

  return (
    <div className="container hero">
      <p className="eyebrow">404</p>
      <h1>{labels.notFoundTitle}</h1>
      <p className="lead">{labels.notFoundText}</p>
      <div className="actions">
        <Link href={`/${locale}`} className="button primary">
          {labels.backHome}
        </Link>
      </div>
    </div>
  );
}
