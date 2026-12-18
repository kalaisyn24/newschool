import type { Metadata } from "next";
import { getSiteContent } from "./content";
import { localeMeta, type Locale } from "./locales";

/** Title / description of the landing page in one language (edited in the admin panel). */
export async function homeMetadata(locale: Locale): Promise<Metadata> {
  const { meta } = await getSiteContent(locale);
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { languages: { ru: localeMeta.ru.path, kk: localeMeta.kk.path, en: localeMeta.en.path } },
    openGraph: { title: meta.title, description: meta.description, locale: locale === "kk" ? "kk_KZ" : locale === "en" ? "en_US" : "ru_RU" },
  };
}
