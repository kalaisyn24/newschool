"use server";

import { updateTag } from "next/cache";
import sharp from "sharp";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import type { ActionState } from "@/lib/action-state";
import { saveBuffer, mediaUrl } from "@/lib/storage";
import { siteDefaults, type SectionKey } from "./defaults";
import { sanitize } from "./sanitize";
import { SITE_TAG } from "./content";

function isSection(k: string): k is SectionKey {
  return Object.prototype.hasOwnProperty.call(siteDefaults, k);
}

/** Saves one section of the landing page (all three languages at once) and republishes the site. */
export async function saveSiteSection(section: string, _: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireRole("ADMIN");
  if (!isSection(section)) return { error: "Неизвестный раздел" };
  const raw = fd.get("data");
  if (typeof raw !== "string" || raw.length > 1_500_000) return { error: "Слишком большой или пустой запрос" };
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { error: "Не удалось прочитать данные формы. Обновите страницу и попробуйте снова." };
  }
  const data = sanitize(siteDefaults[section], parsed);
  await db.siteContent.upsert({
    where: { key: section },
    create: { key: section, data: data as object, updatedById: admin.id },
    update: { data: data as object, updatedById: admin.id },
  });
  updateTag(SITE_TAG);
  return { ok: true, message: "Сохранено и опубликовано на всех трёх языках" };
}

/** Drops the saved version of a section: the site goes back to the built-in texts. */
export async function resetSiteSection(section: string, _: ActionState, _fd: FormData): Promise<ActionState> {
  await requireRole("ADMIN");
  if (!isSection(section)) return { error: "Неизвестный раздел" };
  await db.siteContent.deleteMany({ where: { key: section } });
  updateTag(SITE_TAG);
  return { ok: true, message: "Возвращены стандартные тексты. Обновите страницу, чтобы увидеть их в форме." };
}

const IMAGE_MAX_BYTES = 10 * 1024 * 1024;

/** Uploads a picture for the landing page; returns its public URL. */
export async function uploadSiteImage(fd: FormData): Promise<{ url?: string; error?: string }> {
  await requireRole("ADMIN");
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Выберите файл" };
  if (file.size > IMAGE_MAX_BYTES) return { error: "Файл больше 10 МБ" };
  if (!file.type.startsWith("image/")) return { error: "Загрузите изображение (JPG, PNG, WebP)" };
  try {
    const data = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 80_000_000 })
      .rotate()
      .resize({ width: 2000, withoutEnlargement: true })
      .webp({ quality: 88, effort: 5 })
      .toBuffer();
    const { key } = await saveBuffer(data, "site", "webp");
    return { url: mediaUrl(key) };
  } catch {
    return { error: "Не удалось прочитать изображение. Попробуйте другой файл." };
  }
}

const VIDEO_MAX_BYTES = 45 * 1024 * 1024;

/** Uploads a video review as is (no re-encoding); returns its public URL. */
export async function uploadSiteVideo(fd: FormData): Promise<{ url?: string; error?: string }> {
  await requireRole("ADMIN");
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Выберите файл" };
  if (file.size > VIDEO_MAX_BYTES) return { error: "Файл больше 45 МБ. Сожмите видео (например, в HandBrake) и загрузите снова." };
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!["mp4", "m4v", "mov", "webm"].includes(ext)) return { error: "Нужен файл MP4 или WebM" };
  const data = new Uint8Array(await file.arrayBuffer());
  const isWebm = data[0] === 0x1a && data[1] === 0x45 && data[2] === 0xdf && data[3] === 0xa3;
  const isMp4 = String.fromCharCode(...data.slice(4, 8)) === "ftyp";
  if (!(ext === "webm" ? isWebm : isMp4)) return { error: "Файл не похож на видео. Попробуйте другой." };
  const { key } = await saveBuffer(data, "site", ext === "mov" ? "mp4" : ext);
  return { url: mediaUrl(key) };
}
