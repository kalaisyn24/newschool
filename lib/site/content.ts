import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { siteDefaults, type SectionKey, type SiteDoc } from "./defaults";
import { isL, localize, type Locale } from "./locales";

export const SITE_TAG = "site-content";

/** Code defaults + whatever the admin saved (per section). */
function merge(def: unknown, stored: unknown): unknown {
  if (stored === undefined || stored === null) return def;
  if (isL(def)) return isL(stored) ? stored : def;
  if (Array.isArray(def)) return Array.isArray(stored) ? stored : def;
  if (def && typeof def === "object") {
    const s = (typeof stored === "object" ? stored : {}) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(def).map(([k, v]) => [k, merge(v, s[k])]));
  }
  return typeof stored === typeof def ? stored : def;
}

export function mergeSection<K extends SectionKey>(key: K, stored: unknown): SiteDoc[K] {
  return merge(siteDefaults[key], stored) as SiteDoc[K];
}

/** The whole landing content (all languages). Cached until an admin saves - see updateTag in the site actions. */
export async function getSiteDoc(): Promise<SiteDoc> {
  "use cache";
  cacheTag(SITE_TAG);
  let rows: { key: string; data: unknown }[] = [];
  try {
    rows = await db.siteContent.findMany({ select: { key: true, data: true } });
    cacheLife("hours");
  } catch (e) {
    // the site must stay up with defaults even if the table / DB is unavailable; retry soon
    console.error("[site] cannot load content:", e instanceof Error ? e.message : e);
    cacheLife("seconds");
  }
  const byKey = new Map(rows.map((r) => [r.key, r.data]));
  return Object.fromEntries(
    (Object.keys(siteDefaults) as SectionKey[]).map((k) => [k, mergeSection(k, byKey.get(k))]),
  ) as SiteDoc;
}

export async function getSiteContent(locale: Locale) {
  return localize(await getSiteDoc(), locale);
}

export type SiteContent = Awaited<ReturnType<typeof getSiteContent>>;

/** `+7 778 222 22 43` → `tel:+77782222243` */
export function phoneHref(phone: string) {
  const d = phone.replace(/\D/g, "");
  return d ? `tel:+${d}` : "";
}
