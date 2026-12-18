"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { str } from "@/lib/action-state";
import { rateLimit } from "@/lib/rate-limit";
import { telegramAlert } from "@/lib/telegram";
import { isLocale, localeMeta } from "@/lib/site/locales";

/** Result of the landing-page form. Errors are codes: the page shows them in the visitor's language. */
export type LeadState = { ok?: boolean; name?: string; errors?: { name?: true; phone?: true; limit?: true } };

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v.replace(/\D/g, "").length >= 10),
});

/** Заявка на консультацию с главной страницы: уходит в Telegram команды (если бот настроен). */
export async function requestConsultation(_: LeadState, fd: FormData): Promise<LeadState> {
  // Honeypot: боты заполняют скрытое поле.
  if (str(fd, "website")) return { ok: true };

  const parsed = schema.safeParse({ name: str(fd, "name"), phone: str(fd, "phone") });
  if (!parsed.success) {
    const bad = new Set(parsed.error.issues.map((i) => i.path[0]));
    return { errors: { ...(bad.has("name") ? { name: true as const } : {}), ...(bad.has("phone") ? { phone: true as const } : {}) } };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!rateLimit(`lead:${ip}`, 5, 60 * 60e3).ok) return { errors: { limit: true } };

  const lang = str(fd, "lang");
  const langName = isLocale(lang) ? localeMeta[lang].name : "—";
  console.info(`[lead] ${parsed.data.name} ${parsed.data.phone} (${langName})`);
  await telegramAlert("📞 Заявка на консультацию", [
    `Имя: ${parsed.data.name}`,
    `Телефон: ${parsed.data.phone}`,
    `Язык сайта: ${langName}`,
  ]);
  return { ok: true, name: parsed.data.name };
}
