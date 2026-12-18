export const locales = ["ru", "kk", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

/** Short labels for the language switcher / admin columns. */
export const localeMeta: Record<Locale, { chip: string; name: string; path: string; htmlLang: string }> = {
  ru: { chip: "RU", name: "Русский", path: "/", htmlLang: "ru" },
  kk: { chip: "KZ", name: "Қазақша", path: "/kk", htmlLang: "kk" },
  en: { chip: "EN", name: "English", path: "/en", htmlLang: "en" },
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (locales as readonly string[]).includes(v);
}

/** A text translated into every language of the site. */
export type L = Record<Locale, string>;

/** Shorthand used in the defaults: t("ru", "kk", "en"). */
export const t = (ru: string, kk: string, en: string): L => ({ ru, kk, en });

export function isL(v: unknown): v is L {
  if (!v || typeof v !== "object" || Array.isArray(v)) return false;
  const o = v as Record<string, unknown>;
  const keys = Object.keys(o);
  return keys.length === locales.length && locales.every((l) => typeof o[l] === "string");
}

/** The same structure with every `L` replaced by the string for one language (empty → Russian). */
export type Localized<T> = T extends L
  ? string
  : T extends readonly (infer U)[]
    ? Localized<U>[]
    : T extends object
      ? { [K in keyof T]: Localized<T[K]> }
      : T;

export function localize<T>(value: T, locale: Locale): Localized<T> {
  if (isL(value)) return (value[locale]?.trim() ? value[locale] : value.ru) as Localized<T>;
  if (Array.isArray(value)) return value.map((v) => localize(v, locale)) as Localized<T>;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, locale)])) as Localized<T>;
  }
  return value as Localized<T>;
}
