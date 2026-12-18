"use client";

import { useActionState, useEffect } from "react";
import { requestConsultation, type LeadState } from "@/lib/lead-actions";
import type { SiteContent } from "@/lib/site/content";
import type { Locale } from "@/lib/site/locales";

const label = "font-inter text-sm leading-5 text-px-body";
const input =
  "h-12 w-full rounded-xl border border-[#dbe4e4] bg-white px-4 font-inter text-[15px] text-px-ink outline-none transition focus:border-px-teal focus:ring-2 focus:ring-px-mint/60 aria-[invalid=true]:border-red-400";

function whatsappLink(base: string, text: string) {
  return base ? base + (base.includes("?") ? "&" : "?") + "text=" + encodeURIComponent(text) : "";
}

export function LeadForm({ content, locale, whatsapp }: { content: SiteContent["consultation"]; locale: Locale; whatsapp: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(requestConsultation, {});
  const errors = state.errors ?? {};
  const wa = state.ok && state.name ? whatsappLink(whatsapp, content.whatsappMessage.replace("{name}", state.name)) : "";

  // the request is already in Telegram; now take the visitor to WhatsApp
  useEffect(() => {
    if (!wa) return;
    const id = window.setTimeout(() => window.location.assign(wa), 1500);
    return () => window.clearTimeout(id);
  }, [wa]);

  if (state.ok) {
    return (
      <div role="status" className="rounded-3xl bg-white p-8 text-center shadow-[0_24px_70px_-36px_rgba(48,87,92,0.15)]">
        <p className="font-display text-2xl leading-8 font-medium text-px-ink uppercase">{content.successTitle}</p>
        <p className="mt-2 font-inter text-[15px] leading-6 text-px-body">{content.success}</p>
        {wa && (
          <a
            href={wa}
            className="mt-5 inline-flex h-12 items-center justify-center rounded-md bg-px-mint px-6 font-inter text-sm font-semibold text-px-teal transition hover:brightness-95"
          >
            {content.whatsappButton}
          </a>
        )}
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      className="grid gap-x-6 gap-y-[18px] rounded-3xl bg-white p-6 shadow-[0_24px_70px_-36px_rgba(48,87,92,0.15)] sm:grid-cols-2 sm:p-8"
    >
      <input type="hidden" name="lang" value={locale} />

      <div className="flex flex-col gap-2">
        <label htmlFor="lead-name" className={label}>
          {content.nameLabel}
        </label>
        <input id="lead-name" name="name" type="text" autoComplete="name" required aria-invalid={!!errors.name} className={input} />
        {errors.name && <p className="text-xs text-red-500">{content.errName}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="lead-phone" className={label}>
          {content.phoneLabel}
        </label>
        <input id="lead-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required aria-invalid={!!errors.phone} className={input} />
        {errors.phone && <p className="text-xs text-red-500">{content.errPhone}</p>}
      </div>

      {/* honeypot */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 w-full items-center justify-center rounded-md bg-px-mint px-6 font-inter text-sm font-semibold text-px-teal transition hover:brightness-95 active:scale-[0.99] disabled:opacity-60"
        >
          {pending ? content.sending : content.submit}
        </button>
        {errors.limit && (
          <p role="alert" className="mt-3 text-sm text-red-500">
            {content.errLimit}
          </p>
        )}
      </div>
    </form>
  );
}
