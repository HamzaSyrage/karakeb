"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { switchLocaleHref, type Locale } from "@/lib/locale";

export function LocaleSwitcher({
  locale,
  label,
  targetLabel,
}: {
  locale: Locale;
  label: string;
  targetLabel: string;
}) {
  const pathname = usePathname();
  const target: Locale = locale === "en" ? "ar" : "en";

  return (
    <Link
      href={switchLocaleHref(pathname, target)}
      hrefLang={target}
      className="locale-switch"
      aria-label={label}
      title={label}
    >
      {targetLabel}
    </Link>
  );
}
