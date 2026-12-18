import type { NextRequest } from "next/server";
import { connection } from "next/server";
import { readUpload } from "@/lib/storage";

/** Public media (course covers, user avatars, landing-page images and videos). Only these folders are exposed. */
const PUBLIC_FOLDERS = ["covers/", "avatars/", "site/"];

export async function GET(req: NextRequest, ctx: RouteContext<"/media/[...key]">) {
  await connection();
  const { key } = await ctx.params;
  const path = key.join("/");
  if (!PUBLIC_FOLDERS.some((f) => path.startsWith(f))) return new Response("Not found", { status: 404 });
  try {
    const file = await readUpload(path);
    const headers: Record<string, string> = {
      "Content-Type": file.mimeType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Accept-Ranges": "bytes",
    };

    // Range requests: needed for video seeking and for Safari/iOS playback
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") ?? "");
    if (range && (range[1] || range[2])) {
      const size = file.data.byteLength;
      let start = range[1] ? Number(range[1]) : size - Number(range[2]);
      let end = range[1] && range[2] ? Number(range[2]) : size - 1;
      start = Math.max(0, start);
      end = Math.min(end, size - 1);
      if (start > end || start >= size) {
        return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
      }
      return new Response(new Uint8Array(file.data.subarray(start, end + 1)), {
        status: 206,
        headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
      });
    }
    return new Response(new Uint8Array(file.data), { headers: { ...headers, "Content-Length": String(file.data.byteLength) } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
