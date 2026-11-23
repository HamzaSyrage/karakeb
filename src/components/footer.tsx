import { getSite } from "@/lib/content";

export function Footer() {
  const { footer, name } = getSite();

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
