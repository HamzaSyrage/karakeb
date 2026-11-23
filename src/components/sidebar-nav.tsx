"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

  return (
    <aside className="sidebar">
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
