import "server-only";
import sharp from "sharp";
import { deleteUpload, keyFromMediaUrl, mediaUrl, saveBuffer } from "@/lib/storage";

/** Upload limit for the original picture (checked on the client too). */
export const AVATAR_MAX_BYTES = 5 * 1024 * 1024;
/** Stored avatars are square WebP images of this size (enough for 2× retina at ~150px). */
const AVATAR_SIZE = 320;

/**
 * Validates an uploaded picture and turns it into a small square WebP:
 * applies EXIF rotation, crops to the centre, strips metadata.
 * Returns the public URL to store in User.avatarUrl.
 */
export async function saveAvatar(file: File): Promise<string> {
  if (file.size > AVATAR_MAX_BYTES) throw new Error("Файл больше 5 МБ");
  if (!file.type.startsWith("image/")) throw new Error("Загрузите изображение (JPG, PNG, WebP, GIF)");

  let data: Buffer;
  try {
    data = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 })
      .rotate()
      .resize(AVATAR_SIZE, AVATAR_SIZE, { fit: "cover", position: "attention" })
      .webp({ quality: 82, effort: 5 })
      .toBuffer();
  } catch {
    throw new Error("Не удалось прочитать изображение. Попробуйте другой файл.");
  }
  const { key } = await saveBuffer(data, "avatars", "webp");
  return mediaUrl(key);
}

export async function deleteAvatar(url: string | null | undefined) {
  const key = keyFromMediaUrl(url);
  if (key?.startsWith("avatars/")) await deleteUpload(key);
}
