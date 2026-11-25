import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { Search } from "@/components/search";
import { ThemeToggle } from "@/components/theme-toggle";
import { localeHref, type Locale } from "@/lib/locale";
import { getSite } from "@/lib/site";

export function Header({ locale }: { locale: Locale }) {
  const site = getSite(locale);
  const { labels } = site;
  const nav = site.nav.map((item) => ({ ...item, href: localeHref(locale, item.href) }));

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href={`/${locale}`} className="logo">
          {site.name.toLowerCase()}
        </Link>
        <nav className="main-nav" aria-label={labels.mainNav}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <MobileNav items={nav} label={labels.menu} />
          <Search
            locale={locale}
            label={labels.search}
            placeholder={labels.searchPlaceholder}
            empty={labels.noResults}
          />
          <LocaleSwitcher
            locale={locale}
            label={labels.language}
            targetLabel={labels.otherLanguage}
          />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
