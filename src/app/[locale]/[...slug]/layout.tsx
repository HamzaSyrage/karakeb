import { notFound } from "next/navigation";
import { SidebarNav } from "@/components/sidebar-nav";
import { getSection, toNav } from "@/lib/content";
import { isLocale } from "@/lib/locale";
import { getSite } from "@/lib/site";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string[] }>;
};

export default async function ContentLayout({ children, params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const section = getSection(locale, slug);

  if (!section?.items?.length) {
    return <div className="container page">{children}</div>;
  }

  return (
    <div className="container docs">
      <SidebarNav items={toNav([section])} label={getSite(locale).labels.menu} />
      <div className="docs-main">{children}</div>
    </div>
  );
}
