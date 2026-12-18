import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/ui";
import { SiteEditor } from "@/components/admin/site-editor";
import { mergeSection } from "@/lib/site/content";
import { siteDefaults, type SectionKey } from "@/lib/site/defaults";
import { localeMeta, locales } from "@/lib/site/locales";
import { sectionMeta } from "@/lib/site/schema";

export const metadata: Metadata = { title: "Сайт · редактирование" };

export default async function AdminSiteSectionPage({ params }: PageProps<"/admin/site/[section]">) {
  await requireRole("ADMIN");
  const { section } = await params;
  if (!Object.prototype.hasOwnProperty.call(siteDefaults, section)) notFound();
  const key = section as SectionKey;
  const row = await db.siteContent.findUnique({ where: { key } });
  const meta = sectionMeta[key];

  return (
    <>
      <PageHeader
        back={{ href: "/admin/site", label: "Сайт" }}
        title={meta.label}
        subtitle={meta.hint}
        actions={
          <div className="flex flex-wrap gap-2">
            {locales.map((l) => (
              <a key={l} href={`${localeMeta[l].path === "/" ? "" : localeMeta[l].path}/${meta.anchor ?? ""}`} target="_blank" rel="noreferrer" className="btn-secondary btn-sm">
                {localeMeta[l].chip} ↗
              </a>
            ))}
          </div>
        }
      />
      <SiteEditor section={key} initial={mergeSection(key, row?.data)} defaults={siteDefaults[key]} />
    </>
  );
}
