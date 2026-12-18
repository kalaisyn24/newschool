"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { localeMeta, locales, type Locale } from "@/lib/site/locales";

/** Language chip with a small dropdown. Each language is its own URL (/, /kk, /en), so it works without JS too. */
export function LangSwitcher({ locale, label, className }: { locale: Locale; label: string; className: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`${className} inline-flex !px-3`}
      >
        {localeMeta[locale].chip}
        <svg viewBox="0 0 12 12" aria-hidden className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 4.5 3 3 3-3" />
        </svg>
      </button>
      {open && (
        <ul role="menu" className="absolute top-full right-0 z-40 mt-2 min-w-[150px] overflow-hidden rounded-xl border border-px-line/60 bg-white p-1 shadow-xl">
          {locales.map((l) => (
            <li key={l} role="none">
              <Link
                role="menuitem"
                href={localeMeta[l].path}
                hrefLang={localeMeta[l].htmlLang}
                onClick={() => setOpen(false)}
                aria-current={l === locale ? "true" : undefined}
                className={`flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 font-inter text-sm transition hover:bg-px-bg ${l === locale ? "font-semibold text-px-teal" : "text-px-ink"}`}
              >
                <span>{localeMeta[l].name}</span>
                <span className="text-xs text-px-body">{localeMeta[l].chip}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
