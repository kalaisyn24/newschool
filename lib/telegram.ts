import "server-only";
import { appUrl, escapeHtml } from "@/lib/mail";

/**
 * Telegram alerts for the team: only events that need staff attention (submitted assignment,
 * support message, completed course, granted access). Not configured (no token / chat id) = no-op.
 * Never throws and never blocks the caller for long: a Telegram outage must not break the platform.
 */
export async function telegramAlert(title: string, lines: Array<string | null | undefined> = [], path?: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const parts = [`<b>${escapeHtml(title)}</b>`];
  for (const l of lines) if (l) parts.push(escapeHtml(l));
  if (path) parts.push(`<a href="${escapeHtml(appUrl(path))}">Открыть</a>`);

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: parts.join("\n").slice(0, 4000),
        parse_mode: "HTML",
        disable_web_page_preview: true,
        ...(process.env.TELEGRAM_THREAD_ID ? { message_thread_id: Number(process.env.TELEGRAM_THREAD_ID) } : {}),
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error(`[telegram] HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  } catch (e) {
    console.error("[telegram] send failed:", e instanceof Error ? e.message : e);
  }
}

/** Short preview of a user message for the alert. */
export function preview(text: string, max = 200) {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length > max ? `${t.slice(0, max)}…` : t;
}
