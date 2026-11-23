import { SidebarNav } from "@/components/sidebar-nav";
import { getSite, getTree, toNav } from "@/lib/content";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const { labels } = getSite();

  return (
    <div className="container docs">
      <SidebarNav items={toNav(getTree())} label={labels.menu} />
      <div className="docs-main">{children}</div>
    </div>
  );
}
