import type { Locale } from "@/lib/locale";
import { getSite } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const { footer, name } = getSite(locale);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {name}. {footer.text}
        </p>
        <nav aria-label="Footer">
          {footer.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
