"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/lib/content";

interface ListProps {
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
  depth?: number;
}

function NavList({ items, pathname, onNavigate, depth = 0 }: ListProps) {
  return (
    <ul data-depth={depth}>
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            data-group={item.items ? "" : undefined}
            aria-current={pathname === item.href ? "page" : undefined}
            onClick={onNavigate}
          >
            {item.title}
          </Link>
          {item.items && (
            <NavList
              items={item.items}
              pathname={pathname}
              onNavigate={onNavigate}
              depth={depth + 1}
            />
          )}
        </li>
      ))}
    </ul>
  );
}

export function SidebarNav({ items, label }: { items: NavItem[]; label: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const aside = asideRef.current;
    if (!aside) return;

    const reveal = () => {
      const active = aside.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!active) return;
      const box = aside.getBoundingClientRect();
      const item = active.getBoundingClientRect();
      aside.scrollTop += item.top - box.top - (box.height - item.height) / 2;
    };

    const frame = requestAnimationFrame(reveal);
    document.fonts?.ready.then(reveal).catch(() => {});

    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <aside className="sidebar" ref={asideRef}>
      <button
        type="button"
        className="sidebar-toggle"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <Menu size={16} />
        {label}
      </button>
      <nav className="sidebar-nav" data-open={open}>
        <NavList items={items} pathname={pathname} onNavigate={() => setOpen(false)} />
      </nav>
    </aside>
  );
}
