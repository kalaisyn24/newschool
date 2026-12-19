import Link from "next/link";
import type { Metadata } from "next";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";
import { PageHeader } from "@/components/ui";
import { formatDateTime } from "@/lib/format";
import { sectionKeys } from "@/lib/site/defaults";
import { localeMeta, locales } from "@/lib/site/locales";
import { sectionMeta } from "@/lib/site/schema";

export const metadata: Metadata = { title: "Сайт" };

export default async function AdminSitePage() {
  await requireRole("ADMIN");
  const rows = await db.siteContent.findMany({ select: { key: true, updatedAt: true } }).catch(() => []);
  const updated = new Map(rows.map((r) => [r.key, r.updatedAt]));

  return (
    <>
      <PageHeader
        title="Сайт"
        subtitle="Тексты, ссылки, фото и видео главной страницы. Каждое поле - сразу на трёх языках."
        actions={
          <div className="flex flex-wrap gap-2">
            {locales.map((l) => (
              <a key={l} href={localeMeta[l].path} target="_blank" rel="noreferrer" className="btn-secondary btn-sm">
                Открыть {localeMeta[l].chip} ↗
              </a>
            ))}
          </div>
        }
      />

      <Link
        href="/admin/site/settings"
        className="mb-5 flex items-start gap-4 rounded-2xl border border-brand-300 bg-brand-100/60 p-4 transition hover:bg-brand-100 sm:p-5"
      >
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-slate-900">Ссылки на соцсети, телефон и адрес</p>
          <p className="mt-0.5 text-sm text-slate-600">Telegram, Instagram, YouTube, WhatsApp, e-mail - вставьте ссылки, значки в подвале станут кликабельными.</p>
        </div>
        <span aria-hidden className="text-slate-400">→</span>
      </Link>

      <ul className="grid gap-3 sm:grid-cols-2">
        {sectionKeys
          .filter((k) => k !== "settings")
          .map((k) => {
            const meta = sectionMeta[k];
            const at = updated.get(k);
            return (
              <li key={k}>
                <Link href={`/admin/site/${k}`} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-px hover:shadow-soft sm:p-5">
                  <span className="font-semibold text-slate-900">{meta.label}</span>
                  <span className="mt-1 flex-1 text-sm text-slate-500">{meta.hint}</span>
                  <span className={`mt-3 text-xs ${at ? "text-emerald-700" : "text-slate-400"}`}>
                    {at ? `Изменено ${formatDateTime(at)}` : "Стандартные тексты"}
                  </span>
                </Link>
              </li>
            );
          })}
      </ul>
    </>
  );
}
