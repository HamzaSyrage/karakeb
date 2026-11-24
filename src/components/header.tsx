import Link from "next/link";
import { MobileNav } from "@/components/mobile-nav";
import { Search } from "@/components/search";
import { ThemeToggle } from "@/components/theme-toggle";
import { getSite } from "@/lib/site";

export function Header() {
  const site = getSite();
  const { labels } = site;

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          {site.name.toLowerCase()}
        </Link>
        <nav className="main-nav" aria-label="Main">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <MobileNav items={site.nav} label={labels.menu} />
          <Search
            label={labels.search}
            placeholder={labels.searchPlaceholder}
            empty={labels.noResults}
          />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
