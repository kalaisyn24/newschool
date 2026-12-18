"use client";

import { useEffect } from "react";

/**
 * Fades elements marked with `data-reveal` in as they scroll into view.
 * Initial hidden state lives in globals.css (only when motion is allowed), so SSR output
 * has no flash; `--reveal-delay` on an element staggers it.
 */
export function ScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <noscript>
      <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
    </noscript>
  );
}
