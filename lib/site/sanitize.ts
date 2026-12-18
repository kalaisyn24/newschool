import { isL, locales } from "./locales";

/** Rejects values that could run script when used as a link (javascript:, data:, vbscript:). */
const DANGEROUS = /^\s*(javascript|data|vbscript)\s*:/i;
const MAX_TEXT = 5000;
const MAX_ITEMS = 80;

function clean(s: string) {
  const v = s.replace(/\r\n?/g, "\n").slice(0, MAX_TEXT);
  return DANGEROUS.test(v) ? "" : v;
}

/**
 * Takes whatever the editor sent and returns it in exactly the shape of `template`
 * (the code defaults): unknown keys are dropped, missing ones are filled from the template,
 * texts are capped and dangerous link schemes removed.
 */
export function sanitize(template: unknown, value: unknown): unknown {
  if (isL(template)) {
    const v = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
    return Object.fromEntries(locales.map((l) => [l, typeof v[l] === "string" ? clean(v[l] as string) : template[l]]));
  }
  if (typeof template === "string") return typeof value === "string" ? clean(value) : template;
  if (typeof template === "boolean") return typeof value === "boolean" ? value : template;
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return template;
    // an empty default list holds plain translated texts (e.g. program formats)
    const item = template.length ? template[0] : { ru: "", kk: "", en: "" };
    return value.slice(0, MAX_ITEMS).map((v) => sanitize(item, v));
  }
  if (template && typeof template === "object") {
    const v = (value && typeof value === "object" && !Array.isArray(value) ? value : {}) as Record<string, unknown>;
    return Object.fromEntries(Object.entries(template).map(([k, tv]) => [k, sanitize(tv, v[k])]));
  }
  return template;
}
