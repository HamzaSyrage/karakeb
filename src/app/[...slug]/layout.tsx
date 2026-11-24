import { SidebarNav } from "@/components/sidebar-nav";
import { getSection, toNav } from "@/lib/content";
import { getSite } from "@/lib/site";

type Props = { children: React.ReactNode; params: Promise<{ slug: string[] }> };

export default async function ContentLayout({ children, params }: Props) {
  const { slug } = await params;
  const section = getSection(slug);

  if (!section?.items?.length) {
    return <div className="container page">{children}</div>;
  }

  return (
    <div className="container docs">
      <SidebarNav items={toNav([section])} label={getSite().labels.menu} />
      <div className="docs-main">{children}</div>
    </div>
  );
}
