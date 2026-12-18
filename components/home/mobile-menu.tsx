"use client";

import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";

type Link = { href: string; label: string };

/** Burger menu for < xl screens. Closes on link click, Escape and when the viewport grows. */
export function MobileMenu({ links, openLabel, closeLabel, children }: { links: Link[]; openLabel: string; closeLabel: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls="home-mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-lg bg-px-bg text-px-teal transition active:scale-95"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {open && (
        <div
          id="home-mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto border-t border-px-line/60 bg-white px-5 pt-3 pb-6 shadow-xl"
        >
          <nav className="flex flex-col">
            {links.map((l) => (
              <a
                key={`${l.href}-${l.label}`}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-px-line/50 py-3.5 font-inter text-base font-medium text-px-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          {children && <div className="mt-5 flex flex-col gap-3" onClick={() => setOpen(false)}>{children}</div>}
        </div>
      )}
    </div>
  );
}
